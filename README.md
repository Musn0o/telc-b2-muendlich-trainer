# Telc B2 Mündlich Trainer

A small offline trainer for the oral telc B2 exam (Prüfung Mündlich): Teil 1, Teil 2, and Teil 3.

- **Teil 1** – talk about a topic: 7 start topics, redemittel, notes, 1.5-minute timer, self-check, and your own model answer.
- **Teil 2** – discuss a text: 66 texts in exam style, 1-minute opinion timer, 5-minute discussion timer, phrase cards, and a model answer dialogue for every text.
- **Teil 3** – plan together: 66 planning tasks, 5-minute timer, phrase cards, and a model answer dialogue for every task.
- **Exam simulation (Prüfung tab)** – starts a random Teil 2 text or Teil 3 task with strict timers that cannot be paused: 20 minutes preparation, then 1 minute opinion and 5 minutes discussion (Teil 2) or 5 minutes planning (Teil 3). After the time is up you score yourself with the four telc criteria (Ausdrucksfähigkeit, Aufgabenbewältigung, Formale Richtigkeit, Aussprache und Intonation; 25 points in total). Past attempts are listed on the start screen.
- **German TTS playback (Teil 2 and Teil 3)** – the model answer shows as an A/B dialogue. Play the whole dialogue with two German voices (A and B), play one line, or change the speed (0.7× to 1.15×). It works offline with the phone's built-in text-to-speech voices.
- **Shadowing mode** – choose your role (A or B). The app speaks the partner's lines only, then stops for a timed pause so you can say your line aloud. It continues with the next partner line, and you can skip the wait or stop at any time.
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

You need Android SDK and JDK 17. Set `sdk.dir` in `android/local.properties`.

The Android app adds these native features:

- **Microphone permission** for recording your answers.
- **Export to Download** and **import** with the system file picker.
- **German TTS voices** from the phone's text-to-speech engine, with offline German voices first. If no voice is found, the page shows a note and a button that opens the phone's TTS settings.
- **Back button** – the Back button goes back inside the app: from a practice view or the preparation view it returns to that part's list, and from the Teil 2 list, Teil 3 list, or progress view it returns to the Teil 1 main list. The app exits only when you press Back on the Teil 1 main list.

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
