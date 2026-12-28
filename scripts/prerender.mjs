// Prerenders the 18 public pages (6 languages x home / product / blog) with
// headless Edge and stores the rendered #root HTML as fragments in ./prerender.
// scripts/postbuild.mjs injects those fragments into the generated entry files,
// so the deployed HTML already contains the full content for crawlers that do
// not execute JavaScript (Bing, Yandex, AI crawlers).
//
// Run manually after UI changes:  npm run prerender
// (Cloudflare's build image has no browser, so the fragments are committed and
// only re-generated when the page markup or copy changes.)
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { randomBytes } from 'node:crypto';

const root = process.cwd();
const dist = join(root, 'dist');
const outDir = join(root, 'prerender');
const PORT = 5311;

const EDGE_CANDIDATES = [
  process.env.PRERENDER_BROWSER,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const browser = EDGE_CANDIDATES.find((p) => existsSync(p));
if (!browser) {
  console.error('prerender: no Edge/Chrome binary found; set PRERENDER_BROWSER');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
};

const server = createServer((req, res) => {
  let u = decodeURIComponent((req.url || '/').split('?')[0]);
  if (u.endsWith('/')) u += 'index.html';
  let file = join(dist, u.replace(/^\/+/, ''));
  if (!file.startsWith(dist) || !existsSync(file)) {
    res.writeHead(404);
    return res.end('404');
  }
  res.writeHead(200, { 'content-type': MIME[extname(file).toLowerCase()] || 'application/octet-stream' });
  res.end(readFileSync(file));
});

function extractRoot(html) {
  const marker = '<div id="root">';
  const start = html.indexOf(marker);
  if (start < 0) return '';
  let i = start + marker.length;
  let depth = 1;
  while (i < html.length && depth > 0) {
    const open = html.indexOf('<div', i);
    const close = html.indexOf('</div>', i);
    if (close < 0) break;
    if (open >= 0 && open < close) {
      depth += 1;
      i = open + 4;
    } else {
      depth -= 1;
      if (depth === 0) return html.slice(start + marker.length, close);
      i = close + 6;
    }
  }
  return '';
}

const ROUTES = [
  ['home', ''],
  ['product', 'products/abs-faucet-handles/'],
  ['blog', 'blog/abs-vs-brass-faucet-handles/'],
  ['sliders', 'products/shower-sliders/'],
  ['socket', 'products/quick-install-socket/'],
  ['quickfindHandles', 'quick-find/handles/'],
  ['quickfindAccessories', 'quick-find/accessories/'],
];
const LOCALES = ['en', 'ru', 'vi', 'hi', 'pt', 'zh'];

const targets = [];
for (const [name, route] of ROUTES) {
  for (const code of LOCALES) {
    const path = code === 'en' ? `/${route}` : `/${code}/${route}`;
    targets.push({ key: `${name}-${code}`, path, url: `http://127.0.0.1:${PORT}${path}` });
  }
}

function dump(url) {
  return new Promise((resolve, reject) => {
    const profile = join(tmpdir(), `xhp-${randomBytes(6).toString('hex')}`);
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--hide-scrollbars',
      '--window-size=1440,900',
      '--virtual-time-budget=9000',
      `--user-data-dir=${profile}`,
      '--dump-dom',
      url,
    ];
    const child = spawn(browser, args, { stdio: ['ignore', 'pipe', 'ignore'] });
    const chunks = [];
    child.stdout.on('data', (c) => chunks.push(c));
    child.on('error', reject);
    child.on('close', () => {
      try { rmSync(profile, { recursive: true, force: true }); } catch (e) {}
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
  });
}

async function main() {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  mkdirSync(outDir, { recursive: true });
  let ok = 0;
  for (const t of targets) {
    const doc = await dump(t.url);
    const rootHtml = extractRoot(doc);
    if (rootHtml.length < 4000) {
      console.error('prerender: FAILED (too small) ->', t.key, rootHtml.length);
      continue;
    }
    writeFileSync(join(outDir, `${t.key}.html`), rootHtml, 'utf8');
    console.log('prerender:', t.key.padEnd(12), String(rootHtml.length).padStart(7), 'chars');
    ok += 1;
  }
  server.close();
  console.log(`prerender: done ${ok}/${targets.length}`);
  process.exit(ok === targets.length ? 0 : 1);
}

main().catch((e) => {
  console.error('prerender error', e);
  process.exit(1);
});
