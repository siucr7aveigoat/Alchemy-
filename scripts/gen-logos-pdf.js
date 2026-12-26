// Builds a visual review sheet PDF of every element icon (icons + names).
const fs = require('fs');
const PDFDocument = require('pdfkit');
const sharp = require('sharp');

const STARTERS = new Set(['Air', 'Earth', 'Fire', 'Water']);

function readNames() {
  const txt = fs.readFileSync('items.js', 'utf8');
  let rec = '';
  for (const m of txt.matchAll(/REC2\+="([^"]*)"/g)) rec += m[1];
  const outs = [];
  for (const line of rec.split(';')) {
    if (!line) continue;
    const eq = line.indexOf('=');
    if (eq < 0) continue;
    const out = line.slice(0, eq).trim();
    if (out) outs.push(out);
  }
  return [...new Set([...STARTERS, ...outs])].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
}

const names = readNames();
const source = fs.readFileSync('icons.js', 'utf8');
const icons = JSON.parse(source.match(/const SYM3D=(.*);\n/)[1]);
const defs = JSON.parse(source.match(/const SYM_DEFS=(.*);\n/)[1]);

async function illustrate(name) {
  const body = icons[name.replace(/ /g, '')];
  if (!body) return null;
  const raster = body.match(/base64,([^"]+)/);
  const input = raster ? Buffer.from(raster[1], 'base64') : Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="128" height="128" viewBox="0 0 64 64">${defs}${body.replaceAll('href=', 'xlink:href=')}</svg>`);
  return sharp(input).resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
}

const OUT = 'Alchemy-Element-Logos.pdf';
const M = 36;
const doc = new PDFDocument({ size: 'A4', margins: { top: 40, bottom: 40, left: M, right: M }, bufferPages: true, info: { Title: 'Alchemy+ — Element Icons', Author: 'Alchemy+' } });
doc.pipe(fs.createWriteStream(OUT));

const W = doc.page.width - M * 2;
const COLS = 6, GAP = 6;
const cellW = (W - GAP * (COLS - 1)) / COLS;
const cellH = 98, iconSize = 54;

(async () => {
  let count = 0, missing = [];
  let y = M, x = M, col = 0;

  doc.font('Helvetica-Bold').fontSize(24).fillColor('#1d1a4b').text('Alchemy+', M, M, { width: W });
  doc.font('Helvetica-Bold').fontSize(16).fillColor('#33406b').text('All Element Icons', M, doc.y + 2, { width: W });
  doc.font('Helvetica').fontSize(10).fillColor('#62657a').text(`${names.length} elements  ·  review sheet`, M, doc.y + 4, { width: W });
  y = doc.y + 14;
  doc.moveTo(M, y).lineTo(M + W, y).lineWidth(1.2).strokeColor('#4a87e4').stroke();
  y += 14;

  for (const name of names) {
    if (y + cellH > doc.page.height - M - 18) {
      doc.addPage();
      y = M;
      col = 0;
    }
    x = M + col * (cellW + GAP);
    doc.roundedRect(x, y, cellW, cellH - 6, 10).fill('#f5f7fb');
    const img = await illustrate(name);
    if (img) doc.image(img, x + (cellW - iconSize) / 2, y + 7, { width: iconSize, height: iconSize });
    else missing.push(name);
    doc.font('Helvetica-Bold').fontSize(8.2).fillColor('#1c1c1e');
    doc.text(name, x + 4, y + 7 + iconSize + 5, { width: cellW - 8, align: 'center', height: cellH - iconSize - 18, ellipsis: true });
    count++;
    col++;
    if (col >= COLS) { col = 0; y += cellH; }
  }

  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const oldBottom = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc.font('Helvetica').fontSize(8.5).fillColor('#8b8fa3').text(`Alchemy+ — Element Icons  ·  ${i + 1} / ${range.count}`, M, doc.page.height - 28, { width: W, align: 'center' });
    doc.page.margins.bottom = oldBottom;
  }
  doc.end();
  console.log('Wrote', OUT, count, 'icons,', range.count, 'pages, missing:', missing.length ? missing.join(', ') : 'none');
})().catch(error => { console.error(error); process.exit(1); });
