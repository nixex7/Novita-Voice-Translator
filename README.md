# Novita Voice Translator

Novita Voice Translator is intended to let a user paste a YouTube link, prepare a translated transcript, then watch the embedded video with synchronized translated subtitles while keeping the original audio. It is not intended to download audio or subtitle files, and it does not provide dubbing.

## Current status

**YouTube URL and player preview prototype**
- Paste a YouTube watch, Shorts, live, embed, or youtu.be link.
- Choose spoken and subtitle languages.
- Load a privacy-enhanced embedded YouTube player preview.
- The page clearly reports that URL-to-Whisper transcription is not active yet.

**Important technical and policy limitation**

The YouTube IFrame Player API can embed and control playback, but it does not expose the media audio stream to page JavaScript. The YouTube Data API does not provide an endpoint for retrieving the audio stream. YouTube's Developer Policies prohibit separating or isolating audio/video components and prohibit downloading, importing, caching, or storing audiovisual content without prior written approval.

Therefore, a public YouTube URL alone cannot currently be passed to Whisper through an official YouTube API. OAuth does not grant this capability. The previous caption-track listing and SRT-download UI has been removed because downloading existing subtitles is not the product feature requested.

Before implementing URL-to-Whisper, the project needs prior written authorization from YouTube for the proposed audio-processing use case, or a separately licensed/authorized content source and provider that can lawfully process the supplied video URL. We will not use undocumented endpoints, scraping, stream-ripping services, or proxy workarounds.

## Intended processing flow after authorization

1. User pastes a YouTube URL and selects the output subtitle language.
2. An authorized service processes the audio and returns timestamped speech segments.
3. Whisper performs speech recognition (or an authorized equivalent).
4. M2M100 translates each timestamped segment.
5. Novita displays translated subtitles synchronized to the embedded video while preserving the original audio.

The application should not expose audio or subtitle download controls. Temporary processing, retention, privacy, and provider terms must be reviewed before enabling a backend.

## Repository

- `index.html`: URL input, language selection, YouTube preview, and honest capability status.
- `translation-worker.js`: retained model-worker prototype for a future authorized transcript-translation stage; it is not currently connected to YouTube URL processing.

## Run

Serve the repository over HTTPS (for example with GitHub Pages) or a local HTTP server. The page uses browser JavaScript and the YouTube privacy-enhanced embed.

## Project status

This is a front-end prototype, not a functioning RecCloud-equivalent URL-to-subtitle service yet. Do not advertise automatic YouTube audio translation until a compliant audio-processing source has been authorized and integrated.
