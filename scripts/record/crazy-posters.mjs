// Posters for the Crazy Imagine clips: a frame that shows the animation, not the resting end state that
// transcode.mjs takes from the last second. Run after `node scripts/transcode.mjs crazy-*`, then re-embed provenance.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
// slug -> seconds into the final (sped-up) mp4
const AT = { 'crazy-imagine': 0.5, 'crazy-imagine-services-menu': 3.4, 'crazy-imagine-service-cards': 3.6 };
for (const loc of ['en', 'es']) {
  for (const [slug, t] of Object.entries(AT)) {
    const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(t), '-i', join(root, `public/video/${slug}.${loc}.mp4`), '-frames:v', '1', '-q:v', '3', join(root, `public/posters/${slug}.${loc}.jpg`)], { encoding: 'utf8' });
    if (r.status !== 0) throw new Error(r.stderr);
    console.log('poster', slug, loc, t);
  }
}
