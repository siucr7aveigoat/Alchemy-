// Generates icons.js: every Little Alchemy icon rebuilt as a simple 3D, logo-style icon.
// The seven approved hero icons are exact vectors; the rest are the site artwork
// re-lit and colour-boosted into the same vivid, soft-3D look.
const fs = require('fs');
const sharp = require('sharp');

const WIKI = 'https://little-alchemy.fandom.com/wiki/Elements_(Little_Alchemy_1)';
const ALIAS = { waterlilly: 'waterlily' };
const S = 64;            // symbol viewBox size
const IN = 56;           // site icon size inside the 64 box
const PAD = (S - IN) / 2;

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const decode = s => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'");

function gameNames() {
  const txt = fs.readFileSync('items.js', 'utf8');
  let rec = '';
  for (const m of txt.matchAll(/REC2\+="([^"]*)"/g)) rec += m[1];
  const outs = rec.split(';').filter(Boolean).map(l => l.split('=')[0]).filter(Boolean);
  return [...new Set(['Air', 'Earth', 'Fire', 'Water', ...outs])];
}

async function fetchWiki() {
  const API = 'https://little-alchemy.fandom.com/api.php?action=parse&page=Elements_(Little_Alchemy_1)&prop=text&format=json&origin=*';
  const H = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', 'accept': 'application/json,text/html;q=0.9,*/*;q=0.8', 'accept-language': 'en-US,en;q=0.9' };
  try {
    const r = await fetch(API, { headers: H });
    if (r.ok) return (await r.json()).parse.text['*'];
    console.log('api status', r.status);
  } catch (e) { console.log('api fetch failed', String(e)); }
  const r2 = await fetch(WIKI, { headers: H });
  if (!r2.ok) throw new Error('wiki ' + r2.status);
  return r2.text();
}

function parseImages(html) {
  const map = {};
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const ds = (tag.match(/\bdata-src="([^"]+)"/) || [])[1];
    const ss = (tag.match(/\bsrc="([^"]+)"/) || [])[1];
    let src = ds && ds.includes('/little-alchemy/images/') ? ds : ss;
    if (!src || !src.includes('/little-alchemy/images/')) continue;
    if (src.startsWith('//')) src = 'https:' + src;
    let su;
    try { su = new URL(src); } catch (_) { continue; }
    su.pathname = su.pathname.replace(/\/revision\/latest(\/scale-to-width-down\/\d+)?$/, '/revision/latest');
    src = su.toString();
    let alt = decode((tag.match(/\balt="([^"]*)"/) || [])[1] || '').trim();
    if (!alt) {
      const b = decodeURIComponent(src.split('/').pop().split('?')[0]);
      if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(b)) continue;
      alt = b.replace(/\.(png|jpe?g|webp|gif|svg)$/i, '').replace(/_/g, ' ');
    }
    const n = norm(alt);
    if (!n || n === 'wiki' || n.includes('site') || n === 'littlealchemy') continue;
    if (!map[n]) map[n] = { name: alt, url: src };
  }
  return map;
}

async function grab(url, tries = 3) {
  const H = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', 'accept': 'image/avif,image/webp,image/png,image/*,*/*;q=0.8', 'referer': 'https://little-alchemy.fandom.com/' };
  const urls = [url, 'https://images.weserv.nl/?url=' + encodeURIComponent(url.replace(/^https?:\/\//, ''))];
  let last;
  for (const u of urls) {
    for (let i = 0; i < tries; i++) {
      try {
        const r = await fetch(u, { headers: H });
        if (!r.ok) throw new Error('http ' + r.status + ' ' + u.slice(0, 60));
        const ct = r.headers.get('content-type') || '';
        if (!ct.startsWith('image/')) throw new Error('not image: ' + ct + ' ' + u.slice(0, 60));
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length < 200) throw new Error('too small ' + buf.length);
        return { buf, ct, len: buf.length };
      } catch (e) { last = e; await new Promise(r => setTimeout(r, 500 * (i + 1))); }
    }
  }
  throw last;
}

// Remove an opaque white/near-white square background connected to the border.
async function clean(buf) {
  const { data, info } = await sharp(buf).resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const isBg = i => data[i * 4 + 3] >= 64 && Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= 232;
  let border = 0, bwhite = 0;
  for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { border++; if (isBg(y * W + x)) bwhite++; }
  for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { border++; if (isBg(y * W + x)) bwhite++; }
  let removed = 0;
  if (bwhite / border > 0.8) {
    const stack = [];
    for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { const i = y * W + x; if (isBg(i)) stack.push(i); }
    for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { const i = y * W + x; if (isBg(i)) stack.push(i); }
    const seen = new Uint8Array(W * H);
    while (stack.length) {
      const i = stack.pop();
      if (seen[i] || !isBg(i)) continue;
      seen[i] = 1;
      data[i * 4 + 3] = 0; removed++;
      const x = i % W, y = (i - x) / W;
      if (x > 0) stack.push(i - 1);
      if (x < W - 1) stack.push(i + 1);
      if (y > 0) stack.push(i - W);
      if (y < H - 1) stack.push(i + W);
    }
  }
  return { data, W, H, removed };
}

// Vivid, simple 3D look: boost saturation, add a smooth top-left-to-bottom-right
// gradient, a soft rounded volume and a gentle sheen — no harsh glass glints.
function sculpt(data, W, H) {
  const N = W, M = W * H;
  const a = new Uint8Array(M);
  for (let i = 0; i < M; i++) a[i] = data[i * 4 + 3] >= 110 ? 1 : 0;
  const INF = 1e6, d = new Float32Array(M);
  for (let i = 0; i < M; i++) d[i] = a[i] ? INF : 0;
  const D = 1.4142;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (!a[i]) continue; let v = d[i];
    if (x > 0) v = Math.min(v, d[i - 1] + 1);
    if (y > 0) v = Math.min(v, d[i - W] + 1);
    if (x > 0 && y > 0) v = Math.min(v, d[i - W - 1] + D);
    if (x < W - 1 && y > 0) v = Math.min(v, d[i - W + 1] + D);
    d[i] = v;
  }
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x; if (!a[i]) continue; let v = d[i];
    if (x < W - 1) v = Math.min(v, d[i + 1] + 1);
    if (y < H - 1) v = Math.min(v, d[i + W] + 1);
    if (x < W - 1 && y < H - 1) v = Math.min(v, d[i + W + 1] + D);
    if (x > 0 && y < H - 1) v = Math.min(v, d[i + W - 1] + D);
    d[i] = v;
  }
  const R = N * 0.15, h = new Float32Array(M);
  for (let i = 0; i < M; i++) {
    const t = Math.min(1, d[i] / R);
    h[i] = Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)));
  }
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a[y * W + x]) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  const bw = Math.max(1, maxX - minX), bh = Math.max(1, maxY - minY);
  const Lx = -0.40, Ly = -0.55, Lz = 0.73; // light from top-left
  const Hx = -0.26, Hy = -0.35, Hz = 0.90; // soft highlight direction
  const S = 1.1, out = Buffer.from(data);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (!a[i]) continue;
    const xl = x > 0 ? i - 1 : i, xr = x < W - 1 ? i + 1 : i, yu = y > 0 ? i - W : i, yd = y < H - 1 ? i + W : i;
    const gx = (h[xr] - h[xl]) * 0.5 * S, gy = (h[yd] - h[yu]) * 0.5 * S;
    const il = 1 / Math.sqrt(gx * gx + gy * gy + 1);
    const nx = -gx * il, ny = -gy * il, nz = il;
    const diff = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
    const spec = Math.pow(Math.max(0, nx * Hx + ny * Hy + nz * Hz), 12);
    const edge = Math.min(1, d[i] / (N * 0.045));
    const u = (x - minX) / bw, v = (y - minY) / bh;
    // smooth gradient across the icon: light top-left, deeper bottom-right
    const g = Math.max(-1, Math.min(1, (0.5 - u) * 1.25 + (0.52 - v) * 1.25));
    const tone = 1 + 0.17 * g;
    const vol = 0.94 + 0.12 * diff;
    const rim = 0.965 + 0.035 * edge;
    let r = data[i * 4], gg = data[i * 4 + 1], b = data[i * 4 + 2];
    const gray = 0.299 * r + 0.587 * gg + 0.114 * b;
    const sat = 1.62;
    r = gray + (r - gray) * sat; gg = gray + (gg - gray) * sat; b = gray + (b - gray) * sat;
    const f = tone * vol * rim * 1.02;
    r *= f; gg *= f; b *= f;
    const q1 = (u - 0.31) / 0.27, q2 = (v - 0.24) / 0.18;
    const sheen = Math.exp(-0.5 * (q1 * q1 + q2 * q2)) * 26;
    const sp = sheen * (0.45 + 0.55 * edge) + spec * 44;
    out[i * 4] = Math.max(0, Math.min(255, r + sp));
    out[i * 4 + 1] = Math.max(0, Math.min(255, gg + sp * 0.99));
    out[i * 4 + 2] = Math.max(0, Math.min(255, b + sp * 0.97));
  }
  return out;
}

async function makeIcon(buf) {
  const { data, W, H, removed } = await clean(buf);
  const lit = sculpt(data, W, H);
  const face = await sharp(lit, { raw: { width: W, height: H, channels: 4 } })
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.5 })
    .webp({ quality: 90, alphaQuality: 97, effort: 5, smartSubsample: true })
    .toBuffer();
  const round = `<g transform="translate(${PAD} ${PAD})"><image width="${IN}" height="${IN}" href="IMG"/></g>`;
  return { face, round, removed, W, H };
}

// The approved hero icons: website shapes redrawn as clean vector gradients.
function airDash() {
  let s = '';
  const rows = [40, 82, 124, 166, 208, 250];
  rows.forEach((y, i) => {
    const off = i % 2 === 0 ? 30 : 0;
    [0, 106, 211].forEach(x => { s += `<rect x="${off + x}" y="${y}" width="59" height="10" rx="5" fill="url(#wind)"/>`; });
  });
  return s;
}

const HERO = {
  Earth: '<g transform="translate(4 6.9) scale(.18667)"><path fill="url(#dirt)" d="M0 98L132 58 300 101 133 247 20 138 26 132Z"/><path fill="#50210e" opacity=".32" d="M0 98L49 113 26 132ZM69 119L159 109 133 247Z"/><path fill="#ffb350" opacity=".22" d="M20 138L69 119 133 247Z"/><path fill="#482015" opacity=".4" d="M201 128L300 101 133 247Z"/><path fill="url(#turf)" d="M0 98L48 84 60 60 96 69 132 57 201 70 267 68 249 81 300 101 242 104 201 128 159 109 80 136 69 119 20 138 48 113Z"/><path fill="#e9ffa0" opacity=".42" d="M60 60L96 69 132 57 201 70 133 62 97 73Z"/><path fill="#205f25" d="M211 95Q201 90 201 55Q205 79 212 86L217 64 217 87Q233 76 239 56Q233 88 211 95M49 90L38 78 48 83 54 71 52 90Z"/><path d="M49 88L43 70" stroke="#35892d" stroke-width="3"/><path fill="#ff437b" d="M40 67Q40 59 46 64Q53 63 49 70Q51 77 43 74Q36 77 38 70Q34 66 40 67"/><circle cx="44" cy="69" r="3" fill="#ffdf67"/><path fill="#57271a" opacity=".7" d="M120 149q4-4 11 1q-2 9-9 4ZM75 174q9-1 10 7q-8 0-10-7M199 159q8-3 6 8q-6 1-6-8"/></g>',
  Water: '<g transform="translate(4 4) scale(.18667)"><path fill="url(#sea)" d="M150 0C145 133 60 159 60 226C60 275 97 300 150 300C203 300 240 275 240 226C240 159 155 133 150 0Z"/><ellipse cx="110" cy="203" rx="16" ry="33" transform="rotate(28 110 203)" fill="#fff" opacity=".55"/></g>',
  Fire: '<g transform="translate(4 4) scale(.18667)"><path fill="url(#hot)" d="M116 0Q133 15 146 40L148 28Q197 96 202 158Q216 145 194 99C229 136 243 172 243 205C243 256 195 300 143 300C88 300 57 265 57 217Q57 173 94 148Q81 184 92 178C121 147 139 67 116 0Z"/><path fill="url(#core)" d="M150 167C132 201 103 220 103 251A46 46 0 0 0 195 251C195 219 166 194 150 167Z"/></g>',
  Air: `<g transform="translate(4 4) scale(.18667)">${airDash()}</g>`,
  Steam: '<g transform="translate(5.91 7.13) scale(.17391)"><path fill="url(#puff)" d="M138 296L115 190C76 209 49 162 73 140C23 134 22 65 79 64C52 35 92 -16 137 21C162 -20 251 7 221 65C261 57 285 108 239 133C274 173 221 211 187 188L169 296Q155 304 138 296Z"/><path stroke="#5484c6" stroke-width="4.5" stroke-linecap="round" opacity=".72" d="M153 77V210M113 106L134 183M194 106L173 183M115 190L111 167M187 188L191 166"/><ellipse cx="101" cy="36" rx="18" ry="9" transform="rotate(-23 101 36)" fill="white" opacity=".8"/></g>',
  Lava: '<g transform="translate(4 5.7) scale(.17949)"><path fill="url(#magma)" d="M0 34C55 15 93 81 122 129C147 166 178 155 213 183C239 202 276 177 295 219C320 272 259 270 213 247Q192 236 200 260C207 285 169 262 136 208C90 137 57 74 0 34Z"/><path fill="#ffea93" opacity=".65" d="M174 194Q199 196 218 211Q223 219 214 217Q194 204 174 194"/></g>',
  Sun: '<g transform="translate(4 4) scale(.18667)"><g stroke="#ffb12d" stroke-width="6" stroke-linecap="round"><path d="M150 4V32M150 268V296M4 150H32M268 150H296"/><path d="M150 4V32M150 268V296M4 150H32M268 150H296" transform="rotate(22.5 150 150)"/><path d="M150 4V32M150 268V296M4 150H32M268 150H296" transform="rotate(45 150 150)"/><path d="M150 4V32M150 268V296M4 150H32M268 150H296" transform="rotate(67.5 150 150)"/></g><circle cx="150" cy="150" r="105" fill="url(#core)"/></g>'
};

const DEFS = `<defs>
<radialGradient id="sea" cx="35%" cy="42%" r="65%"><stop stop-color="#a6e6ff"/><stop offset=".42" stop-color="#68b9fa"/><stop offset=".85" stop-color="#3187e9"/><stop offset="1" stop-color="#1465d3"/></radialGradient>
<radialGradient id="hot" cx="35%" cy="37%" r="63%"><stop stop-color="#ffb449"/><stop offset=".45" stop-color="#ff7829"/><stop offset=".84" stop-color="#f84318"/><stop offset="1" stop-color="#e8220e"/></radialGradient>
<radialGradient id="core" cx="38%" cy="30%" r="76%"><stop stop-color="#fff9b8"/><stop offset=".54" stop-color="#ffda67"/><stop offset="1" stop-color="#ffa521"/></radialGradient>
<radialGradient id="turf" cx="35%" cy="19%" r="85%"><stop stop-color="#bcf767"/><stop offset=".42" stop-color="#7bdd3f"/><stop offset=".82" stop-color="#38b53a"/><stop offset="1" stop-color="#20903e"/></radialGradient>
<radialGradient id="dirt" cx="22%" cy="10%" r="82%"><stop stop-color="#ed9f51"/><stop offset=".52" stop-color="#b55f2c"/><stop offset="1" stop-color="#64301b"/></radialGradient>
<linearGradient id="wind" x2=".12" y2="1"><stop stop-color="#e1faff"/><stop offset=".45" stop-color="#9ee1ff"/><stop offset="1" stop-color="#579cef"/></linearGradient>
<radialGradient id="puff" cx="34%" cy="22%" r="81%"><stop stop-color="#fff"/><stop offset=".45" stop-color="#e3f4ff"/><stop offset=".84" stop-color="#a1c9f6"/><stop offset="1" stop-color="#6696de"/></radialGradient>
<linearGradient id="magma" x1=".3" y1=".7" x2=".72" y2=".3"><stop stop-color="#d92511"/><stop offset=".34" stop-color="#ff5e18"/><stop offset=".53" stop-color="#ffad39"/><stop offset=".8" stop-color="#ff6922"/><stop offset="1" stop-color="#c81e10"/></linearGradient>
</defs>`;

const BUILDER = `
(()=>{const ns='http://www.w3.org/2000/svg';for(const s of [...document.querySelectorAll('symbol')]){if(s.id in SYM3D)s.remove()}
const svg=document.createElementNS(ns,'svg');svg.setAttribute('style','position:absolute;width:0;height:0');svg.setAttribute('aria-hidden','true');
svg.innerHTML=DEFSJS;
for(const k in SYM3D){const sy=document.createElementNS(ns,'symbol');sy.setAttribute('id',k);sy.setAttribute('viewBox','0 0 64 64');sy.innerHTML=SYM3D[k];svg.append(sy)}
document.body.append(svg)})();`;

(async () => {
  const report = { generatedAt: new Date().toISOString(), gameCount: 0, wikiCount: 0, unmatchedGame: [], failed: [], totalBytes: 0, removedBg: [] };
  const names = gameNames();
  report.gameCount = names.length;
  const html = await fetchWiki();
  const imgs = parseImages(html);
  report.wikiCount = Object.keys(imgs).length;
  console.log('game', names.length, 'wiki images', report.wikiCount);

  const map = {};
  const seenKeys = new Set();
  for (const n of names) {
    const k = n.replace(/ /g, '');
    if (seenKeys.has(k)) continue;
    seenKeys.add(k);
    const nn = norm(n);
    const hit = imgs[nn] || imgs[ALIAS[nn] || ''] || imgs[nn.replace(/lilly/g, 'lily')];
    if (hit) map[k] = { url: hit.url, src: hit.name, name: n };
    else report.unmatchedGame.push({ name: n, norm: nn });
  }

  const out = {};
  for (const [k, markup] of Object.entries(HERO)) out[k] = markup;

  const entries = Object.entries(map).filter(([k]) => !(k in HERO));
  let cursor = 0;
  const CONC = 6;
  async function worker() {
    while (cursor < entries.length) {
      const [k, info] = entries[cursor++];
      try {
        const g = await grab(info.url);
        const r = await makeIcon(g.buf);
        const b64 = r.face.toString('base64');
        const svg = r.round.replace('IMG', 'data:image/webp;base64,' + b64);
        out[k] = svg;
        if (r.removed) report.removedBg.push(k);
        report.totalBytes += svg.length;
      } catch (e) {
        report.failed.push({ key: k, name: info.name, url: info.url, err: String(e && e.message || e) });
      }
      if (cursor % 50 === 0) console.log('done', cursor, '/', entries.length, 'bytes', report.totalBytes);
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));

  const js = '// Auto-generated by scripts/gen-icons.js — Little Alchemy icons in a vivid, simple 3D logo style\nconst SYM3D=' + JSON.stringify(out) + ';\nconst SYM_DEFS=' + JSON.stringify(DEFS) + ';' + BUILDER.replace('DEFSJS', 'SYM_DEFS') + '\n';
  fs.writeFileSync('icons.js', js);
  report.iconsFileBytes = js.length;
  report.iconsCount = Object.keys(out).length;
  fs.writeFileSync('icon-report.json', JSON.stringify(report, null, 2));
  console.log('WROTE icons.js', js.length, 'bytes,', Object.keys(out).length, 'icons, failed', report.failed.length);
})().catch(e => { console.error(e); try { fs.writeFileSync('icon-report.json', JSON.stringify({ fatal: String(e && e.stack || e) }, null, 2)); } catch (_) { } process.exit(1); });
