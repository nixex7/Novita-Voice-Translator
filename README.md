# Novita Voice Translator

An independent browser application for transcribing an authorized audio/video file locally, then adding translation and bilingual timestamped results.

## Current implementation

**Stage 1: Browser-based local transcription prototype.**
- Responsive dark blue / violet interface.
- Audio/video file selection (formats supported by the browser's Web Audio decoder).
- Multilingual Whisper Tiny through Transformers.js and ONNX Runtime Web.
- Audio decoding, mono conversion and resampling to 16 kHz in the browser.
- Timestamped transcript segments where returned by the model.
- No transcription API key and no application backend; media is processed on the user's device.
- First use downloads model files from Hugging Face.

**Not implemented yet:** translation, durable job recovery, true streaming/chunk-by-chunk long-file processing, and YouTube caption OAuth. The target-language selector is present for the next stage but does not translate yet.

## Privacy and cost

The media file is read through the browser File API and is not sent to a Novita server or paid transcription API. The model is downloaded from the configured CDN/model repository on first use. Inference uses the visitor's device, so performance, memory use, battery and supported media formats depend on that device. This is zero-cost in API/hosted inference fees, not zero resource use.

## Run

Open the site over HTTPS (for example through GitHub Pages) or serve the repository with a local HTTP server. A modern browser with ES module and Web Audio support is required. Keep the tab open while the model loads and transcription runs.

## YouTube access

A public YouTube URL does not automatically grant permission or technical access to download its audio or captions. This prototype intentionally accepts a user-selected media file instead of implementing an unofficial downloader. Official YouTube caption downloads require authorization from someone permitted to edit the video's captions: [YouTube captions.download](https://developers.google.com/youtube/v3/docs/captions/download).

## Architecture

See [FREE-ARCHITECTURE.md](./FREE-ARCHITECTURE.md) for the zero-API-cost direction, model/runtime alternatives, licensing notes and known limitations.

The initial backend research is retained in [BACKEND-RESEARCH.md](./BACKEND-RESEARCH.md) as historical research, not the current default architecture.

## Roadmap

- [x] Create responsive interface.
- [x] Add local media file selection.
- [x] Integrate browser-local multilingual Whisper transcription.
- [x] Decode/resample audio in the browser and display timestamped output.
- [ ] Move inference into a Web Worker to keep the interface responsive.
- [ ] Implement bounded-memory chunk-by-chunk processing for long recordings, preserving global timestamp offsets.
- [ ] Add pause/cancel/resume and persist intermediate results locally.
- [ ] Select and integrate a translation model with a license suitable for the project's intended distribution.
- [ ] Display original and translated segments side by side.
- [ ] Benchmark speech and singing separately in Japanese, Korean, Chinese, English and Spanish.
- [ ] Add optional WebGPU acceleration with WASM fallback.
- [ ] Add authorized YouTube captions access where OAuth permissions allow it.

## Recognition limitations

Whisper is a general speech recognition model, not a dedicated singing/lyrics recognizer. Music, backing vocals, instrumental-heavy sections, overlapping voices and multilingual lyrics may produce inaccurate or missing words. The current prototype decodes the selected file into memory before inference; very long or high-resolution media can exceed browser/device memory. Do not treat this first prototype as a production long-video pipeline.

## License and content

Check the licenses of the runtime and model assets before redistribution or commercial use. Users must have the rights and permissions required to process their media. This independent project is not affiliated with YouTube.
