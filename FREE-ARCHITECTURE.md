# Zero-API-cost architecture

## Recommendation

Use browser-local AI as the default processing engine. This avoids paid transcription APIs and a continuously running GPU/server backend. Host the static app on GitHub Pages and run inference on the visitor's own device.

This is a **zero provider/API bill** approach, not a guarantee that every user's hardware, bandwidth or electricity costs are zero.

## Current prototype status\n\nThe repository now has a browser-local audio transcription prototype using Transformers.js with Xenova Whisper Tiny, plus a separate translation Web Worker using the quantized `huggingworld/m2m100_418M` model. The translation model repository declares an MIT license and supports 101 languages; the selected quantized ONNX files are approximately 344 MB. The UI currently requires the source language to be selected explicitly for translation. This is an early implementation: transcription still runs on the main thread, audio is decoded into memory, and video-file audio extraction, robust long-file chunking, persistence and singing benchmarks remain future work.\n\n## Proposed components

### 1. Audio transcription: whisper.cpp WebAssembly

Use the official whisper.cpp browser/WASM example as the first proof of concept:
https://github.com/ggml-org/whisper.cpp/tree/master/examples/whisper.wasm

It runs Whisper locally in the browser, so audio does not need to be uploaded to a transcription service. The upstream example reports that tiny/base can run around 2–3 times faster than real time on a modern CPU/browser, and supports models up to small before memory/performance become problematic. Model files must be downloaded by the browser.

Start with a small multilingual model for compatibility and let users optionally select a larger model when their device has enough memory. Process long files in chunks, retain each chunk's offset, and merge timestamps. Do not impose a two-minute product limit; instead show estimated resource use and allow pause/cancel/resume between chunks.

### 2. Alternative transcription runtime: Transformers.js

Transformers.js runs audio and other ML pipelines in modern browsers using ONNX Runtime, with WebAssembly CPU execution and optional WebGPU acceleration:
https://huggingface.co/docs/transformers.js/

WebGPU is not available in every browser/device, so keep a WASM fallback. Model downloads are still required. Benchmark both runtimes before choosing the production default.

### 3. Translation: local open-source model

Run translation in the browser too, using Transformers.js with a model whose license explicitly permits the intended use. Download/cache model weights and translate timestamped transcript segments in batches. Do not select Meta NLLB-200 checkpoints for a public/commercially usable default without addressing their CC-BY-NC license (non-commercial restriction).

Argos Translate is another free, open-source offline translation engine with Chinese, Japanese, Korean, English and Spanish among its supported languages, but it is a Python runtime and would require a local companion process or separately hosted backend; it is not a drop-in browser-only library:
https://github.com/argosopentech/argos-translate

### 4. Media input

For the first free implementation, accept a user-selected audio/video file using the browser File API. Decode audio locally where supported and process it in chunks. Do not attempt unofficial YouTube audio downloading.

A pasted YouTube URL may be used to identify the video and link to it, but the app must explain that a URL alone does not grant permission or technical access to its audio. Later, support user-authorized caption retrieval through official YouTube APIs where the user has the required permissions.

## Important limitations

- First model use requires downloading model files; subsequent use may benefit from browser cache.
- Large models consume substantial RAM/storage and may fail on phones or older computers.
- WebGPU acceleration is device/browser dependent; WASM fallback is required.
- Browser tabs can be suspended or closed. Save job state and intermediate chunk results locally where possible.
- Whisper is a speech recognizer, not a dedicated lyric transcription system. Singing, backing vocals, instrumental-heavy tracks and multilingual lyrics can be inaccurate. Test Japanese, Korean, Mandarin, English and Spanish songs before claiming song accuracy.
- A browser-only app cannot guarantee uninterrupted processing of very long videos on every device. Provide progress, pause/resume and clear device requirements.

## Cost

- Transcription API: $0.
- Translation API: $0.
- Hosted compute backend: not required for local inference.
- Static hosting: GitHub Pages can host the frontend.
- User's device performs the inference and downloads model files.

## Implementation order

1. Add file upload and local media decoding.
2. Add a browser worker for whisper.cpp WASM so the interface stays responsive.
3. Implement chunking, timestamp offsets, progress and pause/cancel.
4. Add local translation using a license-compatible model.
5. Cache model files and persist intermediate results locally.
6. Add an optional WebGPU path and retain WASM fallback.
7. Benchmark long-form speech and singing separately across target languages.
8. Keep YouTube URL support honest: authorized captions or user-provided media only.

## References

- whisper.cpp WASM: https://github.com/ggml-org/whisper.cpp/tree/master/examples/whisper.wasm
- Transformers.js: https://huggingface.co/docs/transformers.js/
- Transformers.js WebGPU: https://huggingface.co/docs/transformers.js/en/guides/webgpu
- Argos Translate: https://github.com/argosopentech/argos-translate
- NLLB model license example (CC-BY-NC): https://huggingface.co/facebook/nllb-200-distilled-1.3B
