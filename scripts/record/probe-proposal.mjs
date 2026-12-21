import { chromium } from './pw.mjs';
import { raw } from './mocks.mjs';
import { installBuilderMocks, proposalDoc, API_HOST } from './builder-mocks.mjs';
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const writes = [], unknown = [];
await installBuilderMocks(ctx, { writes, unknown, specific: async (route, u) => {
  if (u.hostname === API_HOST && u.pathname.includes('/proposal/getProposal/')) { await route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: JSON.stringify({ message: 'ok', data: proposalDoc([]) }) }); return true; }
  return false;
} });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror:', e.message.slice(0, 160)));
await page.goto('http://localhost:5173/proposal-builder/demo-1', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
await page.screenshot({ path: raw('probe-proposal.png') });
console.log('unknown GET', [...new Set(unknown)], 'writes', writes);
await b.close();
