package de.telc.b2trainer;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {
    private static final int AUDIO_PERMISSION_REQUEST = 1001;
    private static final int FILE_CHOOSER_REQUEST = 1002;
    private static final String START_URL = "https://appassets.androidplatform.net/assets/index.html";
    private static final String DEFAULT_EXPORT_NAME = "telc-b2-muendlich-backup.json";

    private WebView webView;
    private PermissionRequest pendingAudioRequest;
    private ValueCallback<Uri[]> pendingFileCallback;

    // German Text-to-Speech for the model answers (two voices for A and B).
    private TextToSpeech tts;
    private final Object ttsLock = new Object();
    private boolean ttsReady = false;
    private String ttsError = null;
    private String ttsWarning = null;
    private Voice ttsVoiceA = null;
    private Voice ttsVoiceB = null;
    private boolean ttsPitchDiff = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);

        // The web app exports a blob: URL. The page reads that blob as a
        // data: URL and hands it to this bridge, which saves it to Downloads.
        webView.addJavascriptInterface(new FileBridge(), "TelcAndroid");
        webView.addJavascriptInterface(new TtsBridge(), "TelcAndroidTts");
        initTts();

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                // Tell the freshly loaded page whether TTS is ready.
                boolean ready;
                String error;
                String warning;
                synchronized (ttsLock) {
                    ready = ttsReady;
                    error = ttsError;
                    warning = ttsWarning;
                }
                if (ready) notifyJsTts("", "ready", warning == null ? "" : warning);
                else if (error != null) notifyJsTts("", "error", error);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> handlePermissionRequest(request));
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> filePathCallback,
                                             FileChooserParams params) {
                if (pendingFileCallback != null) {
                    pendingFileCallback.onReceiveValue(null);
                }
                pendingFileCallback = filePathCallback;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                try {
                    startActivityForResult(intent, FILE_CHOOSER_REQUEST);
                } catch (ActivityNotFoundException e) {
                    pendingFileCallback = null;
                    filePathCallback.onReceiveValue(null);
                    showToast("Keine Datei-App gefunden.");
                    return false;
                }
                return true;
            }
        });

        webView.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String contentDisposition,
                                        String mimetype, long contentLength) {
                if (url != null && url.startsWith("blob:")) {
                    requestBlobDownload(url);
                } else if (url != null && url.startsWith("data:")) {
                    saveDataUrl(url, DEFAULT_EXPORT_NAME);
                }
            }
        });

        setContentView(webView);
        if (savedInstanceState == null || webView.restoreState(savedInstanceState) == null) {
            webView.loadUrl(START_URL);
        }
    }

    private void requestBlobDownload(String blobUrl) {
        String js = "(function(){"
                + "var x=new XMLHttpRequest();"
                + "x.open('GET'," + quoteJs(blobUrl) + ",true);"
                + "x.responseType='blob';"
                + "x.onload=function(){"
                + "var r=new FileReader();"
                + "r.onloadend=function(){TelcAndroid.saveDataUrl(r.result);};"
                + "r.onerror=function(){TelcAndroid.reportError('Datei konnte nicht gelesen werden.');};"
                + "r.readAsDataURL(x.response);"
                + "};"
                + "x.onerror=function(){TelcAndroid.reportError('Datei konnte nicht geladen werden.');};"
                + "x.send();"
                + "})();";
        webView.evaluateJavascript(js, null);
    }

    private static String quoteJs(String s) {
        return "\"" + s.replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\t", "\\t")
                .replace("\u2028", "\\u2028")
                .replace("\u2029", "\\u2029") + "\"";
    }

    /* ---------- Sprachausgabe (Text-to-Speech) ---------- */

    private void initTts() {
        try {
            tts = new TextToSpeech(this, status -> {
                if (status != TextToSpeech.SUCCESS || tts == null) {
                    setTtsError("Die Sprachausgabe konnte nicht gestartet werden.");
                    return;
                }
                new Thread(this::setupTts).start();
            });
        } catch (Exception e) {
            setTtsError("Die Sprachausgabe konnte nicht gestartet werden.");
        }
    }

    private void setTtsError(String msg) {
        synchronized (ttsLock) {
            ttsReady = false;
            ttsError = msg;
        }
        notifyJsTts("", "error", msg);
    }

    private void setupTts() {
        try {
            int res = tts.setLanguage(Locale.GERMAN);
            if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
                setTtsError("Deutsch ist für die Sprachausgabe nicht installiert. Öffne die Einstellungen und lade eine deutsche Stimme.");
                return;
            }

            // Use German voices that work offline first. Two different voices for A and B
            // keep the dialogue easy to follow; with one voice, B gets a lower pitch.
            List<Voice> offline = new ArrayList<>();
            List<Voice> online = new ArrayList<>();
            Set<Voice> voices = tts.getVoices();
            if (voices != null) {
                for (Voice v : voices) {
                    Locale loc;
                    try {
                        loc = v.getLocale();
                    } catch (Exception e) {
                        continue;
                    }
                    if (loc == null || !"de".equals(loc.getLanguage())) continue;
                    if (v.isNetworkConnectionRequired()) online.add(v);
                    else offline.add(v);
                }
            }
            Comparator<Voice> byGermanAndName = (a, b) -> {
                boolean aDe = "DE".equalsIgnoreCase(a.getLocale().getCountry());
                boolean bDe = "DE".equalsIgnoreCase(b.getLocale().getCountry());
                if (aDe != bDe) return aDe ? -1 : 1;
                return a.getName().compareTo(b.getName());
            };
            Collections.sort(offline, byGermanAndName);
            Collections.sort(online, byGermanAndName);

            String warning = null;
            List<Voice> pool = offline;
            if (pool.isEmpty() && !online.isEmpty()) {
                pool = online;
                warning = "Keine deutsche Offline-Stimme gefunden. Die Sprachausgabe braucht eventuell Internet. Öffne „Stimme einstellen“ und lade eine Offline-Stimme.";
            }
            if (pool.isEmpty()) {
                setTtsError("Keine deutsche Stimme gefunden. Öffne die Einstellungen und installiere eine deutsche Stimme.");
                return;
            }

            Voice a = pool.get(0);
            Voice b = pool.size() > 1 ? pool.get(1) : pool.get(0);
            boolean pitchDiff = a.getName().equals(b.getName());
            synchronized (ttsLock) {
                ttsVoiceA = a;
                ttsVoiceB = b;
                ttsPitchDiff = pitchDiff;
                ttsWarning = warning;
                ttsError = null;
                ttsReady = true;
            }
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override
                public void onStart(String utteranceId) {
                    notifyJsTts(utteranceId, "start", "");
                }

                @Override
                public void onDone(String utteranceId) {
                    notifyJsTts(utteranceId, "done", "");
                }

                @Override
                public void onError(String utteranceId) {
                    notifyJsTts(utteranceId, "error", "Fehler bei der Sprachausgabe.");
                }

                @Override
                public void onError(String utteranceId, int errorCode) {
                    notifyJsTts(utteranceId, "error", "Fehler bei der Sprachausgabe.");
                }

                @Override
                public void onStop(String utteranceId, boolean interrupted) {
                    // Stop requests come from the page; no callback is needed.
                }
            });
            notifyJsTts("", "ready", warning == null ? "" : warning);
        } catch (Exception e) {
            setTtsError("Sprachausgabe nicht verfügbar: "
                    + (e.getMessage() != null ? e.getMessage() : "unbekannter Fehler"));
        }
    }

    private void speakOnUi(String id, String text, String speaker, double rate) {
        boolean ready;
        String error;
        Voice voiceA;
        Voice voiceB;
        boolean pitchDiff;
        synchronized (ttsLock) {
            ready = ttsReady;
            error = ttsError;
            voiceA = ttsVoiceA;
            voiceB = ttsVoiceB;
            pitchDiff = ttsPitchDiff;
        }
        if (tts == null || !ready) {
            notifyJsTts(id, "error", error != null ? error : "Sprachausgabe ist noch nicht bereit.");
            return;
        }
        if (text == null || text.trim().isEmpty()) {
            notifyJsTts(id, "done", "");
            return;
        }
        try {
            boolean isB = "B".equals(speaker);
            Voice voice = isB ? voiceB : voiceA;
            if (voice != null) tts.setVoice(voice);
            float r = (float) Math.max(0.5, Math.min(1.5, rate));
            tts.setSpeechRate(r);
            tts.setPitch(pitchDiff && isB ? 0.8f : 1.0f);
            int result = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
            if (result != TextToSpeech.SUCCESS) {
                notifyJsTts(id, "error", "Sprachausgabe fehlgeschlagen.");
            }
        } catch (Exception e) {
            notifyJsTts(id, "error", "Sprachausgabe fehlgeschlagen.");
        }
    }

    private void stopTts() {
        if (tts == null) return;
        try {
            tts.stop();
        } catch (Exception ignored) {
            // nothing to stop
        }
    }

    private void openTtsSettings() {
        try {
            startActivity(new Intent("com.android.settings.TTS_SETTINGS"));
            return;
        } catch (ActivityNotFoundException ignored) {
            // try the standard install-data action below
        }
        try {
            startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA));
        } catch (ActivityNotFoundException e) {
            showToast("Einstellungen für die Sprachausgabe nicht gefunden.");
        }
    }

    private void notifyJsTts(String id, String type, String message) {
        if (webView == null) return;
        final String js = "window.onTtsEvent && window.onTtsEvent("
                + quoteJs(id == null ? "" : id) + ","
                + quoteJs(type == null ? "" : type) + ","
                + quoteJs(message == null ? "" : message) + ");";
        runOnUiThread(() -> {
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    private class TtsBridge {
        @JavascriptInterface
        public String getStatus() {
            synchronized (ttsLock) {
                if (ttsError != null) return "error:" + ttsError;
                return ttsReady ? "ready" : "initializing";
            }
        }

        @JavascriptInterface
        public void speak(String id, String text, String speaker, double rate) {
            runOnUiThread(() -> speakOnUi(id, text, speaker, rate));
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(MainActivity.this::stopTts);
        }

        @JavascriptInterface
        public void openSettings() {
            runOnUiThread(MainActivity.this::openTtsSettings);
        }
    }

    private class FileBridge {
        @JavascriptInterface
        public void saveDataUrl(String dataUrl) {
            saveDataUrlFromJs(dataUrl, DEFAULT_EXPORT_NAME);
        }

        @JavascriptInterface
        public void reportError(String message) {
            runOnUiThread(() -> showToast(message));
        }
    }

    private void saveDataUrl(String dataUrl, String filename) {
        new Thread(() -> saveDataUrlFromJs(dataUrl, filename)).start();
    }

    private void saveDataUrlFromJs(String dataUrl, String filename) {
        try {
            if (dataUrl == null || !dataUrl.startsWith("data:")) {
                throw new IllegalArgumentException("Keine Datei erhalten.");
            }
            int comma = dataUrl.indexOf(',');
            if (comma < 0) throw new IllegalArgumentException("Datei ist leer.");
            String meta = dataUrl.substring(5, comma);
            String payload = dataUrl.substring(comma + 1);
            byte[] bytes = meta.contains(";base64")
                    ? Base64.decode(payload, Base64.DEFAULT)
                    : Uri.decode(payload).getBytes(StandardCharsets.UTF_8);

            String savedTo = writeToDownloads(filename, bytes);
            runOnUiThread(() -> {
                showToast("Gespeichert: " + savedTo);
                webView.evaluateJavascript(
                        "window.showDataMsg && showDataMsg(" + quoteJs("Datei gespeichert: " + savedTo) + ");",
                        null);
            });
        } catch (Exception e) {
            String msg = e.getMessage() != null ? e.getMessage() : "Speichern fehlgeschlagen.";
            runOnUiThread(() -> showToast("Export fehlgeschlagen: " + msg));
        }
    }

    private String writeToDownloads(String filename, byte[] bytes) throws Exception {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            ContentValues values = new ContentValues();
            values.put(MediaStore.Downloads.DISPLAY_NAME, filename);
            values.put(MediaStore.Downloads.MIME_TYPE, "application/json");
            values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
            Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
            if (uri == null) throw new IllegalStateException("Download-Ordner nicht verfügbar.");
            try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                if (out == null) throw new IllegalStateException("Datei nicht schreibbar.");
                out.write(bytes);
            }
            return "Download/" + filename;
        }
        File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
        if (dir == null) dir = getFilesDir();
        if (!dir.exists()) dir.mkdirs();
        File file = new File(dir, filename);
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(bytes);
        }
        return file.getAbsolutePath();
    }

    private void showToast(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    private void handlePermissionRequest(PermissionRequest request) {
        boolean wantsAudio = false;
        for (String resource : request.getResources()) {
            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) {
                wantsAudio = true;
                break;
            }
        }
        if (!wantsAudio) {
            request.deny();
            return;
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            request.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
        } else {
            if (pendingAudioRequest != null) {
                pendingAudioRequest.deny();
            }
            pendingAudioRequest = request;
            requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, AUDIO_PERMISSION_REQUEST);
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != AUDIO_PERMISSION_REQUEST || pendingAudioRequest == null) {
            return;
        }
        boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
        if (granted) {
            pendingAudioRequest.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
        } else {
            pendingAudioRequest.deny();
        }
        pendingAudioRequest = null;
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != FILE_CHOOSER_REQUEST) return;
        if (pendingFileCallback == null) return;
        Uri[] results = null;
        if (resultCode == RESULT_OK && data != null && data.getData() != null) {
            results = new Uri[] { data.getData() };
        }
        pendingFileCallback.onReceiveValue(results);
        pendingFileCallback = null;
    }

    @Override
    protected void onPause() {
        super.onPause();
        stopTts();
        if (webView != null) {
            webView.evaluateJavascript(
                    "window.onTtsEvent && window.onTtsEvent('', 'stopped', '');", null);
        }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {
                // engine already gone
            }
            tts = null;
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        // The page decides: go back inside the app, or return false on the main list.
        webView.evaluateJavascript(
                "(function(){try{return typeof handleAndroidBack === 'function' ? handleAndroidBack() : false;}catch(e){return false;}})()",
                value -> {
                    if (!"true".equals(value)) {
                        finish();
                    }
                });
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }
}
