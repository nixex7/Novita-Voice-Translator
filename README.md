# Novita Voice Translator

An independent web application for processing a YouTube video's audio, then presenting its original transcript and translated text with timestamps.

## Project status

**Stage 1: Initial web interface created.** The responsive dark blue / violet glass-style interface includes:
- YouTube URL input and basic URL validation
- Source-language selection (including automatic detection)
- Target-language selection
- A processing-first workflow concept
- Layout prepared for transcript and translation results

**Important:** This repository currently contains the frontend only. It does not yet download, access, transcribe, or translate video audio. The processing backend must be designed and connected before the Process button can perform real work.

## Planned workflow

1. Submit a supported YouTube video URL.
2. Validate that the video can legally and technically be processed.
3. Obtain audio or an authorized transcript through a compliant provider.
4. Transcribe speech and singing, preserving segment timestamps.
5. Translate the transcript into the selected language.
6. Display original and translated segments side by side.

## Architecture

- Frontend: static HTML, CSS and JavaScript (can be hosted with GitHub Pages).
- Backend: to be selected and implemented. GitHub Pages alone cannot run audio extraction, speech recognition, or long-running media jobs.
- Results: timestamped transcript segments, with separate original and translated text.

## Run locally

Open `index.html` in a modern browser, or serve the repository with any static HTTP server.

## Roadmap

- [x] Create the initial responsive interface.
- [x] Add YouTube URL validation and language selectors.
- [ ] Choose a compliant audio/transcript ingestion method.
- [ ] Implement asynchronous full-video processing jobs.
- [ ] Add speech and singing transcription with timestamps.
- [ ] Add translation and bilingual results view.
- [ ] Add progress, errors, retry and job history.
- [ ] Deploy the frontend and backend.

## Disclaimer

This project is independent and is not affiliated with YouTube. Users must have the necessary rights and permissions to process any submitted content. Availability depends on the selected processing provider and applicable platform terms.
