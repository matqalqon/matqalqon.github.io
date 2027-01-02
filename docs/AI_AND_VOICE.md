# AI, photos and voice

## AI helper (legacy AI sheet + `voice.js`)

- **Inside claude.ai**, `claude.use('sample')` is Claude:
  - "Ask here" streams a chat answer, with the topic or lesson as context;
  - "Photo: solve it" calls `SAMPLE.json` with an image. The schema is `{problems:[{problem, work[], steps[{title,text}], answer}]}`; each problem gets its own card with "answers only / with explanation" toggles.
- **Elsewhere** (website, APK, signed-out visitors), `SAMPLE` is `null`:
  - The provider buttons open the student's own AI with the question prefilled: ChatGPT, Claude, Perplexity and Grok take `?q=`; Gemini and DeepSeek copy the text to paste.
  - "My AI" chips remember the student's choice.
- **Screenshots:** paste with Ctrl+V, drag and drop onto the AI window, or use the photo button. On phones it opens camera *or* gallery; there is no `capture` attribute.

The prompts and UI strings live in the legacy `I18N` object (keys `ph_json`, `ai_ctx`, …) and in `VS` in `voice.js`.

**No paid AI API (owner, 2027-01-02):** the project uses no Claude API key. Homework files are read on the device (`app/web/reader.js`, MAT-48); on the website the AI helper opens the student's own chatbot.

## Voice (`voice.js`)

- **Ask by voice:** uses the Web Speech API (`SpeechRecognition`, languages `uz-UZ` / `ru-RU` / `en-US`). The transcript goes into the question box and is sent to Claude when connected; the answer is then read aloud. The Android app uses a bridge, `Android.listen(lang)` → Google speech dialog → `window.__voiceResult(text)`.
- **Read aloud:** uses `speechSynthesis`. LaTeX and markdown are turned into words per language (`speakable()`): "x kvadrat", "в квадрате", "squared".
  - **Uzbek voices** exist in Microsoft Edge (online voices "Madina", "Sardor"). Chrome and Windows have none, so the app warns and falls back to Turkish.
  - The Android app uses `Android.speak(text, lang)` (TextToSpeech). If the language pack is missing, it shows a toast.
- **Speaker buttons:** one on every AI answer and in every mission window header, plus an "auto-read answers" switch, which is remembered.
- **Not done:** recording and *sending* an audio file to an AI. Providers' public links accept text only; a backend could transcribe it (Whisper) if ever needed.
