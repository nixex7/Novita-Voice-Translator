# Backend research and implementation plan

Research checked: 19 December 2026.

## Executive decision

Keep GitHub Pages as the static frontend. Build the first backend iteration on Cloudflare Workers + Workflows + R2 + D1:

- **Workers**: authenticated API endpoints, signed upload URLs, job creation, job status and result retrieval.
- **R2**: temporary storage for user-uploaded media and generated artifacts. Do not store media in Workflow state.
- **D1**: job metadata, progress, selected languages, provider IDs, errors and transcript segment metadata.
- **Workflows**: durable orchestration for long jobs, retries and waiting for an external transcription provider. A Workflow step can wait on network I/O without a fixed wall-clock duration; steps have configurable CPU limits. See [Cloudflare Workflows limits](https://developers.cloudflare.com/workflows/reference/limits/) and [retry guidance](https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/).

This fits a process-the-whole-video-first experience better than trying to keep one browser request open. The frontend should create a job, receive a job ID, and poll a status endpoint (or later use server-sent events).

## Important YouTube constraint

Do **not** implement an unofficial YouTube audio downloader or assume that a public video URL is sufficient permission to retrieve its audio.

The official YouTube Data API caption methods are restricted:
- `captions.list` returns caption-track metadata, not the caption text.
- `captions.download` requires OAuth authorization from a user who has permission to edit that video's captions.

Sources: [captions.list](https://developers.google.com/youtube/v3/docs/captions/list), [captions.download](https://developers.google.com/youtube/v3/docs/captions/download), [YouTube API developer policies](https://developers.google.com/youtube/terms/developer-policies/).

Therefore, implement two supported ingestion routes:

1. **Upload a media file** that the user owns or is authorized to process. Upload directly to R2 using a short-lived signed URL; validate file type, size and duration on the backend.
2. **Authorized captions route** for videos where the signed-in user has permission to edit/download the caption track through the official YouTube API. Preserve the returned timestamps and source language.

A pasted YouTube URL can still be accepted for video identification and metadata, but the UI must clearly explain when audio/captions cannot be accessed. Do not promise that every public YouTube URL can be transcribed.

## Speech and singing transcription candidate

### AssemblyAI — first provider to benchmark

The current official pricing page lists:
- AssemblyAI-STT-3.7 recorded audio: **$0.21 per audio hour**, 32 languages, automatic language detection, code-switching and word-level timestamps.
- Universal-2: **$0.15 per audio hour**, 99 languages.
- Optional speaker diarization is separately priced.

Source: [AssemblyAI pricing](https://www.assemblyai.com/pricing/) and [model documentation](https://www.assemblyai.com/docs/getting-started/models).

This makes AssemblyAI a practical first integration candidate for speech, including the project's priority languages (Mandarin, Japanese, Korean, English and Spanish). However, provider claims about speech recognition do **not** establish reliable singing/lyrics recognition. Singing must be evaluated separately with a test set of licensed/owned clips, especially Mandarin/Japanese/Korean vocals, instrumental backing, rap and overlapping vocals. Do not market full-song accuracy until that test passes.

The provider accepts audio for transcription; the app remains responsible for obtaining the audio through an authorized route. Do not send a YouTube URL to a provider unless that provider explicitly documents and permits that exact source workflow.

## Proposed job lifecycle

1. `created`: user submits URL or begins an authorized file upload.
2. `validating`: validate ownership/permission path, MIME type, file size, duration and selected languages.
3. `ingesting`: store authorized media temporarily in R2, or obtain authorized caption data.
4. `transcribing`: submit the media to the selected speech-to-text provider.
5. `transcription_ready`: normalize provider output to timestamped segments.
6. `translating`: translate segments in batches while preserving segment IDs and timestamps.
7. `completed`: store result JSON and expose original/translated text side by side.
8. `failed` / `needs_user_action`: expose a clear reason and safe retry path.

Use idempotency keys so retries do not create duplicate paid transcription jobs. Persist provider job IDs and check status rather than resubmitting on every poll. Delete temporary media after a configurable retention period; let the user delete a job earlier.

## API shape (initial proposal)

- `POST /api/jobs` — create a job and return `jobId`.
- `POST /api/uploads` — request a short-lived direct-to-R2 upload URL.
- `POST /api/jobs/:jobId/submit` — confirm upload and start the Workflow.
- `GET /api/jobs/:jobId` — return state, progress, duration and safe error details.
- `GET /api/jobs/:jobId/result` — return normalized bilingual segments when completed.
- `DELETE /api/jobs/:jobId` — delete job metadata and associated temporary objects.

Never expose provider API keys in the browser. Store secrets as backend environment secrets. Add per-user rate limits, maximum upload size/duration, cost caps and abuse protection before making the endpoint public.

## Normalized result format

Each segment should contain:
- `id`
- `startMs` and `endMs`
- `originalText`
- `translatedText`
- `speaker` (optional)
- `kind` (`speech`, `singing` or `unknown`)
- `confidence` (optional; provider-specific values must be normalized carefully)

Keep timestamps tied to the original audio. Translation must not reorder segments or invent timing. For singing, allow manual correction because lyric transcription is inherently more error-prone than ordinary speech recognition.

## Cost illustration

At the listed AssemblyAI-STT-3.7 rate of $0.21/audio hour, transcription alone is approximately:
- 10-minute video: $0.035
- 30-minute video: $0.105
- 60-minute video: $0.21

These are estimates for transcription only. They exclude translation, storage, backend usage, taxes, retries and any provider add-ons. Verify live pricing before launch.

## Next implementation milestones

1. Add upload UX and an explicit permission/rights confirmation.
2. Add Cloudflare backend skeleton and D1 job schema.
3. Add R2 signed uploads and media validation.
4. Add Workflow orchestration and job status polling.
5. Integrate AssemblyAI behind a provider adapter; keep the provider replaceable.
6. Add translation adapter and bilingual timestamped results.
7. Build a small benchmark for singing accuracy before claiming song support.
8. Add retention/deletion, rate limits, monitoring and cost controls.

## Official references

- [YouTube Data API captions.list](https://developers.google.com/youtube/v3/docs/captions/list)
- [YouTube Data API captions.download](https://developers.google.com/youtube/v3/docs/captions/download)
- [YouTube API Services Developer Policies](https://developers.google.com/youtube/terms/developer-policies/)
- [AssemblyAI pricing](https://www.assemblyai.com/pricing/)
- [AssemblyAI models](https://www.assemblyai.com/docs/getting-started/models)
- [Cloudflare Workflows limits](https://developers.cloudflare.com/workflows/reference/limits/)
- [Cloudflare Workflows retries](https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/)
