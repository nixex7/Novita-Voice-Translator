# Novita Voice Translator

An independent web application for processing a video or an authorized media file, then presenting its original transcript and translated text with timestamps.

## Project status

**Stage 1: Initial web interface created.** The responsive dark blue / violet glass-style interface includes:
- YouTube URL input and basic URL validation
- Source-language selection (including automatic detection)
- Target-language selection
- A processing-first workflow concept
- Layout prepared for transcript and translation results

**Stage 2: Backend research completed; implementation not yet connected.** See [BACKEND-RESEARCH.md](./BACKEND-RESEARCH.md) for the recommended architecture, YouTube access constraints, transcription provider evaluation, estimated costs and API plan.

**Important:** The current website is still frontend-only. It does not yet upload, access, transcribe, or translate media. The Process button is not connected to a real processing backend.

## Planned workflow

1. Submit a YouTube URL for identification, or upload a media file the user owns or is authorized to process.
2. Validate that the selected content access route is permitted and technically supported.
3. Obtain media through a user-authorized upload, or obtain captions through the official YouTube API when the user has permission to edit those captions.
4. Transcribe speech and singing, preserving segment timestamps.
5. Translate the transcript into the selected language.
6. Display original and translated segments side by side.

**YouTube access note:** A public YouTube URL does not automatically grant permission to download its audio or captions. The official YouTube caption download method requires authorization from someone permitted to edit the video's captions. See [YouTube caption download documentation](https://developers.google.com/youtube/v3/docs/captions/download).

## Architecture direction

- **Frontend:** static HTML, CSS and JavaScript hosted with GitHub Pages.
- **Backend candidate:** Cloudflare Workers + Workflows.
- **Temporary media storage:** Cloudflare R2.
- **Job metadata and progress:** Cloudflare D1.
- **First transcription provider to benchmark:** AssemblyAI, with a replaceable provider adapter. Singing/lyrics accuracy must be tested separately; ordinary speech recognition performance does not guarantee accurate song lyrics.
- **Long jobs:** asynchronous workflow with job IDs, progress polling, retries and persisted provider job IDs.

The architecture and trade-offs are documented in [BACKEND-RESEARCH.md](./BACKEND-RESEARCH.md). These are design decisions for the next implementation stage, not features that are already deployed.

## Run locally

Open `index.html` in a modern browser, or serve the repository with any static HTTP server.

## Roadmap

- [x] Create the initial responsive interface.
- [x] Add YouTube URL validation and language selectors.
- [x] Research a compliant ingestion approach, backend architecture and transcription provider.
- [ ] Add authorized media upload and permission checks.
- [ ] Implement asynchronous full-video processing jobs.
- [ ] Integrate speech transcription with timestamps.
- [ ] Benchmark singing/lyrics recognition for Chinese, Japanese, Korean, English and Spanish.
- [ ] Add translation and bilingual results view.
- [ ] Add progress, errors, retry, retention and job deletion.
- [ ] Deploy the frontend and backend.

## Disclaimer

This project is independent and is not affiliated with YouTube. Users must have the necessary rights and permissions to process any submitted content. Availability depends on the selected processing provider and applicable platform terms.
