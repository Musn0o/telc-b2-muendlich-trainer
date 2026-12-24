# Telc B2 Mündlich Trainer

A small offline trainer for the oral telc B2 exam (Prüfung Mündlich): Teil 1, Teil 2, and Teil 3.

- **Teil 1** – talk about a topic: 7 start topics, redemittel, notes, 1.5-minute timer, self-check, and your own model answer.
- **Teil 2** – discuss a text: 66 texts in exam style, 1-minute opinion timer, 5-minute discussion timer, phrase cards, and a model answer dialogue for every text.
- **Teil 3** – plan together: 66 planning tasks, 5-minute timer, phrase cards, and a model answer dialogue for every task.
- **Preparation timer** – 20 minutes before Teil 1, 2, or 3, with a notes field ("Mein Plan").
- **Progress** – shows what you practiced and when.
- **Audio** – record and play back your own voice (stored on the device with IndexedDB).
- **Export / Import** – backup as a JSON file. Recordings are not in the export.

No login, no backend. Everything is stored locally on your device.

## Web app

Plain static files. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
# then open http://127.0.0.1:8765/index.html
```

## Android app

`android/` is a thin WebView wrapper that loads the same `index.html`, `styles.css`, and `app.js` from its assets (`syncWebAssets` copies them at build time).

```bash
gradle -p android assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

You need Android SDK and JDK 17. Set `sdk.dir` in `android/local.properties`. The app handles the microphone permission, file export to Download, file import with the system file picker, and the Android Back button.

## Data

Teil 2 and Teil 3 content (texts, tasks, and model-answer dialogues) was collected from the public pages of [GermanJoin](https://germanjoin.com/b2_sprechen_teil2/) (Teil 2) and [GermanJoin Teil 3](https://germanjoin.com/b2_sprechen_teil3/). GermanJoin is not connected to telc. The texts and model answers belong to their respective authors; this project only collects them for exam practice.

To fetch the data again:

```bash
python3 scripts/scrape_germanjoin.py
```

The script rewrites `SEED_TEXTS` and `SEED_TASKS` in `app.js`.

## Files

- `index.html`, `styles.css`, `app.js` – the web app (source of truth, also copied into the APK).
- `scripts/scrape_germanjoin.py` – fetches the Teil 2 and Teil 3 content into `app.js`.
- `android/` – WebView wrapper for Android.
