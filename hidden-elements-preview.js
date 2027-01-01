/* Preview-only sequence for the nine hidden-element discoveries. */
(() => {
  const scenes = [
    { name: 'Astronaut Ice Cream', copy: 'A tiny treat made for a weightless voyage.', color: '#f4b7dc', glow: 'rgba(244,183,220,.3)' },
    { name: 'Doge', copy: 'A familiar golden face, spotted online.', color: '#f2bf4e', glow: 'rgba(242,191,78,.3)' },
    { name: 'Keyboard Cat', copy: 'An orange virtuoso takes the keys.', color: '#ff9b53', glow: 'rgba(255,155,83,.3)' },
    { name: 'Nessie', copy: 'A deep-water silhouette breaks the surface.', color: '#50aa91', glow: 'rgba(80,170,145,.3)' },
    { name: 'Ninja Turtle', copy: 'A masked guardian settles into a fighting stance.', color: '#78c85b', glow: 'rgba(120,200,91,.3)' },
    { name: 'TARDIS', copy: 'A blue box, larger on the inside.', color: '#5ca9f2', glow: 'rgba(92,169,242,.3)' },
    { name: 'The Doctor', copy: 'The traveler who always finds a way through time.', color: '#8ac8ff', glow: 'rgba(138,200,255,.3)' },
    { name: 'The One Ring', copy: 'A gold band carries a dangerous promise.', color: '#e1b749', glow: 'rgba(225,183,73,.3)' },
    { name: 'Yeti', copy: 'Fresh tracks lead to a very large snow creature.', color: '#bcecff', glow: 'rgba(188,236,255,.3)' }
  ];
  const previewText = {
    en: {
      topLead: 'You found a', topHighlight: 'hidden element!', identified: 'Hidden element · identified',
      continue: 'Continue', done: 'Done', remaining: n => `${n} more ${n === 1 ? 'discovery' : 'discoveries'} ahead.`,
      complete: 'All 9 hidden elements found.', count: n => `${n} of 9 hidden elements found`,
      copies: {
        'Astronaut Ice Cream': 'A tiny treat made for a weightless voyage.',
        Doge: 'A familiar golden face, spotted online.',
        'Keyboard Cat': 'An orange virtuoso takes the keys.',
        Nessie: 'A deep-water silhouette breaks the surface.',
        'Ninja Turtle': 'A masked guardian settles into a fighting stance.',
        TARDIS: 'A blue box, larger on the inside.',
        'The Doctor': 'The traveler who always finds a way through time.',
        'The One Ring': 'A gold band carries a dangerous promise.',
        Yeti: 'Fresh tracks lead to a very large snow creature.'
      }
    },
    es: {
      topLead: '¡Encontraste un', topHighlight: 'elemento oculto!', identified: 'Elemento oculto · identificado',
      continue: 'Continuar', done: 'Terminar',
      remaining: n => n === 1 ? 'Queda 1 descubrimiento.' : `Quedan ${n} descubrimientos.`,
      complete: '¡Encontraste los 9 elementos ocultos!', count: n => `${n} de 9 elementos ocultos encontrados`,
      copies: {
        'Astronaut Ice Cream': 'Un dulce espacial para viajar sin gravedad.',
        Doge: 'Un rostro dorado muy conocido en internet.',
        'Keyboard Cat': 'Un virtuoso naranja toca el teclado.',
        Nessie: 'Una silueta antigua emerge de las profundidades.',
        'Ninja Turtle': 'Una tortuga enmascarada adopta una postura de combate.',
        TARDIS: 'Una cabina azul, más grande por dentro.',
        'The Doctor': 'Un viajero del tiempo que siempre encuentra una salida.',
        'The One Ring': 'Un anillo dorado guarda una promesa peligrosa.',
        Yeti: 'Las huellas conducen a una enorme criatura de las nieves.'
      }
    },
    ru: {
      topLead: 'Открыт', topHighlight: 'скрытый элемент!', identified: 'Скрытый элемент · найден',
      continue: 'Далее', done: 'Готово',
      remaining: n => {
        const last = n % 10, lastTwo = n % 100;
        const noun = last === 1 && lastTwo !== 11 ? 'открытие' : last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'открытия' : 'открытий';
        return `Осталось ${n} ${noun}.`;
      },
      complete: 'Найдены все 9 скрытых элементов.', count: n => `Найдено ${n} из 9 скрытых элементов`,
      copies: {
        'Astronaut Ice Cream': 'Космическое лакомство для путешествий в невесомости.',
        Doge: 'Знакомая золотистая мордочка из интернета.',
        'Keyboard Cat': 'Рыжий виртуоз играет на клавиатуре.',
        Nessie: 'Древний силуэт появляется из глубины.',
        'Ninja Turtle': 'Черепашка-ниндзя принимает боевую стойку.',
        TARDIS: 'Синяя будка, внутри больше, чем снаружи.',
        'The Doctor': 'Путешественник во времени всегда находит выход.',
        'The One Ring': 'Золотое кольцо хранит опасное обещание.',
        Yeti: 'Следы ведут к огромному снежному существу.'
      }
    },
    hy: {
      topLead: 'Դու գտար', topHighlight: 'թաքնված տարր։', identified: 'Թաքնված տարր · հայտնաբերված',
      continue: 'Շարունակել', done: 'Ավարտել',
      remaining: n => `Մնացել է ${n} հայտնագործություն։`,
      complete: 'Գտնված են բոլոր 9 գաղտնի տարրերը։', count: n => `Գտնվել է ${n} գաղտնի տարր՝ 9-ից`,
      copies: {
        'Astronaut Ice Cream': 'Տիեզերական քաղցրավենիք՝ անկշռության մեջ ճամփորդելու համար։',
        Doge: 'Համացանցում հայտնի ոսկեգույն դեմք։',
        'Keyboard Cat': 'Նարնջագույն վիրտուոզը նվագում է ստեղնաշարով։',
        Nessie: 'Հինավուրց ուրվագիծ է երևում խորքից։',
        'Ninja Turtle': 'Դիմակավորված կրիան մարտական դիրք է ընդունում։',
        TARDIS: 'Կապույտ խցիկ՝ ներսից ավելի մեծ։',
        'The Doctor': 'Ժամանակի ճանապարհորդը միշտ ելք է գտնում։',
        'The One Ring': 'Ոսկե մատանին վտանգավոր խոստում է կրում։',
        Yeti: 'Հետքերը տանում են դեպի հսկայական ձնային արարածը։'
      }
    },
    pt: {
      topLead: 'Você encontrou um', topHighlight: 'elemento oculto!', identified: 'Elemento oculto · identificado',
      continue: 'Continuar', done: 'Concluir',
      remaining: n => n === 1 ? 'Falta 1 descoberta.' : `Faltam ${n} descobertas.`,
      complete: 'Todos os 9 elementos ocultos foram encontrados.', count: n => `${n} de 9 elementos ocultos encontrados`,
      copies: {
        'Astronaut Ice Cream': 'Um doce espacial feito para viajar sem gravidade.',
        Doge: 'Um rosto dourado bem conhecido na internet.',
        'Keyboard Cat': 'Um virtuoso alaranjado toca o teclado.',
        Nessie: 'Uma silhueta antiga surge das profundezas.',
        'Ninja Turtle': 'Uma tartaruga mascarada assume posição de combate.',
        TARDIS: 'Uma cabine azul, maior por dentro.',
        'The Doctor': 'Um viajante do tempo que sempre encontra uma saída.',
        'The One Ring': 'Um anel dourado guarda uma promessa perigosa.',
        Yeti: 'Pegadas levam a uma criatura enorme das neves.'
      }
    }
  };
  const activeLanguage = () => typeof lang === 'string' && previewText[lang] ? lang : 'en';
  const elementName = name => typeof tn === 'function' ? tn(name) : name;
  const imageScenes = scenes.map(scene => scene.name);

  function loadRevealSound(context) {
    if (revealSoundBuffer) return Promise.resolve(revealSoundBuffer);
    if (revealSoundLoading) return revealSoundLoading;
    revealSoundLoading = fetch(revealSoundUrl)
      .then(response => {
        if (!response.ok) throw new Error('Hidden reveal audio failed to load');
        return response.arrayBuffer();
      })
      .then(data => context.decodeAudioData(data))
      .then(buffer => { revealSoundBuffer = buffer; return buffer; })
      .catch(() => null);
    return revealSoundLoading;
  }

  function preloadRevealSound() {
    const context = typeof AC === 'function' ? AC() : null;
    return context ? loadRevealSound(context) : Promise.resolve(null);
  }

  function stopRevealSound() {
    revealSoundGeneration++;
    revealSoundUntil = 0;
    if (!revealSoundSource) return;
    try { revealSoundSource.stop(); } catch (error) {}
    revealSoundSource = null;
  }

  function startRevealSound(context, buffer, generation) {
    if (!buffer || generation !== revealSoundGeneration || (typeof muted === 'boolean' && muted)) return;
    try {
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffer;
      gain.gain.value = .407;
      source.connect(gain).connect(typeof out !== 'undefined' && out ? out : context.destination);
      source.onended = () => { if (revealSoundSource === source) revealSoundSource = null; };
      revealSoundSource = source;
      source.start(0, revealSoundLeadIn);
      revealSoundUntil = performance.now() + Math.max(0, buffer.duration - revealSoundLeadIn) * 1000;
    } catch (error) {}
  }

  function playRevealSound() {
    if (typeof muted === 'boolean' && muted) { stopRevealSound(); return; }
    const context = typeof AC === 'function' ? AC() : null;
    if (!context) return;
    const generation = ++revealSoundGeneration;
    if (revealSoundSource) {
      try { revealSoundSource.stop(); } catch (error) {}
      revealSoundSource = null;
    }
    revealSoundUntil = 0;
    if (revealSoundBuffer) { startRevealSound(context, revealSoundBuffer, generation); return; }
    loadRevealSound(context).then(buffer => startRevealSound(context, buffer, generation));
  }
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const revealSoundLeadIn = 1.08; // Skip the recording's silent lead-in.
  const revealSoundUrl = new URL('audio/ScreenRecording_12-30-2026%2016-38-34_1.m4a', document.baseURI);
  let revealSoundBuffer = null, revealSoundLoading = null, revealSoundSource = null, revealSoundGeneration = 0, revealSoundUntil = 0;
  let readyWaiting = false;
  let activeSymbol = null;
  let rareFind, bubble, bubbleHome, button, count, segments, currentCount = 0;
  let activeIndex = -1, activeCount = 0, liveDiscovery = false, sceneBusy = false, exitAnimation = null;
  let discoveryQueue = [], discoveryStarting = false, discoveryGeneration = 0;

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const elementId = name => name.replace(/ /g, '');
  const frameFor = rect => ({
    left: rect.left + 'px', top: rect.top + 'px',
    width: rect.width + 'px', height: rect.height + 'px'
  });
  const centerFrame = () => {
    const size = Math.min(innerWidth * .62, 250);
    return { left: (innerWidth - size) / 2, top: innerHeight * .43 - size / 2, width: size, height: size };
  };

  function addPreviewStyles() {
    const style = document.createElement('style');
    style.id = 'hiddenElementPreviewStyles';
    style.textContent = `
      #rareFind{--mint:#71dfc8;--element-color:#8ce7d4;--element-glow:rgba(113,223,200,.24);position:fixed;inset:0;z-index:3200000;display:grid;place-items:center;box-sizing:border-box;padding:calc(env(safe-area-inset-top) + 18px) 18px calc(env(safe-area-inset-bottom) + 18px);overflow-y:auto;color:#eff7ed;background:rgba(5,17,26,.78);-webkit-backdrop-filter:blur(9px) saturate(125%);backdrop-filter:blur(9px) saturate(125%);font-family:-apple-system,system-ui,sans-serif;touch-action:pan-y;transition:background-color .42s ease}
      #rareFind.rf-prelude{background:rgba(5,17,26,.5)}
      #rareFind .rf-content{position:relative;z-index:1;box-sizing:border-box;width:min(100%,370px);max-height:calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 36px);overflow-y:auto;display:flex;align-items:center;flex-direction:column;padding:22px 20px 20px;border:1px solid rgba(189,232,214,.27);border-radius:26px;background:radial-gradient(ellipse at 50% 12%,rgba(55,136,130,.3),transparent 46%),linear-gradient(155deg,#102d39,#0b222c 80%);box-shadow:0 18px 56px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.1);text-align:center;touch-action:pan-y;animation:rf-arrive .62s cubic-bezier(.2,.85,.25,1) both}
      #rareFind.rf-prelude .rf-content{border-color:transparent;background:transparent;box-shadow:none;animation:none}
      #rareFind.rf-prelude .rf-content>*{visibility:hidden}
      #rareFind .rf-aura{position:absolute;left:50%;top:50%;z-index:0;width:min(110vw,430px);height:min(92dvh,780px);translate:-50% -50%;border-radius:46px;background:radial-gradient(ellipse,rgba(42,122,121,.34) 0%,rgba(25,74,84,.2) 56%,transparent 100%);filter:blur(34px);pointer-events:none}
      #rareFind.rf-prelude .rf-aura{opacity:0}
      #rareFind .rf-top{width:100%;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;column-gap:.25em;row-gap:0;margin-bottom:8px;padding-bottom:11px;border-bottom:1px solid rgba(192,224,212,.17);color:#eef7e7;font:800 23px/1.18 ui-rounded,-apple-system,system-ui,sans-serif;letter-spacing:-.025em;text-align:center}
      #rareFind .rf-top strong{color:var(--mint)}
      #rareFind .rf-scan{position:relative;width:min(54vw,198px);aspect-ratio:1;display:grid;place-items:center;margin:4px auto 13px}
      #rareFind .rf-ring{position:absolute;border:1px solid rgba(113,223,200,.25);border-radius:50%;inset:0;pointer-events:none}
      #rareFind .rf-ring:nth-child(2){inset:13%;border-style:dashed;opacity:.72;animation:rf-rotate 32s linear infinite}
      #rareFind .rf-ring:nth-child(3){inset:26%;border-color:rgba(113,223,200,.18)}
      #rareFind .rf-sweep{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 8deg,transparent 0 70%,rgba(113,223,200,.4) 81%,transparent 88% 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1px));mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1px));animation:rf-rotate 7s linear infinite;pointer-events:none}
      #rareFind .rf-orbit{--orbit-radius:90px;--orbit-speed:24s;--orbit-direction:normal;--phase:0s;--pulse-speed:5s;--pulse-phase:0s;--pulse-min:.84;--pulse-max:1.35;position:absolute;left:50%;top:50%;width:0;height:0;z-index:4;pointer-events:none;animation-name:rf-orbit;animation-duration:var(--orbit-speed);animation-timing-function:linear;animation-iteration-count:infinite;animation-direction:var(--orbit-direction);animation-delay:var(--phase)}
      #rareFind .rf-orbit i{position:absolute;left:var(--orbit-radius);top:0;display:block;translate:-50% -50%;rotate:0deg;scale:var(--pulse-min);color:var(--element-color);font:800 19px/1 ui-rounded,-apple-system,system-ui,sans-serif;text-shadow:0 0 10px var(--element-glow),0 0 22px var(--element-glow);animation-name:rf-counter,rf-question-pulse;animation-duration:var(--orbit-speed),var(--pulse-speed);animation-timing-function:linear,ease-in-out;animation-iteration-count:infinite,infinite;animation-direction:var(--orbit-direction),alternate;animation-delay:var(--phase),var(--pulse-phase)}
      #rareFind .rf-q1{--orbit-radius:94px;--orbit-speed:28s;--orbit-direction:normal;--phase:0s;--pulse-speed:4.3s;--pulse-phase:-1.4s;--pulse-max:1.32}
      #rareFind .rf-q2{--orbit-radius:72px;--orbit-speed:31s;--orbit-direction:reverse;--phase:-27.13s;--pulse-speed:5.8s;--pulse-phase:-3s;--pulse-max:1.24}
      #rareFind .rf-q3{--orbit-radius:94px;--orbit-speed:28s;--orbit-direction:normal;--phase:-7s;--pulse-speed:3.7s;--pulse-phase:-.8s;--pulse-max:1.38}
      #rareFind .rf-q4{--orbit-radius:72px;--orbit-speed:31s;--orbit-direction:reverse;--phase:-16.54s;--pulse-speed:6.2s;--pulse-phase:-4s;--pulse-max:1.2}
      #rareFind .rf-q5{--orbit-radius:94px;--orbit-speed:28s;--orbit-direction:normal;--phase:-14s;--pulse-speed:4.9s;--pulse-phase:-2s;--pulse-max:1.34}
      #rareFind .rf-q6{--orbit-radius:72px;--orbit-speed:31s;--orbit-direction:reverse;--phase:-5.17s;--pulse-speed:5.5s;--pulse-phase:-1.5s;--pulse-max:1.3}
      #rareFind .rf-q7{--orbit-radius:94px;--orbit-speed:28s;--orbit-direction:normal;--phase:-21s;--pulse-speed:4.8s;--pulse-phase:-2.2s;--pulse-max:1.28}
      #rareFind .rf-creature{position:relative;width:58%;height:58%;border-radius:50%;display:grid;place-items:center;line-height:0;pointer-events:none;background:radial-gradient(circle at 38% 28%,rgba(178,247,230,.96),rgba(83,187,176,.72) 49%,rgba(34,100,110,.82));box-shadow:0 0 0 1px rgba(203,249,229,.43),0 0 34px rgba(95,223,200,.25),inset 0 2px 15px rgba(255,255,255,.26);animation:rf-float 4.8s ease-in-out infinite;will-change:transform,left,top,width,height}
      #rareFind .rf-creature svg,#rareFind .rf-creature canvas{display:block;width:70%;height:70%;overflow:visible;filter:drop-shadow(0 5px 6px rgba(2,28,37,.3));transform-origin:50% 55%}
      #rareFind.rf-prelude .rf-creature{position:fixed;left:50%;top:43%;translate:-50% -50%;width:min(62vw,250px);height:min(62vw,250px);z-index:2;visibility:visible}
      #rareFind.rf-prelude .rf-scan>*{visibility:hidden;animation-play-state:paused!important}
      #rareFind.rf-prelude .rf-orbit i{visibility:hidden;animation-play-state:paused!important}
      #rareFind .rf-eyebrow{margin:0 0 7px;color:var(--mint);font:800 10px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.17em;text-transform:uppercase}
      #rareFind h1{max-width:100%;margin:0;padding-bottom:2px;overflow-wrap:anywhere;color:var(--element-color);font:800 clamp(25px,9vw,36px)/1.12 ui-rounded,-apple-system,system-ui,sans-serif;letter-spacing:-.025em;background:none;-webkit-text-fill-color:var(--element-color);filter:drop-shadow(0 0 11px var(--element-glow))}
      #rareFind .rf-copy{max-width:290px;margin:8px 0 0;color:#bdd0c8;font-size:14px;line-height:1.45}
      #rareFind .rf-progress{width:min(100%,310px);box-sizing:border-box;margin:17px 0 17px;padding-top:12px;border-top:1px solid rgba(192,224,212,.2);text-align:center}
      #rareFind .rf-segments{display:flex;gap:5px}
      #rareFind .rf-segments i{flex:1;height:4px;border-radius:2px;background:rgba(206,229,215,.18);transition:background .58s cubic-bezier(.22,.75,.25,1),box-shadow .58s cubic-bezier(.22,.75,.25,1)}
      #rareFind .rf-segments i.on{background:var(--mint);box-shadow:0 0 9px rgba(113,223,200,.45)}
      #rareFind .rf-digit-window{position:relative;display:inline-block;width:.72em;height:1em;overflow:hidden;vertical-align:-.08em;perspective:90px}
      #rareFind .rf-digit-window i{position:absolute;inset:0;display:block;font-style:normal;line-height:1em;backface-visibility:hidden}
      #rareFind .rf-digit-window .rf-next{transform:translateY(-110%) rotateX(55deg);opacity:0}
      #rareFind .rf-count.is-rolling .rf-current{animation:rf-count-roll-out .58s cubic-bezier(.22,.75,.25,1) both}
      #rareFind .rf-count.is-rolling .rf-next{animation:rf-count-roll-in .58s cubic-bezier(.22,.75,.25,1) both}
      #rareFind .rf-footnote{display:block;margin:0 0 10px;color:#b9cec4;font:600 11px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.02em}
      #rareFind .rf-count{display:block;margin:10px 0 0;color:var(--mint);font:800 14px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;font-variant-numeric:tabular-nums}
      #rareFind button{width:min(100%,310px);padding:15px 20px;border:0;border-radius:14px;background:#d8ed8a;color:#18342d;font:750 16px -apple-system,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2);touch-action:manipulation}
      #rareFind button:active:not(:disabled){transform:scale(.97)}
      #rareFind button:disabled{opacity:.62}
      @keyframes rf-arrive{0%{opacity:0;transform:translateY(26px) scale(.92)}68%{opacity:1;transform:translateY(-3px) scale(1.012)}100%{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes rf-rotate{to{transform:rotate(360deg)}}@keyframes rf-orbit{to{transform:rotate(1turn)}}@keyframes rf-counter{to{rotate:-1turn}}@keyframes rf-question-pulse{0%,100%{scale:var(--pulse-min,.84);opacity:.82}50%{scale:var(--pulse-max,1.35);opacity:1}}@keyframes rf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      @keyframes rf-count-roll-out{0%{transform:translateY(0) rotateX(0deg);opacity:1}32%{transform:translateY(12%) rotateX(-15deg);opacity:1}100%{transform:translateY(110%) rotateX(-55deg);opacity:0}}
      @keyframes rf-count-roll-in{0%{transform:translateY(-110%) rotateX(55deg);opacity:0}65%{transform:translateY(-5%) rotateX(-3deg);opacity:1}82%{transform:translateY(3%) rotateX(2deg);opacity:1}100%{transform:translateY(0) rotateX(0);opacity:1}}
      @media(max-height:700px){#rareFind .rf-content{padding:16px 18px}#rareFind .rf-top{margin-bottom:4px;padding-bottom:8px}#rareFind .rf-scan{width:min(39vh,160px);margin:5px auto 7px}#rareFind h1{font-size:34px}#rareFind .rf-progress{margin:12px 0;padding-top:9px}}
      @media(prefers-reduced-motion:reduce){#rareFind *,#rareFind *:before{animation:none!important;scroll-behavior:auto!important}}
    `;
    document.head.append(style);
  }

  function makePreview() {
    addPreviewStyles();
    rareFind = document.createElement('section');
    rareFind.id = 'rareFind';
    rareFind.className = 'rf-prelude';
    rareFind.setAttribute('role', 'dialog');
    rareFind.setAttribute('aria-modal', 'true');
    rareFind.setAttribute('aria-labelledby', 'rareName');
    rareFind.setAttribute('aria-describedby', 'rareCopy');
    rareFind.setAttribute('lang', activeLanguage());
    rareFind.innerHTML = `
      <div class="rf-aura" aria-hidden="true"></div>
      <div class="rf-content">
        <div class="rf-top"><span class="rf-top-lead">You found a</span><strong>hidden element!</strong></div>
        <div class="rf-scan" aria-hidden="true">
          <i class="rf-ring"></i><i class="rf-ring"></i><i class="rf-ring"></i><i class="rf-sweep"></i>
          <span class="rf-orbit rf-q1"><i>?</i></span><span class="rf-orbit rf-q2"><i>?</i></span>
          <span class="rf-orbit rf-q3"><i>?</i></span><span class="rf-orbit rf-q4"><i>?</i></span>
          <span class="rf-orbit rf-q5"><i>?</i></span><span class="rf-orbit rf-q6"><i>?</i></span>
          <span class="rf-orbit rf-q7"><i>?</i></span>
          <div class="rf-creature"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#AstronautIceCream"></use></svg></div>
        </div>
        <p class="rf-eyebrow">Hidden element · identified</p>
        <h1 id="rareName"></h1><p class="rf-copy" id="rareCopy"></p>
        <div class="rf-progress">
          <span class="rf-footnote">9 discoveries ahead.</span>
          <div class="rf-segments" aria-label="0 of 9 hidden elements found">${'<i></i>'.repeat(9)}</div>
          <b class="rf-count" aria-label="0 of 9 hidden elements found"><span class="rf-digit-window" aria-hidden="true"><i class="rf-current">0</i></span><span> / 9</span></b>
        </div>
        <button type="button" disabled>Continue</button>
      </div>`;
    document.body.append(rareFind);
    bubble = rareFind.querySelector('.rf-creature');
    bubbleHome = rareFind.querySelector('.rf-scan');
    button = rareFind.querySelector('button');
    count = rareFind.querySelector('.rf-count');
    segments = rareFind.querySelector('.rf-segments');
    rareFind.append(bubble);
    button.addEventListener('click', () => {
      if (sceneBusy || activeIndex < 0) return;
      if (typeof hapOn === 'boolean' && hapOn) {
        if (typeof vibratePattern === 'function') vibratePattern(12);
        if (typeof window.achHaptic === 'function') window.achHaptic('achArrow');
      }
      if (liveDiscovery || activeIndex === scenes.length - 1) closePreview();
      else playScene(activeIndex + 1, false);
    });
  }

  function setSceneContent(index) {
    const scene = scenes[index], language = activeLanguage(), text = previewText[language];
    rareFind.setAttribute('lang', language);
    rareFind.style.setProperty('--element-color', scene.color);
    rareFind.style.setProperty('--element-glow', scene.glow);
    rareFind.querySelector('.rf-top-lead').textContent = text.topLead;
    rareFind.querySelector('.rf-top strong').textContent = text.topHighlight;
    rareFind.querySelector('.rf-eyebrow').textContent = text.identified;
    rareFind.querySelector('#rareName').textContent = elementName(scene.name);
    rareFind.querySelector('.rf-copy').textContent = text.copies?.[scene.name] || scene.copy;
    const shownCount = liveDiscovery ? activeCount : currentCount;
    const left = liveDiscovery ? scenes.length - shownCount : scenes.length - index - 1;
    rareFind.querySelector('.rf-footnote').textContent = left ? text.remaining(left) : text.complete;
    const countLabel = text.count(shownCount);
    count.setAttribute('aria-label', countLabel);
    segments.setAttribute('aria-label', countLabel);
    button.textContent = liveDiscovery ? (activeCount === scenes.length ? text.done : text.continue)
      : index === scenes.length - 1 ? text.done : text.continue;
  }

  function setArtwork(index) {
    const name = scenes[index].name;
    const sourceSymbol = document.getElementById(elementId(name));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    const previewId = `hiddenPreview${index}`;
    use.setAttribute('href', `#${previewId}`);
    svg.append(use);
    bubble.replaceChildren(svg);

    if (activeSymbol) activeSymbol.remove();
    activeSymbol = sourceSymbol && sourceSymbol.cloneNode(true);
    if (activeSymbol && sourceSymbol.ownerSVGElement) {
      activeSymbol.id = previewId;
      sourceSymbol.ownerSVGElement.append(activeSymbol);
    }
    return { name, svg, sourceSymbol: activeSymbol };
  }

  function setBubbleFrame(element, rect) {
    element.style.position = 'fixed';
    element.style.left = rect.left + 'px';
    element.style.top = rect.top + 'px';
    element.style.width = rect.width + 'px';
    element.style.height = rect.height + 'px';
    element.style.translate = 'none';
    element.style.zIndex = '2';
  }

  function clearBubbleFrame(element) {
    for (const property of ['position', 'left', 'top', 'width', 'height', 'translate', 'zIndex', 'opacity', 'transform']) {
      element.style[property] = '';
    }
  }

  function animateRect(element, from, to, duration, done) {
    if (reducedMotion.matches) {
      setBubbleFrame(element, to);
      done();
      return;
    }
    setBubbleFrame(element, from);
    element.getBoundingClientRect();
    const motion = element.animate([frameFor(from), frameFor(to)], {
      duration, easing: 'cubic-bezier(.22,.72,.25,1)', fill: 'forwards'
    });
    motion.onfinish = () => {
      setBubbleFrame(element, to);
      motion.cancel();
      done();
    };
  }

  function animateSvgArt(svg, name, done) {
    const motionMap = {
      'Astronaut Ice Cream': [
        { transform: 'translateY(0) scale(1,1) skewX(0deg)' },
        { transform: 'translateY(2px) scale(1.035,.97) skewX(-2deg)', offset: .3 },
        { transform: 'translateY(-1px) scale(.965,1.035) skewX(2deg)', offset: .58 },
        { transform: 'translateY(1px) scale(1.02,.985) skewX(-1deg)', offset: .83 },
        { transform: 'none' }
      ],
      Doge: [
        { transform: 'translate(0,0) rotate(0deg) scale(1)' },
        { transform: 'translate(2px,-3px) rotate(7deg) scale(1.025,.99)', offset: .32 },
        { transform: 'translate(-2px,1px) rotate(-5deg) scale(.99,1.015)', offset: .61 },
        { transform: 'translate(1px,-1px) rotate(2deg)', offset: .82 },
        { transform: 'none' }
      ],
      TARDIS: [
        { transform: 'perspective(440px) translateY(12px) rotateY(76deg) scale(.82,.9)', opacity: .4 },
        { transform: 'perspective(440px) translateY(-5px) rotateY(-18deg) scale(1.04,1.03)', opacity: 1, offset: .46 },
        { transform: 'perspective(440px) translateY(2px) rotateY(8deg) scale(.99,1)', offset: .72 },
        { transform: 'none', opacity: 1 }
      ],
      Yeti: [
        { transform: 'translate(0,0) scale(1)' },
        { transform: 'translate(0,6px) scale(1.06,.92)', offset: .22 },
        { transform: 'translate(0,-8px) scale(.98,1.06)', offset: .38 },
        { transform: 'translate(-3px,1px) rotate(-4deg)', offset: .55 },
        { transform: 'translate(3px,0) rotate(4deg)', offset: .68 },
        { transform: 'translate(-1px,0) rotate(-1deg)', offset: .84 },
        { transform: 'none' }
      ]
    };
    const motion = svg.animate(motionMap[name] || [{ transform: 'none' }, { transform: 'none' }], {
      duration: 2000, easing: 'cubic-bezier(.22,.72,.25,1)', fill: 'forwards'
    });
    if (reducedMotion.matches) {
      motion.cancel();
      done();
      return;
    }
    motion.onfinish = () => {
      motion.cancel();
      svg.style.transform = 'none';
      done();
    };
  }

  function drawWarp(name, canvas, image, done) {
    const size = 256, ctx = canvas.getContext('2d', { willReadFrequently: true });
    try {
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(image, 0, 0, size, size);
      const original = ctx.getImageData(0, 0, size, size);
      const frame = ctx.createImageData(size, size);
      const pixels = original.data, output = frame.data;
      const start = performance.now();
      let signaled = false;
      const sample = (x, y, at) => {
        const sx = clamp(x, 0, size - 1), sy = clamp(y, 0, size - 1);
        const x0 = sx | 0, y0 = sy | 0, ax = sx - x0, ay = sy - y0;
        const i = (y0 * size + x0) * 4, j = (Math.min(size - 1, y0 + 1) * size + x0) * 4;
        const x1 = Math.min(size - 1, x0 + 1);
        for (let c = 0; c < 4; c++) {
          const i10 = (y0 * size + x1) * 4 + c, j10 = (Math.min(size - 1, y0 + 1) * size + x1) * 4 + c;
          output[at + c] = (1 - ay) * ((1 - ax) * pixels[i + c] + ax * pixels[i10]) +
            ay * ((1 - ax) * pixels[j + c] + ax * pixels[j10]);
        }
      };
      function draw(now) {
        if (!canvas.isConnected) return;
        const elapsed = now - start;
        if (elapsed >= 2000 && !signaled) { signaled = true; done(); }
        if ((name === 'Keyboard Cat' || name === 'Astronaut Ice Cream') && elapsed >= 2000 || name === 'Nessie' && elapsed >= 2460) {
          ctx.putImageData(original, 0, 0);
          return;
        }
        output.set(pixels);
        const phase = elapsed * (name === 'Nessie' ? Math.PI / 500 : name === 'Astronaut Ice Cream' ? Math.PI / 1000 : Math.PI * 3 / 2000);
        const tail = name === 'Nessie' && elapsed > 2000 ? clamp(1 - (elapsed - 2000) / 460, 0, 1) : 1;
        const strength = tail * (name === 'Nessie' ? Math.min(1, elapsed / 260) : Math.min(1, elapsed / 180));
        for (let y = 24; y < 232; y++) {
          for (let x = 1; x < 255; x++) {
            let dx = 0, dy = 0;
            if (name === 'Nessie' && y >= 38 && y < 205) {
              const neck = clamp((x - 161) / 17, 0, 1), depth = Math.max(0, 1 - Math.abs(y - 134) / 36);
              const stroke = phase + (x - 207) * .038;
              const lift = clamp((132 - y) / (25 + neck * 18), 0, 1);
              const rise = 9 * Math.sin(phase) + 2 * Math.sin(phase * 2);
              const arch = 8 * Math.sin(stroke), sway = 8 * Math.cos(phase);
              const ripple = 4 * Math.sin(phase * 1.5 + x * .091) + 1.5 * Math.sin(phase * 2 + x * .16);
              dx = strength * (lift * (neck * sway + (1 - neck) * 3 * Math.cos(stroke)) + depth * 3 * Math.cos(phase * 1.5 + x * .091));
              dy = strength * (lift * (neck * rise + (1 - neck) * arch) + depth * ripple);
            } else if (name === 'Astronaut Ice Cream') {
              const body = smooth(18, 42, x) * (1 - smooth(218, 244, x)) *
                smooth(22, 50, y) * (1 - smooth(208, 238, y));
              const flow = phase + y * .048 - x * .014;
              dx = strength * body * (5.8 * Math.sin(flow) + 1.8 * Math.sin(flow * 1.7 + x * .035));
              dy = strength * body * 3.2 * Math.sin(phase * 1.1 + x * .04 - y * .018);
            } else if (name === 'Keyboard Cat' && y >= 126) {
              const band = smooth(126, 156, y) * (1 - smooth(232, 254, y));
              const key = Math.floor(x / 34);
              const tap = Math.max(0, Math.sin(phase * 2.2 - key * .82));
              const settle = 1 - smooth(1950, 2000, elapsed);
              dy = band * settle * (1.9 + 3.6 * tap + 1.1 * Math.sin(phase * 1.4 + x * .035));
            }
            if (!dx && !dy) continue;
            sample(x - dx, y - dy, (y * size + x) * 4);
          }
        }
        ctx.putImageData(frame, 0, 0);
        requestAnimationFrame(draw);
      }
      if (reducedMotion.matches) { done(); return; }
      requestAnimationFrame(draw);
    } catch (error) {
      animateSvgArt(bubble.querySelector('svg'), name, done);
    }
  }

  function animateArtwork(art, done) {
    if (['Ninja Turtle', 'The Doctor', 'The One Ring'].includes(art.name)) {
      setTimeout(done, reducedMotion.matches ? 0 : 2000);
      return;
    }
    const imageNode = art.sourceSymbol && art.sourceSymbol.querySelector('image');
    const source = imageNode && (imageNode.getAttribute('href') || imageNode.getAttributeNS('http://www.w3.org/1999/xlink', 'href'));
    if (!source || !['Astronaut Ice Cream', 'Nessie', 'Keyboard Cat'].includes(art.name)) {
      animateSvgArt(art.svg, art.name, done);
      return;
    }
    const image = new Image();
    let started = false;
    const ready = () => {
      if (started) return;
      started = true;
      if (!image.naturalWidth) { animateSvgArt(art.svg, art.name, done); return; }
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 256;
      canvas.style.cssText = 'width:70%;height:70%;filter:drop-shadow(0 5px 6px rgba(2,28,37,.3))';
      art.svg.replaceWith(canvas);
      drawWarp(art.name, canvas, image, done);
    };
    image.onload = ready;
    image.onerror = ready;
    image.src = source;
    if (image.complete) ready();
  }

  function prepareDiscoveryProgress(value) {
    currentCount = Math.max(0, value - 1);
    count.querySelector('.rf-current').textContent = String(currentCount);
    [...segments.children].forEach((segment, index) => segment.classList.toggle('on', index < currentCount));
  }

  function updateCount(value) {
    const current = count.querySelector('.rf-current');
    const next = document.createElement('i');
    next.className = 'rf-next';
    next.textContent = String(value);
    count.classList.remove('is-rolling');
    void count.offsetWidth;
    current.textContent = String(currentCount);
    current.after(next);
    const label = previewText[activeLanguage()].count(value);
    count.setAttribute('aria-label', label);
    segments.setAttribute('aria-label', label);
    segments.children[value - 1].classList.add('on');
    count.classList.add('is-rolling');
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      current.textContent = String(value);
      currentCount = value;
      count.classList.remove('is-rolling');
      next.remove();
    };
    next.addEventListener('animationend', event => { if (event.target === next) finish(); }, { once: true });
    setTimeout(finish, reducedMotion.matches ? 0 : 650);
  }

  function landInReport(index) {
    const from = bubble.getBoundingClientRect();
    const scan = bubbleHome.getBoundingClientRect();
    const size = scan.width * .58;
    const to = { left: scan.left + (scan.width - size) / 2, top: scan.top + (scan.height - size) / 2, width: size, height: size };
    bubble.classList.add('rf-flight');
    rareFind.classList.remove('rf-prelude');
    animateRect(bubble, from, to, 1900, () => {
      bubbleHome.append(bubble);
      clearBubbleFrame(bubble);
      bubble.classList.remove('rf-flight');
      updateCount(liveDiscovery ? activeCount : index + 1);
      const releaseButton = () => { sceneBusy = false; button.disabled = false; };
      const waitForSound = Math.max(0, revealSoundUntil - performance.now());
      if (waitForSound) setTimeout(releaseButton, waitForSound);
      else releaseButton();
    });
  }

  function playScene(index, first) {
    if (sceneBusy || !rareFind) return;
    sceneBusy = true;
    activeIndex = index;
    button.disabled = true;
    setSceneContent(index);
    const art = setArtwork(index);
    if (first) {
      rareFind.classList.add('rf-prelude');
      playRevealSound();
      const pop = bubble.animate([
        { transform: 'scale(.58)', opacity: 0 },
        { transform: 'scale(1.12)', opacity: 1, offset: .78 },
        { transform: 'scale(1)', opacity: 1 }
      ], { duration: reducedMotion.matches ? 0 : 720, easing: 'cubic-bezier(.22,1,.36,1)' });
      pop.onfinish = () => { pop.cancel(); animateArtwork(art, () => landInReport(index)); };
      if (reducedMotion.matches) { pop.cancel(); animateArtwork(art, () => landInReport(index)); }
      return;
    }

    const from = bubble.getBoundingClientRect();
    rareFind.classList.add('rf-prelude');
    rareFind.append(bubble);
    const to = centerFrame();
    playRevealSound();
    animateRect(bubble, from, to, 640, () => animateArtwork(art, () => landInReport(index)));
  }

  function closePreview() {
    if (exitAnimation) return;
    button.disabled = true;
    const finish = () => {
      const continueQueue = liveDiscovery;
      stopRevealSound();
      rareFind.remove();
      document.getElementById('hiddenElementPreviewStyles')?.remove();
      if (activeSymbol) activeSymbol.remove();
      liveDiscovery = false;
      sceneBusy = false;
      activeIndex = -1;
      exitAnimation = null;
      window.previewDiscoveryStarted = false;
      if (continueQueue || discoveryQueue.length) setTimeout(showNextDiscovery, 240);
    };
    if (reducedMotion.matches) { finish(); return; }
    exitAnimation = rareFind.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(8px)' }], {
      duration: 300, easing: 'ease-in', fill: 'forwards'
    });
    exitAnimation.onfinish = finish;
  }

  function imagesReady() {
    const readiness = window.alchemyIconReadiness || {};
    return imageScenes.every(name => Object.prototype.hasOwnProperty.call(readiness, elementId(name)));
  }

  function showNextDiscovery() {
    if (discoveryStarting || !discoveryQueue.length || document.getElementById('rareFind')) return;
    if (typeof window.alchemyAchievementBusy === 'function' && window.alchemyAchievementBusy()) {
      setTimeout(showNextDiscovery, 160);
      return;
    }
    discoveryStarting = true;
    const generation = discoveryGeneration;
    const discovery = discoveryQueue.shift();
    const name = scenes[discovery.index].name;
    const ready = typeof window.prepareElementIcon === 'function'
      ? window.prepareElementIcon(name) : Promise.resolve(true);
    Promise.resolve(ready).catch(() => false).then(() => {
      if (generation !== discoveryGeneration) return;
      discoveryStarting = false;
      if (document.getElementById('rareFind')) {
        discoveryQueue.unshift(discovery);
        return;
      }
      if (typeof window.alchemyAchievementBusy === 'function' && window.alchemyAchievementBusy()) {
        discoveryQueue.unshift(discovery);
        setTimeout(showNextDiscovery, 160);
        return;
      }
      liveDiscovery = true;
      activeCount = discovery.count;
      activeIndex = discovery.index;
      sceneBusy = false;
      exitAnimation = null;
      window.previewDiscoveryStarted = true;
      makePreview();
      prepareDiscoveryProgress(activeCount);
      playScene(activeIndex, true);
    });
  }

  window.clearHiddenElementDiscoveries = () => {
    discoveryGeneration++;
    discoveryQueue = [];
    discoveryStarting = false;
  };

  window.showHiddenElementDiscovery = (name, value) => {
    const index = scenes.findIndex(scene => scene.name === name);
    if (index < 0) return;
    const nextCount = currentCount + discoveryQueue.length + 1;
    const count = Math.max(1, Math.min(scenes.length, Number(value) || nextCount));
    discoveryQueue.push({ index, count });
    showNextDiscovery();
  };

  window.startPreviewDiscovery = function startPreviewDiscoverySequence() {
    if (window.previewDiscoveryStarted || readyWaiting) return;
    readyWaiting = true;
    const revealSoundReady = preloadRevealSound();
    let waitingForRevealSound = false;
    const launch = () => {
      if (!readyWaiting) return;
      readyWaiting = false;
      waitingForRevealSound = false;
      window.removeEventListener('alchemyplus:element-icon-ready', onIconReady);
      window.previewDiscoveryStarted = true;
      makePreview();
      playScene(0, true);
    };
    const finish = () => {
      if (!readyWaiting || waitingForRevealSound) return;
      if (typeof muted === 'boolean' && muted) { launch(); return; }
      waitingForRevealSound = true;
      revealSoundReady.then(launch);
    };
    const onIconReady = () => { if (imagesReady()) finish(); };
    if (imagesReady()) { finish(); return; }
    window.addEventListener('alchemyplus:element-icon-ready', onIconReady);
    if (imagesReady()) finish();
  };
})();
