// Loads the playwright-core that ships with the globally installed @playwright/cli,
// so recordings use the browsers already on this machine.
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';
const candidates = [
  process.env.PW_CORE,
  join(homedir(), '.nvm/versions/node/v22.6.0/lib/node_modules/@playwright/cli/node_modules/playwright-core'),
].filter(Boolean);
let pw;
for (const c of candidates) {
  try { pw = createRequire(import.meta.url)(c); break; } catch { /* try next */ }
}
if (!pw) throw new Error('playwright-core not found; set PW_CORE');
export const { chromium } = pw;
