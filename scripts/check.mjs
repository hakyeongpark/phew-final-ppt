#!/usr/bin/env node
/* 올리기 전 검수. 설치할 것 없이 node 만 있으면 돈다.
   오류가 하나라도 있으면 실패(1)로 끝나고, 경고는 알려만 준다. */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KB = 1024, MB = 1024 * KB;

/* 용량 기준. 바꿀 때는 팀과 상의하고 README 표도 같이 고친다 */
const LIMIT = {
  image: { warn: 300 * KB, max: 600 * KB },
  video: { warn: 6 * MB, max: 12 * MB },
  code: { warn: 300 * KB, max: 600 * KB },      // index.html, deck.css, deck.js 각각
  other: { warn: 500 * KB, max: 1 * MB },
  total: { warn: 50 * MB, max: 90 * MB },       // 배포되는 파일 전체
  rasterAsWebp: 150 * KB,                       // 이보다 큰 png·jpg는 webp로 바꾼다
  dataUri: 8 * KB,
};
const IMAGE = new Set(['.webp', '.png', '.jpg', '.jpeg', '.svg', '.avif', '.gif']);
const VIDEO = new Set(['.mp4', '.webm']);
const BANNED = new Set(['.mov', '.avi', '.psd', '.ai', '.fig', '.zip', '.pptx', '.key', '.tif', '.tiff', '.heic', '.bmp']);
const SKIP = new Set(['.git', 'node_modules', '.github', '.githooks', 'scripts', '.vercel', '_src']);
const NOT_DEPLOYED = new Set(['README.md', 'CLAUDE.md', 'NOTES.md', 'package.json', '.gitignore', '.vercelignore']);

const errors = [], warns = [];
const err = m => errors.push(m), warn = m => warns.push(m);
const size = n => n >= MB ? (n / MB).toFixed(1) + 'MB' : Math.round(n / KB) + 'KB';

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || name === '.DS_Store' || name === '.gitkeep') continue;
    const p = join(dir, name), st = statSync(p);
    if (st.isDirectory()) walk(p, out); else out.push({ path: relative(ROOT, p).split('\\').join('/'), bytes: st.size });
  }
  return out;
}

/* ── 1. 파일 용량과 형식 ── */
const files = walk(ROOT).filter(f => !NOT_DEPLOYED.has(f.path));
let total = 0;
for (const f of files) {
  total += f.bytes;
  const ext = extname(f.path).toLowerCase();
  if (BANNED.has(ext)) { err(`${f.path}: ${ext} 파일은 올리지 않는다(원본은 _src/ 폴더나 드라이브에)`); continue; }
  if (/[^\x21-\x7E]/.test(f.path)) err(`${f.path}: 파일 이름에 한글·공백이 있다. 영문 소문자, 숫자, - _ 만 쓴다`);
  const kind = IMAGE.has(ext) ? 'image' : VIDEO.has(ext) ? 'video' : /\.(html|css|js|mjs)$/.test(ext) ? 'code' : 'other';
  const L = LIMIT[kind];
  if (f.bytes > L.max) err(`${f.path}: ${size(f.bytes)} — ${kind} 한도 ${size(L.max)} 초과`);
  else if (f.bytes > L.warn) warn(`${f.path}: ${size(f.bytes)} — 줄일 수 있으면 줄인다(권장 ${size(L.warn)} 이하)`);
  if (/\.(png|jpe?g)$/.test(ext) && f.bytes > LIMIT.rasterAsWebp) err(`${f.path}: ${size(f.bytes)} — webp로 바꾼다 (sh scripts/optimize.sh ${f.path})`);
  if (ext === '.gif' && f.bytes > LIMIT.rasterAsWebp) err(`${f.path}: 큰 gif는 mp4로 바꾼다`);
}
if (total > LIMIT.total.max) err(`전체 ${size(total)} — 한도 ${size(LIMIT.total.max)} 초과`);
else if (total > LIMIT.total.warn) warn(`전체 ${size(total)} — 권장 ${size(LIMIT.total.warn)}를 넘었다`);

/* ── 2. 코드가 가리키는 파일이 실제로 있는지(대소문자까지) ── */
let html = existsSync(join(ROOT, 'index.html')) ? readFileSync(join(ROOT, 'index.html'), 'utf8') : (err('index.html 이 없다'), '');
{ /* 장표 파일(parts.js, 2-middle/… 등)이 등록하는 실제 HTML 을 모아 index.html 과 함께 본다 */
  const list = [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"':]+\.js)["']/g)].map(m => m[1]).filter(s => s !== 'deck.js');
  const slides = list.filter(s => s.includes('/')), deck = [];
  try {
    const src = list.filter(s => existsSync(join(ROOT, s))).map(s => readFileSync(join(ROOT, s), 'utf8')).join('\n');
    new Function('deck', src)(deck);
  } catch (e) { err(`장표 파일을 읽다가 멈췄다: ${e.message}`); }
  if (deck.length !== slides.length) err(`장표 파일은 ${slides.length}개인데 등록된 장표는 ${deck.length}개다(파일 하나에 장표 하나)`);
  for (const f of files) if (/^\d-[^/]+\/.+\.js$/.test(f.path) && !slides.includes(f.path)) warn(`${f.path}: index.html 목록에 없다`);
  html += deck.join('\n');
}
/* index.html 이 연결한 스타일 파일을 모두 본다 */
const css = [...html.matchAll(/<link\b[^>]*\bhref\s*=\s*["']([^"':]+\.css)["']/g)].map(m => join(ROOT, m[1])).filter(existsSync).map(f => readFileSync(f, 'utf8')).join('\n');
const noComments = html.replace(/<!--[\s\S]*?-->/g, '');
const refs = new Set();
for (const m of noComments.matchAll(/\b(?:src|href|data-src|poster)\s*=\s*["']([^"'#?]+)/g)) refs.add(m[1]);
for (const m of (noComments + css).matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/g)) refs.add(m[1]);

function existsExact(rel) {
  let dir = ROOT;
  for (const seg of posix.normalize(rel).split('/')) {
    if (!existsSync(dir) || !readdirSync(dir).includes(seg)) return false;
    dir = join(dir, seg);
  }
  return true;
}
const used = new Set();
for (const r of refs) {
  if (/^(https?:)?\/\//.test(r)) { continue; }
  if (/^(data:|mailto:|about:)/.test(r)) continue;
  const rel = decodeURIComponent(r.replace(/^\.?\//, ''));
  used.add(rel);
  if (!existsExact(rel)) err(`${r}: 코드에서 쓰는데 파일이 없다(대소문자도 확인. 배포 서버는 구분한다)`);
}
for (const f of files) if (f.path.startsWith('assets/') && !used.has(f.path)) warn(`${f.path}: 어디서도 쓰지 않는다. 안 쓰면 지운다`);

/* ── 3. 장면 구조 ── */
const ids = new Map();
for (const m of noComments.matchAll(/<section\b[^>]*>/g)) {
  const tag = m[0];
  if (!/class\s*=\s*["'][^"']*\bscene\b/.test(tag)) continue;
  const id = (/\bid\s*=\s*["']([^"']+)/.exec(tag) || [])[1];
  if (!id) err(`id 없는 장면이 있다: ${tag.slice(0, 80)}`);
  else if (ids.has(id)) err(`장면 id "${id}" 가 두 번 쓰였다`);
  else ids.set(id, +((/data-steps\s*=\s*["'](\d+)/.exec(tag) || [])[1] || 0));
}
if (!ids.size) err('장면(<section class="scene">)이 하나도 없다');
{ /* data-at / data-until 이 그 장면의 data-steps 를 넘는지 */
  const parts = noComments.split(/(?=<section\b)/);
  for (const part of parts) {
    const head = /^<section\b[^>]*>/.exec(part); if (!head) continue;
    const id = (/\bid\s*=\s*["']([^"']+)/.exec(head[0]) || [])[1]; if (!ids.has(id)) continue;
    const max = ids.get(id);
    for (const m of part.matchAll(/data-(?:at|until)\s*=\s*["'](\d+)/g)) if (+m[1] > max) { err(`장면 "${id}": data-at/until="${m[1]}" 인데 data-steps 는 ${max} 이다`); break; }
  }
}

/* ── 4. 무거워지는 습관 ── */
for (const m of (html + css).matchAll(/data:[a-z]+\/[a-z0-9+.-]+;base64,([A-Za-z0-9+/=]+)/g)) if (m[1].length > LIMIT.dataUri) { err(`코드 안에 base64 로 박힌 파일(${size(m[1].length * .75)})이 있다. assets/ 파일로 뺀다`); break; }
for (const m of noComments.matchAll(/<img\b[^>]*>/g)) {
  if (!/\balt\s*=/.test(m[0])) warn(`alt 없는 그림: ${m[0].slice(0, 70)}`);
  if (!/\bwidth\s*=/.test(m[0]) && !/class\s*=\s*["'][^"']*\bfill\b/.test(m[0])) warn(`width/height 없는 그림(자리가 밀린다): ${m[0].slice(0, 70)}`);
}
for (const m of noComments.matchAll(/<video\b[^>]*>/g)) {
  if (/\bsrc\s*=/.test(m[0]) && !/data-src/.test(m[0])) warn(`영상은 src 대신 data-src 로(처음에 전부 내려받지 않게): ${m[0].slice(0, 70)}`);
  if (/data-autoplay/.test(m[0]) && !/\bmuted\b/.test(m[0])) err(`자동 재생 영상에 muted 가 없으면 브라우저가 막는다: ${m[0].slice(0, 70)}`);
}
const ext = [...noComments.matchAll(/<script\b[^>]*\bsrc\s*=\s*["'](https?:\/\/[^"']+)/g)].map(m => m[1]);
if (ext.length) warn(`밖에서 불러오는 스크립트 ${ext.length}개: ${ext.join(', ')} — 발표장 인터넷이 끊겨도 되는지 확인`);

/* ── 결과 ── */
const n = files.length;
console.log(`장면 ${ids.size}개 · 파일 ${n}개 · 전체 ${size(total)}`);
for (const w of warns) console.log('  경고  ' + w);
for (const e of errors) console.log('  오류  ' + e);
console.log(errors.length ? `\n오류 ${errors.length}건. 고친 뒤 다시 올린다.` : `\n통과${warns.length ? ` (경고 ${warns.length}건)` : ''}`);
process.exit(errors.length ? 1 : 0);
