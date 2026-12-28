// One-off: applies the v2 changes (mythic sound, pop sound, new haptics,
// intro smash, 3x diamond spin, Create button once) from
// AlchemyPlus-preview-new-game-v2.html to index.html.
const fs = require('fs');

const P = fs.readFileSync('AlchemyPlus-preview-new-game-v2.html', 'utf8');
let I = fs.readFileSync('index.html', 'utf8');

function once(s, o, n) {
  const p = s.split(o);
  if (p.length !== 2) throw new Error('expected exactly one match, got ' + (p.length - 1) + ': ' + o.slice(0, 70));
  return p[0] + n + p[1];
}

// 1. mythic sound, pop sound and impact() before sfx()
let a = P.indexOf('const MYTHIC_MP3=');
let b = P.indexOf('function sfx(n){', a);
if (a < 0 || b < 0) throw new Error('sound block not found in preview');
if (!I.includes('const MYTHIC_MP3=')) I = once(I, 'function sfx(n){', P.slice(a, b) + 'function sfx(n){');

// 2. intro smash: LOGO_BG / LOGO_PARTS / smashLogo() before startIntro()
a = P.indexOf('const LOGO_BG=');
b = P.indexOf('function startIntro(){', a);
if (a < 0 || b < 0) throw new Error('logo block not found in preview');
if (!I.includes('const LOGO_BG=')) I = once(I, 'function startIntro(){', P.slice(a, b) + 'function startIntro(){');

// 3. call smashLogo() right after the logo scale animation
if (!I.includes('smashLogo();')) {
  const li = I.indexOf("$('logo').animate(");
  if (li < 0) throw new Error('logo animate line not found');
  const nl = I.indexOf('\n', li);
  I = I.slice(0, nl + 1) + ' smashLogo();\n' + I.slice(nl + 1);
}

// 4. title and Create button wait for the smash
if (!I.includes('delay:1340+i*140')) I = once(I, 'delay:820+i*140', 'delay:1340+i*140');

// 5. Create button works only once
if (!I.includes('if(created)return')) I = once(I,
  "$('play').querySelector('input').onchange=()=>{sfx('panel');",
  "let created=false;\n$('play').querySelector('input').onchange=()=>{if(created)return;created=true;$('play').style.pointerEvents='none';sfx('panel');");

// 6. tick when dragging onto a partner that makes something new
if (!I.includes('drag.buzz=!o?0:')) I = once(I,
  'drag.buzz=o&&!can([drag.dataset.n,o.dataset.n].sort().join())?3:0',
  'const k=o&&[drag.dataset.n,o.dataset.n].sort().join();drag.buzz=!o?0:!can(k)?3:hapOn&&R[k].some(n=>!found.includes(n))?1:0');

// 7. pop + ring on every successful mix
if (!I.includes('impact(cx,cy);')) I = once(I, 'const news=o.filter(n=>!found.includes(n));', 'impact(cx,cy);const news=o.filter(n=>!found.includes(n));');

// 8. mythic gem spins three times
{
  const mP = P.match(/let t0;function step\(now\)\{if\(!box\.isConnected\)[^\n]*/);
  const mI = I.match(/let t0;function step\(now\)\{if\(!box\.isConnected\)[^\n]*/);
  if (!mP || !mI) throw new Error('spinGem step not found');
  if (mI[0] !== mP[0]) I = once(I, mI[0], mP[0]);
}

// 9. mythic achievement gets its own sound
if (!I.includes("a.id==='mythic'?mythicSound():sfx('achv')")) I = once(I,
  ";sfx('achv');if(a.id==='mythic')spinGem();",
  ";a.id==='mythic'?mythicSound():sfx('achv');if(a.id==='mythic')spinGem();");

fs.writeFileSync('index.html', I);
console.log('updated index.html ->', I.length, 'chars');
