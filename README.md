# Novita Voice Translator

An independent browser application for transcribing authorized media locally, then translating the timestamped transcript on the same device.

## Current implementation

**Stage 1 — local audio/video transcription prototype**
- Responsive dark blue / violet interface.
- User-selected audio files and video containers supported by the bundled FFmpeg WebAssembly build.
- Multilingual Whisper Tiny through Transformers.js and ONNX Runtime Web.
- For video, FFmpeg WebAssembly extracts the audio track locally; the original video file is retained for playback.
- Audio decoding, mono conversion and resampling to 16 kHz in the browser.
- Timestamped transcript segments where returned by Whisper.

**Stage 2 — local translation prototype**
- Separate module Web Worker for translation, so translation inference does not run on the UI thread.
- Multilingual M2M100 418M through Transformers.js.
- Source and target language selection for English, Spanish, Japanese, Korean, Chinese, French and Portuguese.
- Original and translated segments displayed side by side with their original timestamps.
- Video player with original and translated subtitle overlays synchronized to playback time, plus independent visibility toggles.
- The complete translation is prepared before video playback; the original video audio is never replaced or dubbed.
- No translation API key or hosted inference backend.

The translation model is downloaded on first use (the selected quantized model files are roughly 344 MB). Model download size, RAM use and speed depend on the user's device and browser cache. The source language must currently be selected explicitly; automatic language detection is not yet connected to translation.

## Privacy and cost

Media is read and decoded locally in the browser. Transcription and translation inference run on the user's device; the media and transcript are not sent to a Novita application server or paid inference API. Model files are downloaded from their public model repository/CDN. This means $0 in API/hosted inference fees, not zero bandwidth, electricity, storage or hardware cost.

## Run

Open the site over HTTPS (for example through GitHub Pages) or serve the repository with a local HTTP server. A modern browser with ES modules, Web Workers and Web Audio support is required. Keep the tab open while models load and inference runs.

## YouTube URL status

The interface accepts a YouTube URL and shows a privacy-enhanced embedded preview. It also includes a browser-side Google OAuth connection using Google Identity Services and the configured Web OAuth Client ID. After the user authorizes the `youtube.force-ssl` scope, the app can identify the signed-in channel, request caption-track metadata with `captions.list`, and download an existing caption track as SRT with `captions.download` when the signed-in account has permission to edit that video's captions. The access token stays in page memory only; it is not written to local storage or sent to a Novita server. The OAuth client ID is public and is configured in the page; never add a client secret to this static site or repository.\n\n**OAuth setup:** In Google Cloud, enable YouTube Data API v3, configure the OAuth consent screen and add test users while the app is in Testing, then add `https://nixex7.github.io` as an Authorized JavaScript origin for the Web application client. The app uses the Google Identity Services token model in a popup, so it does not use a redirect URI or client secret. The `youtube.force-ssl` scope is broad and allows viewing, editing and deleting YouTube resources; the app requests it only when the user clicks Connect YouTube. Google may require OAuth verification before making a sensitive-scope app broadly available.\n\n**Important:** OAuth does not provide a way to extract the audio stream from the embedded YouTube player. Downloaded caption tracks are existing YouTube captions, not a Whisper transcription of the audio. The working Whisper path remains the local audio/video file input. A direct URL-to-Whisper feature still needs an independently authorized source of the original media file or audio; a public YouTube URL alone is not sufficient. Official caption API requirements: [captions.list](https://developers.google.com/youtube/v3/docs/captions/list) and [captions.download](https://developers.google.com/youtube/v3/docs/captions/download).

## Models and runtime

- Transcription: [Xenova/whisper-tiny](https://huggingface.co/Xenova/whisper-tiny), via [Transformers.js](https://huggingface.co/docs/transformers.js/).
- Translation: [huggingworld/m2m100_418M](https://huggingface.co/huggingworld/m2m100_418M), a Transformers.js-compatible quantized model repository whose model card declares MIT. Review the upstream model and repository terms before redistribution or commercial deployment.
- Translation worker: [translation-worker.js](./translation-worker.js).

## Roadmap

- [x] Create responsive interface.
- [x] Add local audio file selection and browser decoding.
- [x] Integrate local Whisper transcription with timestamped output.
- [x] Add local multilingual translation in a Web Worker.
- [x] Display original and translated text side by side, preserving segment timestamps.
- [ ] Move transcription inference into a Web Worker.
- [ ] Implement bounded-memory chunk-by-chunk decoding and inference for long recordings.
- [ ] Add pause/resume and persist intermediate results locally.
- [x] Add local video playback and audio extraction with FFmpeg WebAssembly.
- [x] Overlay original and translated subtitles synchronized to the video timeline.
- [ ] Improve long-video extraction/transcription with bounded-memory chunking and cancellation.
- [ ] Add model/device selection and optional WebGPU acceleration with WASM fallback.
- [ ] Connect reliable automatic source-language detection to translation.
- [ ] Benchmark speech and singing separately in Japanese, Korean, Chinese, English and Spanish.
- [x] Add YouTube URL input and embedded preview.
- [ ] Connect YouTube URLs to Whisper through an authorized audio-access backend; embedded playback alone cannot expose audio to the page.
- [x] Add Google OAuth connection for YouTube through Google Identity Services.\n- [x] Add authorized YouTube caption-track listing and SRT download where the signed-in account can edit captions.

## Recognition and translation limitations

Whisper is a general speech recognition model, not a dedicated singing/lyrics recognizer. Music, backing vocals, instrumental-heavy sections, overlapping voices and multilingual lyrics may produce inaccurate or missing words. Translation quality varies by language pair and context; names, idioms and lyrics should be reviewed.

The current prototype reads the selected file into memory; video audio extraction through FFmpeg WebAssembly also requires substantial temporary memory and an initial runtime download. Very long or high-resolution recordings can exceed browser/device memory. The current Whisper inference still runs on the main thread and processes the decoded audio as one request. Video playback and subtitle synchronization have been added, but browser/device compatibility and long-video behavior still need testing. The translation worker processes transcript segments sequentially; very large transcripts may take time. This is an early local prototype, not yet a production long-video pipeline.

## License and content

Check the licenses of the runtime and every model asset before redistribution or commercial use. Users must have the rights and permissions required to process their media. This independent project is not affiliated with YouTube.
