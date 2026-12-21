// Turns raw Playwright recordings (raw-video/video-<name>/meta.json) into the
// web assets used by the site: public/video/<slug>.<loc>.{mp4,webm} + public/posters/<slug>.<loc>.jpg
// Run with `npm run media`. Needs no system ffmpeg; uses ffmpeg-static.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// name = what you pass on the command line; raw = folder raw-video/video-<raw>; loc = language of the clip.
const CLIPS = {
  'signature-en': { slug: 'e-signature', loc: 'en', raw: 'signature-en', speed: 1.8 },
  'signature-es': { slug: 'e-signature', loc: 'es', raw: 'signature-es', speed: 1.8 },
  'proposals-en': { slug: 'proposal-builder', loc: 'en', raw: 'proposals', speed: 2.2 },
  'proposals-es': { slug: 'proposal-builder', loc: 'es', raw: 'proposals-es', speed: 2.2 },
  'landings-en': { slug: 'ai-landings', loc: 'en', raw: 'landings', speed: 2.0 },
  'landings-es': { slug: 'ai-landings', loc: 'es', raw: 'landings-es', speed: 2.0 },
  'email-en': { slug: 'email-builder', loc: 'en', raw: 'email', speed: 2.0 },
  'email-es': { slug: 'email-builder', loc: 'es', raw: 'email-es', speed: 2.0 },
  // Crazy Imagine marketing site (public). Moderate speed: the site's animations must stay legible.
  'crazy-en': { slug: 'crazy-imagine', loc: 'en', raw: 'crazy-en', speed: 1.2 },
  'crazy-es': { slug: 'crazy-imagine', loc: 'es', raw: 'crazy-es', speed: 1.2 },
  'crazy-services-menu-en': { slug: 'crazy-imagine-services-menu', loc: 'en', raw: 'crazy-services-menu-en', speed: 1.3 },
  'crazy-services-menu-es': { slug: 'crazy-imagine-services-menu', loc: 'es', raw: 'crazy-services-menu-es', speed: 1.3 },
  'crazy-service-cards-en': { slug: 'crazy-imagine-service-cards', loc: 'en', raw: 'crazy-service-cards-en', speed: 1.2 },
  'crazy-service-cards-es': { slug: 'crazy-imagine-service-cards', loc: 'es', raw: 'crazy-service-cards-es', speed: 1.2 },
};
const only = process.argv.slice(2);

mkdirSync(join(root, 'public/video'), { recursive: true });
mkdirSync(join(root, 'public/posters'), { recursive: true });

function run(args) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || 'ffmpeg failed');
}

for (const [name, { slug, loc, raw, speed }] of Object.entries(CLIPS)) {
  if (only.length && !only.includes(name)) continue;
  const metaPath = join(root, `raw-video/video-${raw}/meta.json`);
  if (!existsSync(metaPath)) { console.log(`skip ${name} (no recording)`); continue; }
  const { cut, path } = JSON.parse(readFileSync(metaPath, 'utf8'));
  const vf = `setpts=PTS/${speed},fps=25,scale=1440:900:flags=lanczos,format=yuv420p`;
  const src = ['-ss', String(cut), '-i', path, '-an'];
  const mp4 = join(root, `public/video/${slug}.${loc}.mp4`);
  const webm = join(root, `public/video/${slug}.${loc}.webm`);
  const poster = join(root, `public/posters/${slug}.${loc}.jpg`);

  run([...src, '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-movflags', '+faststart', mp4]);
  run([...src, '-vf', vf, '-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '0', '-row-mt', '1', webm]);
  // Poster: a frame from the last second, where the finished state is on screen.
  run(['-sseof', '-1', '-i', mp4, '-frames:v', '1', '-q:v', '3', poster]);
  console.log(`ok ${slug} (${loc})`);
}
