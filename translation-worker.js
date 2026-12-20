import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2';
env.allowLocalModels = false;
let translator = null;
self.onmessage = async (event) => {
  const { id, type, segments, source, target } = event.data || {};
  if (type !== 'translate') return;
  try {
    if (!translator) {
      self.postMessage({ id, type: 'status', message: 'Loading multilingual translation model…' });
      translator = await pipeline('translation', 'huggingworld/m2m100_418M', {
        progress_callback: p => {
          if (p.status === 'progress') self.postMessage({ id, type: 'download', progress: p.progress || 0, file: p.file || '' });
        }
      });
    }
    const translated = [];
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      const text = (segment.text || '').trim();
      if (!text) {
        translated.push({ ...segment, translation: '' });
      } else {
        const output = await translator(text, { src_lang: source, tgt_lang: target });
        translated.push({ ...segment, translation: output?.[0]?.translation_text || '' });
      }
      self.postMessage({ id, type: 'progress', completed: i + 1, total: segments.length });
    }
    self.postMessage({ id, type: 'complete', segments: translated });
  } catch (error) {
    self.postMessage({ id, type: 'error', message: error?.message || String(error) });
  }
};
