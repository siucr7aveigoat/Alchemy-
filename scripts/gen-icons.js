// Generates icons.js: every Little Alchemy icon redrawn in a rich, colorful 3D emoji style
// from the Little Alchemy website PNGs (full color, soft shading, highlights, drop shadow).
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
  const { data, info } = await sharp(buf).resize(120, 120, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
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

// Sculpt a soft dome height map from the silhouette, light it from the top-left
// with diffuse + specular + edge shading, and boost the site colours' saturation.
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
  const R = N * 0.16, h = new Float32Array(M);
  for (let i = 0; i < M; i++) {
    const t = Math.min(1, d[i] / R);
    h[i] = Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)));
  }
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a[y * W + x]) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  const bw = Math.max(1, maxX - minX), bh = Math.max(1, maxY - minY);
  const Lx = -0.48, Ly = -0.58, Lz = 0.66; // light from top-left
  const Hx = -0.33, Hy = -0.40, Hz = 0.85; // halfway vector for specular
  const S = 1.3, out = Buffer.from(data);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (!a[i]) continue;
    const xl = x > 0 ? i - 1 : i, xr = x < W - 1 ? i + 1 : i, yu = y > 0 ? i - W : i, yd = y < H - 1 ? i + W : i;
    const gx = (h[xr] - h[xl]) * 0.5 * S, gy = (h[yd] - h[yu]) * 0.5 * S;
    const il = 1 / Math.sqrt(gx * gx + gy * gy + 1);
    const nx = -gx * il, ny = -gy * il, nz = il;
    const diff = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
    const spec = Math.pow(Math.max(0, nx * Hx + ny * Hy + nz * Hz), 22);
    const edge = Math.min(1, d[i] / (N * 0.055));
    const u = (x - minX) / bw, v = (y - minY) / bh;
    const tone = 1 + 0.17 * Math.max(-1, Math.min(1, (0.52 - u) * 0.95 + (0.58 - v) * 0.85));
    const f = (0.6 + diff * 0.66) * tone * (0.8 + 0.2 * edge);
    let r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    r = (gray + (r - gray) * 1.42) * f; g = (gray + (g - gray) * 1.42) * f; b = (gray + (b - gray) * 1.42) * f;
    // glossy top-left sheen and a soft bottom bounce, like the emoji set
    const q1 = (u - 0.34) / 0.28, q2 = (v - 0.27) / 0.18;
    const gl = Math.pow(Math.exp(-0.5 * (q1 * q1 + q2 * q2)), 1.3) * 105;
    const q3 = (u - 0.31) / 0.10, q4 = (v - 0.22) / 0.08;
    const gl2 = Math.exp(-0.5 * (q3 * q3 + q4 * q4)) * 80;
    const bounce = Math.pow(Math.max(0, (v - 0.84) / 0.16), 2) * 22;
    const sp = spec * 90 + gl + gl2 + bounce;
    out[i * 4] = Math.max(0, Math.min(255, r + sp));
    out[i * 4 + 1] = Math.max(0, Math.min(255, g + sp * 0.98));
    out[i * 4 + 2] = Math.max(0, Math.min(255, b + sp * 0.94));
  }
  return out;
}

// Colored 3D look: the site's own shape and colours, sculpted with soft lighting,
// then framed in a 64x64 symbol with a drop shadow and a glassy top-lit sheen.
async function makeIcon(buf) {
  const { data, W, H, removed } = await clean(buf);
  const lit = sculpt(data, W, H);
  const face = await sharp(lit, { raw: { width: W, height: H, channels: 4 } })
    .resize(144, 144, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.8 })
    .webp({ quality: 90, alphaQuality: 95, effort: 5 })
    .toBuffer();
  const round = `<g transform="translate(${PAD} ${PAD})"><g filter="url(#esd)"><image width="${IN}" height="${IN}" href="IMG"/></g></g>`;
  return { face, round, removed, W, H };
}

// Hero icons (the ones the user approved as the style): rebuilt as hand-shaped vectors.
const HERO = {
  Fire: '<g transform="translate(0.8 0.2) scale(0.52)"><path fill="url(#efire)" d="M61 111C34 111 16 95 19 71Q20 62 26 54C25 67 34 71 35 60C36 49 30 46 36 33Q37 42 43 40C54 35 58 17 49 4C68 11 82 27 81 45C81 55 89 54 90 40C104 60 91 67 99 76Q103 72 103 67C108 89 91 111 61 111Z"/><path fill="#ff8725" d="M30 77C41 83 45 66 43 57C55 62 70 36 61 21C82 41 64 61 78 66Q84 68 87 57C97 87 79 105 62 109C43 108 32 95 30 77"/><path fill="url(#egold)" d="M60 111C39 109 34 92 40 79Q43 89 49 82C54 75 49 66 60 53C58 67 76 70 72 88Q80 85 81 76C91 96 75 111 60 111"/><path fill="url(#egl)" opacity=".8" d="M54 10C65 20 59 37 49 46C43 52 46 58 51 55C65 48 73 24 54 10M25 62Q18 77 28 85Q32 86 30 80Z"/><path fill="#ff6420" d="M24 47Q19 40 29 31Q30 41 24 47M87 30Q80 27 81 19Q89 24 87 30"/><ellipse cx="60" cy="112" rx="44" ry="7" fill="url(#esh)"/></g>',
  Water: '<g transform="translate(0.8 0.2) scale(0.52)"><ellipse cx="60" cy="112" rx="44" ry="7" fill="url(#esh)"/><path d="M57 8Q60 2 63 8C74 31 100 52 100 73C100 95 83 111 60 111S20 95 20 73C20 51 46 31 57 8Z" fill="url(#ewat)" stroke="#126cd6" stroke-width="1.2"/><ellipse cx="60" cy="74" rx="37" ry="34" fill="url(#eaq)"/><path fill="url(#egl)" d="M59 10C55 29 41 47 38 65C35 81 20 74 29 55C34 44 53 23 59 10"/><ellipse cx="40" cy="51" rx="5.4" ry="11.5" transform="rotate(32 40 51)" fill="#fff" opacity=".93"/><circle cx="33" cy="68" r="3.4" fill="#fff" opacity=".77"/><path d="M68 24Q105 64 93 81Q99 61 68 24" fill="#b9faff" opacity=".7"/><path d="M35 93Q57 113 85 91C77 106 49 111 35 93" fill="#c7ffff" opacity=".8"/></g>',
  Earth: '<g transform="translate(0.8 0.2) scale(0.52)"><ellipse cx="60" cy="109" rx="59" ry="9" fill="url(#esh)"/><path fill="url(#esoil)" d="M7 65L19 42L101 42L114 63L108 91Q106 98 98 100Q61 116 21 101Q12 98 11 89Z"/><path fill="#572514" opacity=".55" d="M9 74L9 59L111 58L111 81Q105 90 98 79Q91 73 86 83Q78 94 70 82Q66 77 59 80Q47 85 42 77Q37 73 32 81Q23 91 19 79Z"/><use href="#epeb" transform="translate(32 92) rotate(19) scale(.8)"/><use href="#epeb" transform="translate(56 88) rotate(-14)"/><use href="#epeb" transform="translate(74 99) scale(.6)"/><use href="#epeb" transform="translate(96 88) scale(.69)"/><path stroke="#75331a" stroke-width="3.5" stroke-linecap="round" d="M42 99h1M70 89h.4M19 86h1M87 94h1M45 85h.2M59 101h1"/><path fill="url(#eleaf)" d="M36 40Q32 24 19 20Q34 18 41 28Q39 17 45 10Q47 23 52 30Q57 18 67 19L56 40M81 37Q80 23 76 20Q85 22 87 30Q93 19 102 22Q94 27 91 42"/><path fill="url(#egrass)" d="M5 65Q4 56 12 51Q14 43 24 40Q30 29 43 32Q57 22 72 30Q84 27 92 36Q105 38 107 48Q118 54 115 68C114 78 106 82 100 75Q93 67 87 77Q78 91 70 78Q67 73 61 75Q48 80 42 72Q36 68 32 76Q24 86 18 75Q5 76 5 65"/><path fill="none" stroke="#ecff98" stroke-width="3.2" opacity=".62" stroke-linecap="round" d="M17 52Q19 45 29 44Q34 35 44 37M50 34Q57 30 64 32"/><path fill="#469b1c" d="M28 62l-6-8 8 4 5-8-1 12M71 52l-7-9 8 5 6-9-2 12M93 61l-4-6 6 3 6-6-3 9"/><path fill="#e2ff75" d="M46 55l-5-8 8 5 4-8-1 10M61 66l-6-6 7 3 4-6-1 8"/></g>'
};

const DEFS = `<defs>
<filter id="esd" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="2" stdDeviation="1.3" flood-color="#1a2442" flood-opacity=".34"/></filter>
<linearGradient id="elit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
<radialGradient id="espec" cx=".3" cy=".2" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="efire" cx="50%" cy="82%" r="78%"><stop stop-color="#fff993"/><stop offset=".36" stop-color="#ffbd11"/><stop offset=".62" stop-color="#ff6515"/><stop offset=".83" stop-color="#f72c0b"/><stop offset="1" stop-color="#b01a06"/></radialGradient>
<radialGradient id="egold" cy="88%" r="75%"><stop stop-color="#fff"/><stop offset=".28" stop-color="#fffca1"/><stop offset=".67" stop-color="#ffdc27"/><stop offset="1" stop-color="#ff9d19"/></radialGradient>
<linearGradient id="egl" x2=".35" y2="1"><stop stop-color="#fff" stop-opacity=".94"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="ewat" cx="34%" cy="31%" r="72%"><stop stop-color="#c4fbff"/><stop offset=".28" stop-color="#60deff"/><stop offset=".6" stop-color="#199fff"/><stop offset=".83" stop-color="#0b63dd"/><stop offset=".95" stop-color="#0a39ac"/><stop offset="1" stop-color="#1588e5"/></radialGradient>
<radialGradient id="eaq" cx="55%" cy="95%" r="61%"><stop stop-color="#b4ffff"/><stop offset=".36" stop-color="#38ebff" stop-opacity=".85"/><stop offset="1" stop-color="#09baff" stop-opacity="0"/></radialGradient>
<radialGradient id="esoil" cx="34%" cy="36%" r="72%"><stop stop-color="#eda05d"/><stop offset=".45" stop-color="#bb6b36"/><stop offset=".8" stop-color="#8a4324"/><stop offset="1" stop-color="#4c2317"/></radialGradient>
<radialGradient id="egrass" cx="37%" cy="27%" r="73%"><stop stop-color="#d6fb5c"/><stop offset=".3" stop-color="#a0e73a"/><stop offset=".61" stop-color="#5cc322"/><stop offset=".87" stop-color="#29921c"/><stop offset="1" stop-color="#11681e"/></radialGradient>
<linearGradient id="eleaf" x2=".6" y2="1"><stop stop-color="#c9f63c"/><stop offset=".6" stop-color="#57bb1b"/><stop offset="1" stop-color="#248621"/></linearGradient>
<radialGradient id="erock" x2=".25" y2="1"><stop stop-color="#ffd08a"/><stop offset=".4" stop-color="#da8c4a"/><stop offset="1" stop-color="#934526"/></radialGradient>
<radialGradient id="esh"><stop stop-color="#30233c" stop-opacity=".34"/><stop offset="1" stop-color="#30233c" stop-opacity="0"/></radialGradient>
<g id="epeb"><path fill="#572513" opacity=".6" d="M-7 2Q-6-4 0-4T7 3Q1 8-7 2"/><path fill="url(#erock)" d="M-7 0Q-4-6 1-5Q7-4 7 1Q1 6-7 0"/></g>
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

  const js = '// Auto-generated by scripts/gen-icons.js — Little Alchemy icons in a rich 3D emoji style\nconst SYM3D=' + JSON.stringify(out) + ';\nconst SYM_DEFS=' + JSON.stringify(DEFS) + ';' + BUILDER.replace('DEFSJS', 'SYM_DEFS') + '\n';
  fs.writeFileSync('icons.js', js);
  report.iconsFileBytes = js.length;
  report.iconsCount = Object.keys(out).length;
  fs.writeFileSync('icon-report.json', JSON.stringify(report, null, 2));
  console.log('WROTE icons.js', js.length, 'bytes,', Object.keys(out).length, 'icons, failed', report.failed.length);
})().catch(e => { console.error(e); try { fs.writeFileSync('icon-report.json', JSON.stringify({ fatal: String(e && e.stack || e) }, null, 2)); } catch (_) { } process.exit(1); });
