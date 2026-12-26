// Generates icons.js: every Little Alchemy icon rebuilt as an inline SVG 3D glass sculpture.
const fs = require('fs');
const sharp = require('sharp');
const ImageTracer = require('imagetracerjs');

const WIKI = 'https://little-alchemy.fandom.com/wiki/Elements_(Little_Alchemy_1)';
const ALIAS = { waterlilly: 'waterlily' };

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
        if (buf.length < 300) throw new Error('too small ' + buf.length);
        return { buf, ct, len: buf.length };
      } catch (e) { last = e; await new Promise(r => setTimeout(r, 500 * (i + 1))); }
    }
  }
  throw last;
}

const RES = 96, SCALE = 64 / RES;
const BASE = { ltres: 1.0, qtres: 1.0, pathomit: 3, rightangleenhance: false, colorsampling: 0, numberofcolors: 6, mincolorratio: 0, colorquantcycles: 2, blurradius: 0, strokewidth: 0, linefilter: false, scale: 1, roundcoords: 1, viewbox: false, desc: false };
const LEAN = { ...BASE, numberofcolors: 4, ltres: 1.5, qtres: 1.5, pathomit: 7 };
const SIL = { ltres: 0.9, qtres: 0.9, pathomit: 2, rightangleenhance: false, colorsampling: 0, numberofcolors: 2, mincolorratio: 0, colorquantcycles: 1, blurradius: 1, strokewidth: 0, linefilter: false, scale: 1, roundcoords: 1, viewbox: false, desc: false };

function pathsFromSvg(svg) {
  const out = [];
  for (const m of svg.matchAll(/<path\b[^>]*>/g)) {
    const tag = m[0];
    const d = (tag.match(/\bd="([^"]*)"/) || [])[1];
    if (!d) continue;
    const fm = tag.match(/fill="rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)"/);
    if (!fm) continue;
    out.push({ r: +fm[1], g: +fm[2], b: +fm[3], d });
  }
  return out;
}

const isSentinel = p => p.r > 185 && p.g < 120 && p.b > 185;

async function makeIcon(buf) {
  const meta = await sharp(buf).metadata();
  const { data, info } = await sharp(buf).resize(RES, RES, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  // some wiki PNGs have an opaque near-white square background: make that border-connected white transparent
  let bgRemoved = 0;
  const isBgPx = i => data[i * 4 + 3] >= 72 && Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= 230;
  let border = 0, bwhite = 0;
  for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { border++; if (isBgPx(y * W + x)) bwhite++; }
  for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { border++; if (isBgPx(y * W + x)) bwhite++; }
  if (bwhite / border > 0.8) {
    const stack = [];
    for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { const i = y * W + x; if (isBgPx(i)) stack.push(i); }
    for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { const i = y * W + x; if (isBgPx(i)) stack.push(i); }
    const seen = new Uint8Array(W * H);
    while (stack.length) {
      const i = stack.pop();
      if (seen[i] || !isBgPx(i)) continue;
      seen[i] = 1;
      data[i * 4 + 3] = 0; bgRemoved++;
      const x = i % W, y = (i - x) / W;
      if (x > 0) stack.push(i - 1);
      if (x < W - 1) stack.push(i + 1);
      if (y > 0) stack.push(i - W);
      if (y < H - 1) stack.push(i + W);
    }
  }
  const flat = new Uint8ClampedArray(W * H * 4), mask = new Uint8ClampedArray(W * H * 4);
  let trans = 0, minL = 255, maxL = 0;
  for (let i = 0; i < W * H; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], a = data[i * 4 + 3];
    if (a < 72) {
      trans++;
      flat[i * 4] = 254; flat[i * 4 + 1] = 0; flat[i * 4 + 2] = 254; flat[i * 4 + 3] = 255;
      mask[i * 4] = 255; mask[i * 4 + 1] = 255; mask[i * 4 + 2] = 255; mask[i * 4 + 3] = 255;
    } else {
      const L = 0.299 * r + 0.587 * g + 0.114 * b;
      if (L < minL) minL = L;
      if (L > maxL) maxL = L;
      flat[i * 4] = r; flat[i * 4 + 1] = g; flat[i * 4 + 2] = b; flat[i * 4 + 3] = 255;
      mask[i * 4] = 0; mask[i * 4 + 1] = 0; mask[i * 4 + 2] = 0; mask[i * 4 + 3] = 255;
    }
  }
  if (minL > maxL) { minL = 0; maxL = 255; }
  const imgd = { width: W, height: H, data: flat };
  const maskd = { width: W, height: H, data: mask };
  const mid = (minL + maxL) / 2, half = Math.max(24, (maxL - minL) / 2);
  const dbg = { W, H, trans, minL: Math.round(minL), maxL: Math.round(maxL), bufLen: buf.length, meta: { fmt: meta.format, w: meta.width, h: meta.height }, tries: [] };
  let best = null;
  for (const [name, opts] of [['base', BASE], ['lean', LEAN]]) {
    let svg;
    try { svg = ImageTracer.imagedataToSVG(imgd, opts); }
    catch (e) { dbg.tries.push({ name, err: String(e && e.message || e) }); continue; }
    const all = pathsFromSvg(svg);
    const found = all.filter(p => !isSentinel(p));
    dbg.tries.push({ name, total: all.length, kept: found.length });
    if (!found.length) continue;
    let sil = [];
    try {
      const msvg = ImageTracer.imagedataToSVG(maskd, SIL);
      sil = pathsFromSvg(msvg).filter(p => p.r < 80 && p.g < 80 && p.b < 80).map(p => p.d);
    } catch (e) { }
    if (!sil.length) sil = found.map(p => p.d);
    let facets = '';
    for (const p of found) {
      const L = 0.299 * p.r + 0.587 * p.g + 0.114 * p.b;
      const t = (L - mid) / half;
      if (t > 0.09) facets += `<path fill="#ffffff" fill-opacity="${Math.min(.42, t * .42).toFixed(2)}" d="${p.d}"/>`;
      else if (t < -0.09) facets += `<path fill="#0d2244" fill-opacity="${Math.min(.38, -t * .38).toFixed(2)}" d="${p.d}"/>`;
    }
    const silD = sil.join(' ');
    const built = `<g transform="scale(${SCALE.toFixed(5)})"><path d="${silD}" fill="url(#igb)"/>${facets}<path d="${silD}" fill="none" stroke="url(#igr)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    if (!best || built.length < best.svg.length) best = { svg: built, lean: name === 'lean' };
    if (best.svg.length <= 9000) break;
  }
  if (!best) throw new Error('no paths ' + JSON.stringify(dbg));
  best.bgRemoved = bgRemoved;
  best.debug = { border, bwhite, trans, opaque: W * H - trans };
  return best;
}

const BUILDER = `
(()=>{const ns='http://www.w3.org/2000/svg';for(const s of [...document.querySelectorAll('symbol')]){if(s.id in SYM3D)s.remove()}
const svg=document.createElementNS(ns,'svg');svg.setAttribute('style','position:absolute;width:0;height:0');svg.setAttribute('aria-hidden','true');
svg.innerHTML='<defs><radialGradient id="igb" gradientUnits="userSpaceOnUse" cx="32" cy="19" r="86"><stop offset="0" stop-color="#ffffff" stop-opacity=".97"/><stop offset=".28" stop-color="#eaf5ff" stop-opacity=".93"/><stop offset=".56" stop-color="#c6ddf5" stop-opacity=".89"/><stop offset=".78" stop-color="#92b1d9" stop-opacity=".88"/><stop offset=".92" stop-color="#6d90c1" stop-opacity=".9"/><stop offset="1" stop-color="#52759f" stop-opacity=".93"/></radialGradient><linearGradient id="igr" gradientUnits="userSpaceOnUse" x1="6" y1="4" x2="86" y2="88"><stop offset="0" stop-color="#ffffff" stop-opacity=".58"/><stop offset=".22" stop-color="#ffffff" stop-opacity=".16"/><stop offset=".46" stop-color="#ffffff" stop-opacity="0"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/><stop offset=".8" stop-color="#ffffff" stop-opacity=".24"/><stop offset="1" stop-color="#ffffff" stop-opacity=".46"/></linearGradient></defs>';
for(const k in SYM3D){const sy=document.createElementNS(ns,'symbol');sy.setAttribute('id',k);sy.setAttribute('viewBox','0 0 64 64');sy.innerHTML=SYM3D[k];svg.append(sy)}
document.body.append(svg)})();`;

(async () => {
  const report = { generatedAt: new Date().toISOString(), gameCount: 0, wikiCount: 0, unmatchedGame: [], wikiOnly: [], failed: [], totalBytes: 0, biggest: [], leanUsed: 0 };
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
    let hit = imgs[nn] || imgs[ALIAS[nn] || ''] || imgs[nn.replace(/lilly/g, 'lily')];
    if (hit) map[k] = { url: hit.url, src: hit.name, name: n };
    else report.unmatchedGame.push({ name: n, norm: nn });
  }
  const gameNorms = new Set(names.map(norm));
  const aliasNorms = new Set(Object.values(ALIAS));
  for (const k of Object.keys(imgs)) {
    if (!gameNorms.has(k) && !aliasNorms.has(k)) report.wikiOnly.push({ name: imgs[k].name, norm: k, url: imgs[k].url });
  }

  let idx = 0;
  const entries = Object.entries(map).concat(report.wikiOnly.map(w => [w.name.replace(/ /g, ''), { url: w.url, src: w.name, name: w.name, wikiOnly: true }]));
  const out = {};
  const CONC = 6;
  let cursor = 0;
  async function worker() {
    while (cursor < entries.length) {
      const [k, info] = entries[cursor++];
      try {
        const g = await grab(info.url);
        const r = await makeIcon(g.buf);
        if (r.lean) report.leanUsed++;
        if (r.bgRemoved) { report.bgRemovedKeys = report.bgRemovedKeys || []; report.bgRemovedKeys.push(k); }
        if (k === 'Cake' || k === 'Air' || k === 'Water') { report['debug' + k] = r.debug; }
        const svg = r.svg.replace(/CLIPID/g, 'c' + (++idx));
        out[k] = svg;
        report.totalBytes += svg.length;
        if (report.biggest.length < 8 || svg.length > report.biggest[report.biggest.length - 1].len) {
          report.biggest.push({ key: k, len: svg.length });
          report.biggest.sort((a, b) => b.len - a.len);
          report.biggest = report.biggest.slice(0, 8);
        }
      } catch (e) {
        report.failed.push({ key: k, name: info.name, url: info.url, err: String(e && e.message || e) });
      }
      if (cursor % 50 === 0) console.log('done', cursor, '/', entries.length, 'bytes', report.totalBytes);
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));

  const js = '// Auto-generated by scripts/gen-icons.js — Little Alchemy icons rebuilt as 3D glass\nconst SYM3D=' + JSON.stringify(out) + ';' + BUILDER + '\n';
  fs.writeFileSync('icons.js', js);
  report.iconsFileBytes = js.length;
  report.iconsCount = Object.keys(out).length;
  report.iconKeysSample = Object.keys(out).slice(0, 5);
  fs.writeFileSync('icon-report.json', JSON.stringify(report, null, 2));
  console.log('WROTE icons.js', js.length, 'bytes,', Object.keys(out).length, 'icons, failed', report.failed.length);
})().catch(e => { console.error(e); try { fs.writeFileSync('icon-report.json', JSON.stringify({ fatal: String(e && e.stack || e) }, null, 2)); } catch (_) { } process.exit(1); });
