// Generates icons.js: every Little Alchemy icon redrawn as an inline SVG in the game's glassy 3D style.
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
      if (!/\.(png|jpe?g|webp|gif)$/i.test(b)) continue;
      alt = b.replace(/\.(png|jpe?g|webp|gif)$/i, '').replace(/_/g, ' ');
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

const BASE = { ltres: 1, qtres: 1, pathomit: 6, rightangleenhance: false, colorsampling: 2, numberofcolors: 10, mincolorratio: 0, colorquantcycles: 2, blurradius: 0, strokewidth: 0, linefilter: false, scale: 1, roundcoords: 1, viewbox: true, desc: false };
const LEAN = { ...BASE, numberofcolors: 7, ltres: 1.6, qtres: 1.6, pathomit: 14, roundcoords: 0 };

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

async function traceRaw(rgba, W, H) {
  const flat = new Uint8ClampedArray(W * H * 4), mask = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const a = rgba[i * 4 + 3];
    if (a < 110) {
      flat[i * 4] = 254; flat[i * 4 + 1] = 0; flat[i * 4 + 2] = 254; flat[i * 4 + 3] = 255;
      mask[i * 4] = 255; mask[i * 4 + 1] = 255; mask[i * 4 + 2] = 255; mask[i * 4 + 3] = 255;
    } else {
      flat[i * 4] = rgba[i * 4]; flat[i * 4 + 1] = rgba[i * 4 + 1]; flat[i * 4 + 2] = rgba[i * 4 + 2]; flat[i * 4 + 3] = 255;
      mask[i * 4] = 0; mask[i * 4 + 1] = 0; mask[i * 4 + 2] = 0; mask[i * 4 + 3] = 255;
    }
  }
  return { flat, mask };
}

async function makeIcon(buf) {
  const meta = await sharp(buf).metadata();
  const { data, info } = await sharp(buf).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  let trans = 0; const samples = [];
  for (let i = 0; i < W * H; i++) {
    if (data[i * 4 + 3] < 110) trans++;
    else if (samples.length < 6) samples.push([data[i * 4], data[i * 4 + 1], data[i * 4 + 2], data[i * 4 + 3]]);
  }
  const { flat, mask } = await traceRaw(data, W, H);
  const imgd = { width: W, height: H, data: flat };
  const maskd = { width: W, height: H, data: mask };
  const dbg = { W, H, trans, samples, bufLen: buf.length, meta: { fmt: meta.format, w: meta.width, h: meta.height, ch: meta.channels, hasAlpha: meta.hasAlpha }, tries: [] };
  let best = null;
  for (const [name, opts] of [['base', BASE], ['lean', LEAN]]) {
    let svg;
    try { svg = ImageTracer.imagedataToSVG(imgd, opts); }
    catch (e) { dbg.tries.push({ name, err: String(e && e.message || e) }); continue; }
    const all = pathsFromSvg(svg);
    const found = all.filter(p => !(p.r > 220 && p.g < 70 && p.b > 220));
    dbg.tries.push({ name, total: all.length, kept: found.length, fills: [...new Set(all.map(p => p.r + ',' + p.g + ',' + p.b))].slice(0, 8), head: all.length ? undefined : svg.slice(0, 200) });
    if (!found.length) continue;
    const msvg = ImageTracer.imagedataToSVG(maskd, { ...BASE, numberofcolors: 2, colorquantcycles: 1, ltres: 1, qtres: 1, pathomit: 2, colorsampling: 0, rightangleenhance: false });
    const sil = pathsFromSvg(msvg).filter(p => p.r < 70 && p.g < 70 && p.b < 70).map(p => p.d);
    const body = found.map(p => `<path fill="rgb(${p.r},${p.g},${p.b})" d="${p.d}"/>`).join('');
    let clip = sil.map(d => `<path d="${d}"/>`).join('');
    if (!clip) clip = found.map(p => `<path d="${p.d}"/>`).join('');
    const built = `<defs><clipPath id="CLIPID">${clip}</clipPath></defs><g clip-path="url(#CLIPID)">${body}<rect x="0" y="0" width="64" height="64" fill="url(#ig)"/><rect x="0" y="0" width="64" height="64" fill="url(#id)"/></g>`;
    if (!best || built.length < best.svg.length) best = { svg: built, lean: name === 'lean' };
    if (best.svg.length <= 14000) break;
  }
  if (!best) throw new Error('no paths ' + JSON.stringify(dbg));
  return best;
}

const BUILDER = `
(()=>{const ns='http://www.w3.org/2000/svg';for(const s of [...document.querySelectorAll('symbol')]){if(s.id in SYM3D)s.remove()}
const svg=document.createElementNS(ns,'svg');svg.setAttribute('style','position:absolute;width:0;height:0');svg.setAttribute('aria-hidden','true');
svg.innerHTML='<defs><radialGradient id="ig" cx=".27" cy=".2" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset=".3" stop-color="#fff" stop-opacity=".34"/><stop offset=".66" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="id" cx=".82" cy=".94" r=".95"><stop offset="0" stop-color="#071026" stop-opacity=".36"/><stop offset=".5" stop-color="#071026" stop-opacity=".13"/><stop offset="1" stop-color="#071026" stop-opacity="0"/></radialGradient></defs>';
for(const k in SYM3D){const sy=document.createElementNS(ns,'symbol');sy.setAttribute('id',k);sy.setAttribute('viewBox','0 0 64 64');sy.innerHTML=SYM3D[k];svg.append(sy)}
document.body.append(svg)})();`;

(async () => {
  const report = { generatedAt: new Date().toISOString(), gameCount: 0, wikiCount: 0, unmatchedGame: [], wikiOnly: [], failed: [], totalBytes: 0, biggest: [], leanUsed: 0 };
  const names = gameNames();
  report.gameCount = names.length;
  const html = await fetchWiki();
  const imgs = parseImages(html);
  report.wikiCount = Object.keys(imgs).length;
  const keys = Object.keys(imgs);
  console.log('game', names.length, 'wiki images', keys.length);

  const map = {};           // key -> url
  const seenKeys = new Set();
  for (const n of names) {
    const k = n.replace(/ /g, '');
    if (seenKeys.has(k)) continue;
    seenKeys.add(k);
    let nn = norm(n);
    let hit = imgs[nn] || imgs[ALIAS[nn] || ''];
    if (!hit) {
      // try a looser match: singular/plural or lilly/lily
      const alt = nn.replace(/lilly/g, 'lily');
      hit = imgs[alt];
    }
    if (hit) map[k] = { url: hit.url, src: hit.name, name: n };
    else report.unmatchedGame.push({ name: n, norm: nn });
  }
  const gameNorms = new Set(names.map(norm));
  const aliasNorms = new Set(Object.values(ALIAS));
  for (const k of keys) {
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

  const js = '// Auto-generated by scripts/gen-icons.js — Little Alchemy icons redrawn in the glassy 3D style\nconst SYM3D=' + JSON.stringify(out) + ';' + BUILDER + '\n';
  fs.writeFileSync('icons.js', js);
  report.iconsFileBytes = js.length;
  report.iconsCount = Object.keys(out).length;
  report.iconKeysSample = Object.keys(out).slice(0, 5);
  fs.writeFileSync('icon-report.json', JSON.stringify(report, null, 2));
  console.log('WROTE icons.js', js.length, 'bytes,', Object.keys(out).length, 'icons, failed', report.failed.length, 'unmatched', report.unmatchedGame.length, 'wikiOnly', report.wikiOnly.length);
})().catch(e => { console.error(e); try { fs.writeFileSync('icon-report.json', JSON.stringify({ fatal: String(e && e.stack || e) }, null, 2)); } catch (_) { } process.exit(1); });
