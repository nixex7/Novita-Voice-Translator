# Novita Voice Translator

A browser prototype for watching a YouTube video with translated subtitles synchronized to playback while leaving the original audio unchanged. No dubbing, audio recording, or download controls.

## Implemented

- Loads YouTube watch, Shorts, live, embed, and youtu.be links in the official player.
- Accepts timestamped transcript JSON. Each segment has numeric `start` and `end` times in seconds and a `text` field.
- Translates segments in-browser with the existing Transformers.js M2M100 worker.
- Renders translated subtitles over the video and synchronizes them with the YouTube player's playback clock, including pause and seeking.

Example:
```json
[{"start":0,"end":3.5,"text":"Hello, welcome."},{"start":3.5,"end":6,"text":"How are you?"}]
```

## Not yet implemented: arbitrary YouTube URL → Whisper

The official YouTube IFrame Player API can embed/control playback but does not expose the raw audio stream to page JavaScript. The YouTube Data API has no audio-stream endpoint. Running Whisper in WebGPU/WASM does not solve this: Whisper still requires an audio input that the browser is authorized and technically able to access.

This prototype therefore implements the timestamped transcript → M2M100 → synchronized overlay stage. It does not scrape undocumented endpoints, extract/rip streams, record player audio, or bypass access controls. Automatic Whisper must be connected to a separately licensed/authorized audio source or enabled only after prior written authorization for the proposed processing. Review provider terms, privacy, and retention before adding a backend.

## Intended end-to-end flow once an authorized audio source exists

1. User enters a YouTube URL and selects languages.
2. An authorized source/provider supplies audio for processing and timestamped speech segments.
3. Whisper transcribes the authorized audio.
4. M2M100 translates each segment.
5. The overlay follows the official YouTube player's playback clock; original audio remains unchanged.

## Files and run

- `index.html`: URL input, official player, transcript input, translation controls, synchronized overlay.
- `translation-worker.js`: browser M2M100 worker; preserves timing fields.

Serve over HTTPS (e.g. GitHub Pages) or a local HTTP server. Full automatic URL-to-subtitle translation is not yet available and should not be advertised as working until an authorized audio-processing source is integrated and tested.
