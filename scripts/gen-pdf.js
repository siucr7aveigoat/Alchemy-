// Builds a PDF guide of every element with all of its combinations (from items.js).
const fs = require('fs');
const PDFDocument = require('pdfkit');

const HIDDEN = new Set(['Astronaut Ice Cream', 'Doge', 'Keyboard Cat', 'Nessie', 'Ninja Turtle', 'TARDIS', 'The Doctor', 'The One Ring', 'Yeti']);
const STARTERS = new Set(['Air', 'Earth', 'Fire', 'Water']);

function readRecipes() {
  const txt = fs.readFileSync('items.js', 'utf8');
  let rec = '';
  for (const m of txt.matchAll(/REC2\+="([^"]*)"/g)) rec += m[1];
  const map = new Map();
  const used = new Set();
  for (const line of rec.split(';')) {
    if (!line) continue;
    const eq = line.indexOf('=');
    if (eq < 0) continue;
    const out = line.slice(0, eq).trim();
    const ing = line.slice(eq + 1).split('+').map(s => s.trim()).filter(Boolean);
    if (!out || ing.length < 2) continue;
    if (!map.has(out)) map.set(out, []);
    map.get(out).push(ing);
    for (const x of ing) used.add(x);
  }
  const names = [...new Set([...STARTERS, ...map.keys()])].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  return { map, used, names, recipeCount: [...map.values()].reduce((n, a) => n + a.length, 0) };
}

const { map, used, names, recipeCount } = readRecipes();
const OUT = 'Alchemy-Elements-and-Combinations.pdf';
const doc = new PDFDocument({ size: 'A4', margins: { top: 46, bottom: 46, left: 46, right: 46 }, bufferPages: true, info: { Title: 'Alchemy+ — Elements & Combinations', Author: 'Alchemy+' } });
doc.pipe(fs.createWriteStream(OUT));

const W = doc.page.width - 92;
let y = 46;

// Cover heading on page 1
doc.font('Helvetica-Bold').fontSize(26).fillColor('#1d1a4b').text('Alchemy+', { width: W });
doc.moveDown(0.15);
doc.font('Helvetica-Bold').fontSize(17).fillColor('#33406b').text('All Elements & Combinations', { width: W });
doc.moveDown(0.25);
doc.font('Helvetica').fontSize(10.5).fillColor('#62657a').text(`${names.length} elements  ·  ${recipeCount} combinations  ·  hidden gems and final elements marked`, { width: W });
doc.moveDown(1);
doc.moveTo(46, doc.y).lineTo(46 + W, doc.y).lineWidth(1.5).strokeColor('#4a87e4').stroke();
doc.moveDown(0.8);

let letter = '';
for (const name of names) {
  const L = name[0].toUpperCase();
  if (L !== letter) {
    letter = L;
    if (doc.y > doc.page.height - 150) doc.addPage();
    doc.moveDown(0.55);
    doc.font('Helvetica-Bold').fontSize(17).fillColor('#2b57c7').text(L, { width: W });
    doc.moveDown(0.1);
    doc.moveTo(46, doc.y).lineTo(46 + W, doc.y).lineWidth(0.6).strokeColor('#c9d3ea').stroke();
    doc.moveDown(0.35);
  }
  const tags = [];
  if (STARTERS.has(name)) tags.push('starting');
  if (HIDDEN.has(name)) tags.push('hidden gem');
  if (!STARTERS.has(name) && !used.has(name)) tags.push('final');
  const tagTxt = tags.length ? `  (${tags.join(', ')})` : '';
  const combos = map.get(name) || [];
  let title = name + tagTxt;

  doc.font('Helvetica-Bold').fontSize(10.5).fillColor('#1b1c28');
  doc.text(title, 50, doc.y, { width: W - 4, continued: false });
  if (STARTERS.has(name)) {
    doc.font('Helvetica').fontSize(9.2).fillColor('#5f6377').text('Available from the start', 64, doc.y, { width: W - 18 });
  } else {
    const txt = combos.map(p => p.join(' + ')).join('   •   ');
    doc.font('Helvetica').fontSize(9.2).fillColor('#50546a').text(txt, 64, doc.y, { width: W - 18 });
  }
  doc.moveDown(0.28);
}

// Footer page numbers
const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i++) {
  doc.switchToPage(i);
  const oldBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  doc.font('Helvetica').fontSize(8.5).fillColor('#8b8fa3').text(`Alchemy+ — Elements & Combinations  ·  ${i + 1} / ${range.count}`, 46, doc.page.height - 30, { width: W, align: 'center' });
  doc.page.margins.bottom = oldBottom;
}
doc.end();
console.log('Wrote', OUT, names.length, 'elements,', recipeCount, 'combinations');
