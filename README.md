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

The interface now accepts a YouTube URL and can show a privacy-enhanced embedded preview. **The URL preview is not yet connected to Whisper transcription.** A webpage cannot read the audio stream inside YouTube's cross-origin iframe, and GitHub Pages cannot run a server-side audio extraction process. To transcribe a YouTube URL directly, a separate authorized audio-access backend is still required. The current working Whisper path remains the local audio/video file input. Official YouTube caption downloads require authorization from someone permitted to edit the video's captions: [YouTube captions.download](https://developers.google.com/youtube/v3/docs/captions/download).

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
- [ ] Add authorized YouTube captions access where OAuth permissions allow it.

## Recognition and translation limitations

Whisper is a general speech recognition model, not a dedicated singing/lyrics recognizer. Music, backing vocals, instrumental-heavy sections, overlapping voices and multilingual lyrics may produce inaccurate or missing words. Translation quality varies by language pair and context; names, idioms and lyrics should be reviewed.

The current prototype reads the selected file into memory; video audio extraction through FFmpeg WebAssembly also requires substantial temporary memory and an initial runtime download. Very long or high-resolution recordings can exceed browser/device memory. The current Whisper inference still runs on the main thread and processes the decoded audio as one request. Video playback and subtitle synchronization have been added, but browser/device compatibility and long-video behavior still need testing. The translation worker processes transcript segments sequentially; very large transcripts may take time. This is an early local prototype, not yet a production long-video pipeline.

## License and content

Check the licenses of the runtime and every model asset before redistribution or commercial use. Users must have the rights and permissions required to process their media. This independent project is not affiliated with YouTube.
