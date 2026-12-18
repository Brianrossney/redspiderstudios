/* Red Spider Studios: Christmas layer.
   Greeting banner, Santa's sleigh flying across the page, sleigh bells and a Ho Ho Ho,
   fairy lights under the menu and snowfall.
   Runs from 1 December to 6 January (Little Christmas), then switches itself off.
   Add ?festive=1 to any URL to preview it outside the season, ?festive=0 to hide it. */
(function () {
  'use strict';
  if (window.__rssFestive) return;
  window.__rssFestive = true;

  var params = new URLSearchParams(location.search);
  var force = params.get('festive');
  var now = new Date();
  var m = now.getMonth(), d = now.getDate();
  var inSeason = (m === 11) || (m === 0 && d <= 6);
  if (force === '0' || (!inSeason && force !== '1')) return;

  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/[^\/]*$/, '') : './assets/';
  var BELLS = [base + 'sleigh-bells.mp3'];
  /* Santa's four flights, played in this order, one per flight with sound */
  var LINES = [
    { mood: 'jolly', text: 'Ho Ho Ho!', src: base + 'santa-1-ho-ho-ho.mp3' },
    { mood: 'laugh', text: 'Ho Ho Ho! Ha ha ha ha!', src: base + 'santa-2-ho-ho-ho-laughs.mp3' },
    { mood: 'worried', text: 'I really wish I could get off this thing!', src: base + 'santa-3-get-off-this-thing.mp3' },
    { mood: 'sick', text: 'Feeling a little queasy now\u2026', src: base + 'santa-4-feeling-queasy.mp3' }
  ];

  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var COLORS = ['#ff4d68', '#f5c542', '#3ccf7e', '#ffffff', '#ff4d68', '#5ab8ff'];
  var SANTA_HTML = '<span class="rss-stage">' +
    '<img class="rss-l-deer" src="' + base + 'santa-reindeer.webp" alt="" draggable="false">' +
    '<img class="rss-l-sleigh" src="' + base + 'santa-sleigh.webp" alt="" draggable="false">' +
    '<img class="x-green" src="' + base + 'santa-green-face.png" alt="" draggable="false">' +
    '<svg class="x-sweat" viewBox="0 0 100 60" aria-hidden="true"><path class="drop" d="M84,6 q-11,18 0,24 q11,-6 0,-24z" fill="#8fd3ff" stroke="#2a6f9e" stroke-width="2"/><path class="drop" d="M12,26 q-10,16 0,21 q10,-5 0,-21z" fill="#8fd3ff" stroke="#2a6f9e" stroke-width="2"/></svg>' +
    '</span>';
  var HOLLY = '<svg aria-hidden="true" viewBox="0 0 120 90"><path d="M58,50 C40,20 18,30 4,14 C10,30 2,36 10,44 C4,52 12,58 8,66 C22,56 30,70 58,50Z" fill="#1f8a4c"/><path d="M58,50 C76,18 98,30 114,12 C108,30 118,36 110,44 C118,52 108,58 112,68 C96,56 88,72 58,50Z" fill="#26a35a"/><path d="M58,50 C44,36 26,34 10,40 M58,50 C74,36 94,32 110,38" stroke="#14603a" stroke-width="2" fill="none"/><circle cx="52" cy="58" r="9" fill="#d7192f"/><circle cx="66" cy="58" r="9" fill="#e5484d"/><circle cx="59" cy="46" r="9" fill="#c8102e"/><circle cx="56" cy="55" r="2.5" fill="#fff" opacity=".6"/><circle cx="63" cy="43" r="2.5" fill="#fff" opacity=".6"/></svg>';

  /* ---------- font ---------- */
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&display=swap';
  document.head.appendChild(font);

  /* ---------- styles ---------- */
  var css = [
    '.rss-xmas-bar{position:relative;z-index:120;overflow:hidden;text-align:center;color:#fff;',
    'padding:clamp(22px,3vw,40px) clamp(70px,12vw,200px) clamp(30px,3.4vw,46px);',
    'background:radial-gradient(ellipse at 50% -20%,#e0283f 0%,#aa002a 45%,#5c0a17 100%)}',
    '.rss-xmas-bar::after{content:"";position:absolute;left:0;right:0;bottom:0;height:12px;',
    'background:repeating-linear-gradient(-45deg,#fff 0 12px,#c8102e 12px 24px)}',
    '.rss-xmas-title{margin:0;font-family:"Mountains of Christmas",Georgia,serif;font-weight:700;',
    'font-size:clamp(40px,6.4vw,92px);line-height:1;letter-spacing:.01em;',
    'text-shadow:0 2px 0 #7a0016,0 0 24px rgba(245,197,66,.55)}',
    '.rss-xmas-sub{margin:10px 0 0;font-family:"Mountains of Christmas",Georgia,serif;font-weight:700;',
    'font-size:clamp(20px,2.5vw,34px);line-height:1.15;color:#ffd75e;text-shadow:0 2px 0 #5c0a17}',
    '.rss-xmas-holly{position:absolute;top:50%;width:clamp(56px,9vw,130px);transform:translateY(-55%)}',
    '.rss-xmas-holly.l{left:clamp(6px,2vw,36px);transform:translateY(-55%) rotate(-12deg)}',
    '.rss-xmas-holly.r{right:clamp(6px,2vw,36px);transform:translateY(-55%) scaleX(-1) rotate(-12deg)}',
    '.rss-xmas-ctrl{position:absolute;top:10px;right:12px;display:flex;gap:6px;z-index:2}',
    '.rss-xmas-ctrl button,.rss-xmas-call{font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:600;',
    'color:#fff;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.45);border-radius:999px;',
    'padding:6px 12px;cursor:pointer;line-height:1.2}',
    '.rss-xmas-ctrl button:hover,.rss-xmas-call:hover{background:rgba(0,0,0,.45)}',
    '.rss-xmas-ctrl button:focus-visible,.rss-xmas-call:focus-visible,.rss-santa:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    '.rss-xmas-call{margin-top:14px;font-size:15px;padding:8px 18px;background:#f5c542;color:#3a0a12;border-color:#f5c542}',
    '.rss-xmas-call:hover{background:#ffd75e}',
    '.rss-xmas-spark{position:absolute;color:#ffd75e;font-size:14px;opacity:.85;pointer-events:none}',
    '@media (max-width:640px){.rss-xmas-bar{padding:44px 18px 34px}.rss-xmas-holly{display:none}}',
    /* fairy lights */
    '.rss-xmas-lights{position:fixed;left:0;top:0;height:26px;z-index:101;pointer-events:none;overflow:hidden}',
    '.rss-xmas-lights svg{position:absolute;inset:0;width:100%;height:100%}',
    '.rss-xmas-bulb{position:absolute;top:0;width:7px;height:11px;margin-left:-3.5px;border-radius:45% 45% 50% 50%/40% 40% 60% 60%;',
    'box-shadow:0 0 6px 2px currentColor,0 0 14px 4px currentColor;background:currentColor;opacity:.95}',
    '.rss-xmas-bulb::before{content:"";position:absolute;left:1.5px;top:-3px;width:4px;height:4px;background:#2a2a2a;border-radius:1px}',
    /* snow */
    '.rss-xmas-snow{position:fixed;inset:0;width:100%;height:100%;z-index:60;pointer-events:none}',
    /* santa (picture in two layers: sleigh and reindeer) */
    '.rss-santa{position:fixed;left:0;top:0;z-index:9000;width:clamp(320px,52vw,700px);padding:0;margin:0;border:0;',
    'background:none;cursor:pointer;display:none;will-change:transform;-webkit-tap-highlight-color:transparent}',
    '.rss-stage{position:relative;display:block;width:100%;aspect-ratio:1285/566;filter:drop-shadow(0 8px 14px rgba(0,0,0,.5))}',
    '.rss-stage img,.rss-stage svg{position:absolute;display:block;pointer-events:none;user-select:none}',
    '.rss-l-sleigh,.rss-l-deer{left:0;top:0;width:100%;height:100%}',
    '.rss-santa .x-green{left:22.18%;top:16.78%;width:5.84%;height:auto;display:none}',
    '.rss-santa .x-sweat{left:20.5%;top:13%;width:10.5%;height:auto;display:none;overflow:visible}',
    '.rss-santa.mood-sick .x-green,.rss-santa.mood-worried .x-sweat{display:block}',
    'padding:8px 16px 9px;background:#fff;color:#3a0a12;border:3px solid #3a0a12;border-radius:20px;',
    'font-family:"Mountains of Christmas",Georgia,serif;font-weight:700;font-size:clamp(17px,2vw,28px);line-height:1.1;text-align:center;',
    'box-shadow:0 4px 0 rgba(0,0,0,.35)}',
    '.rss-santa.sitting{position:absolute;display:block;right:clamp(8px,3vw,40px);left:auto;top:auto;bottom:18px;width:clamp(200px,24vw,320px)}',
    '@media (prefers-reduced-motion: no-preference){',
    '.rss-xmas-bulb{animation:rss-twinkle var(--t,2.4s) ease-in-out var(--d,0s) infinite}',
    '.rss-xmas-spark{animation:rss-twinkle 2.2s ease-in-out infinite}',
    '.rss-santa .rss-l-deer{animation:rss-gallop .36s ease-in-out infinite alternate}',
    '.rss-santa.mood-worried .rss-l-deer{animation-duration:.2s}',
    '.rss-santa.mood-sick .rss-l-deer{animation-duration:.75s}',
    '.rss-santa.mood-laugh .rss-l-sleigh{animation:rss-laugh .15s ease-in-out infinite alternate}',
    '.rss-santa.mood-worried .rss-l-sleigh{animation:rss-shiver .08s linear infinite alternate}',
    '.rss-santa.mood-worried .x-sweat .drop{animation:rss-drip .9s ease-in infinite}',
    '.rss-santa.mood-worried .x-sweat .drop:nth-child(2){animation-delay:-.45s}',
    '.rss-santa.mood-sick .x-green{animation:rss-pulse 1.6s ease-in-out infinite alternate}',
    '}',
    '@keyframes rss-twinkle{0%,100%{opacity:.95}50%{opacity:.3}}',
    '@keyframes rss-gallop{from{transform:translateY(1.5px)}to{transform:translateY(-3px)}}',
    '@keyframes rss-laugh{from{transform:translateY(0) rotate(0)}to{transform:translateY(-3px) rotate(-.8deg)}}',
    '@keyframes rss-shiver{from{transform:translateX(-1.5px)}to{transform:translateX(1.5px)}}',
    '@keyframes rss-drip{0%{transform:translateY(0);opacity:1}100%{transform:translateY(16px);opacity:0}}',
    '@keyframes rss-pulse{from{opacity:.65}to{opacity:1}}',
    '@keyframes rss-pop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}'
  ].join('');
  var style = document.createElement('style');
  style.id = 'rss-xmas-style';
  style.textContent = css;
  document.head.appendChild(style);

  function ready(fn) {
    if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- sound ---------- */
  var soundOn = true;
  try { soundOn = sessionStorage.getItem('rss-xmas-sound') !== 'off'; } catch (e) {}
  var unlocked = false;
  var bells = null, voices = [], current = null, voiceTimer = 0;
  var seq = 0;
  try { seq = (parseInt(sessionStorage.getItem('rss-xmas-seq'), 10) || 0) % LINES.length; } catch (e) {}
  function newAudio(srcs) {
    var i = 0, a = new Audio();
    a.preload = 'auto';
    a.src = srcs[0];
    a.addEventListener('error', function () {
      if (++i < srcs.length && srcs[i].indexOf('__') !== 0) { a.src = srcs[i]; a.load(); }
    });
    return a;
  }
  function voice(n) {
    if (!voices[n]) {
      voices[n] = newAudio([LINES[n].src]);
      voices[n].addEventListener('ended', function () { if (santa) santa.classList.remove('talk'); });
    }
    return voices[n];
  }
  function preload() {
    if (!bells) { bells = newAudio(BELLS); bells.loop = true; }
    for (var i = 0; i < LINES.length; i++) voice(i);
  }
  /* next line in the order, remembered for the visit */
  function take() {
    var n = seq;
    seq = (seq + 1) % LINES.length;
    try { sessionStorage.setItem('rss-xmas-seq', String(seq)); } catch (e) {}
    return n;
  }
  function play(a) {
    try {
      var p = a.play();
      if (p && p.catch) p.catch(function () { if (santa) santa.classList.remove('talk'); });
    } catch (e) {}
  }
  function setMood(m) {
    flightMood = m;
    if (!santa) return;
    santa.classList.remove('mood-jolly', 'mood-laugh', 'mood-worried', 'mood-sick');
    santa.classList.add('mood-' + m);
  }
  function speak(n, delay) {
    if (!soundOn) return;
    preload();
    stopVoices();
    current = n;
    setMood(LINES[n].mood);
    clearInterval(fadeTimer);
    try { if (bells.paused) bells.currentTime = 0; bells.volume = 0.55; } catch (e) {}
    play(bells);
    voiceTimer = setTimeout(function () {
      var a = voice(n);
      try { a.currentTime = 0; a.volume = 1; } catch (e) {}
      if (santa) santa.classList.add('talk');
      play(a);
    }, delay == null ? 700 : delay);
  }
  function stopVoices() {
    clearTimeout(voiceTimer);
    for (var i = 0; i < voices.length; i++) { if (voices[i]) { try { voices[i].pause(); } catch (e) {} } }
    if (santa) santa.classList.remove('talk');
  }
  var fadeTimer = 0;
  function fadeBells() {
    if (!bells || bells.paused) return;
    clearInterval(fadeTimer);
    fadeTimer = setInterval(function () {
      try {
        var v = bells.volume - 0.06;
        if (v <= 0.02) { clearInterval(fadeTimer); bells.pause(); bells.volume = 0.55; }
        else bells.volume = v;
      } catch (e) { clearInterval(fadeTimer); }
    }, 40);
  }
  function stopSounds() {
    stopVoices();
    clearInterval(fadeTimer);
    if (bells) { try { bells.pause(); } catch (e) {} }
  }

  /* ---------- banner ---------- */
  var bar, soundBtn;
  function addBar() {
    var dismissed = false;
    try { dismissed = sessionStorage.getItem('rss-xmas-bar') === 'closed'; } catch (e) {}
    if (dismissed) return;
    bar = document.createElement('section');
    bar.className = 'rss-xmas-bar';
    bar.setAttribute('aria-label', 'Christmas greetings');
    var sparks = '';
    var spots = [[8, 22], [18, 70], [30, 16], [72, 20], [84, 66], [92, 28], [46, 82], [60, 12]];
    for (var i = 0; i < spots.length; i++) {
      sparks += '<span class="rss-xmas-spark" aria-hidden="true" style="left:' + spots[i][0] + '%;top:' + spots[i][1] +
        '%;animation-delay:-' + (i * 0.35).toFixed(2) + 's">\u2726</span>';
    }
    bar.innerHTML = sparks +
      '<span class="rss-xmas-holly l">' + HOLLY + '</span>' +
      '<span class="rss-xmas-holly r">' + HOLLY + '</span>' +
      '<div class="rss-xmas-ctrl">' +
        '<button type="button" class="rss-xmas-sound" aria-pressed="' + soundOn + '"></button>' +
        '<button type="button" class="rss-xmas-close" aria-label="Close Christmas greetings">\u2715</button>' +
      '</div>' +
      '<p class="rss-xmas-title">Nollaig Shona Daoibh!</p>' +
      '<p class="rss-xmas-sub">Merry Christmas from all of us at Red Spider Studios</p>' +
      '<button type="button" class="rss-xmas-call">\uD83D\uDD14 Call Santa</button>';
    soundBtn = bar.querySelector('.rss-xmas-sound');
    paintSoundBtn();
    soundBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      soundOn = !soundOn;
      try { sessionStorage.setItem('rss-xmas-sound', soundOn ? 'on' : 'off'); } catch (err) {}
      paintSoundBtn();
      if (!soundOn) stopSounds();
    });
    bar.querySelector('.rss-xmas-call').addEventListener('click', function (e) {
      e.stopPropagation();
      unlocked = true;
      if (!soundOn) { soundOn = true; paintSoundBtn(); try { sessionStorage.setItem('rss-xmas-sound', 'on'); } catch (err) {} }
      callSanta();
    });
    bar.querySelector('.rss-xmas-close').addEventListener('click', function (e) {
      e.stopPropagation();
      try { sessionStorage.setItem('rss-xmas-bar', 'closed'); } catch (err) {}
      bar.remove(); bar = null;
      if (santa && santa.classList.contains('sitting')) santa.remove();
      schedule();
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }
  function paintSoundBtn() {
    if (!soundBtn) return;
    soundBtn.textContent = soundOn ? '\uD83D\uDD0A Sound on' : '\uD83D\uDD07 Sound off';
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundBtn.setAttribute('aria-label', soundOn ? 'Christmas sounds are on. Turn them off' : 'Christmas sounds are off. Turn them on');
  }

  /* ---------- Santa's sleigh ---------- */
  var santa, flying = false, flightRaf = 0, nextTimer = 0, flightMood = 'jolly';
  var DUR = { jolly: 9500, laugh: 11000, worried: 8500, sick: 13500 };
  function addSanta() {
    santa = document.createElement('button');
    santa.type = 'button';
    santa.className = 'rss-santa mood-jolly';
    santa.setAttribute('aria-label', 'Santa\u2019s sleigh. Press to hear Santa');
    santa.setAttribute('data-cursor-hover', '');
    santa.innerHTML = SANTA_HTML;
    santa.addEventListener('click', function (e) {
      e.stopPropagation();
      unlocked = true;
      if (!soundOn) return;
      if (current !== null && flying) speak(current, 150);
      else speak(take(), 150);
    });
    if (reduce.matches) sitInBanner(); else document.body.appendChild(santa);
  }
  function sitInBanner() {
    if (!bar) return;
    santa.classList.add('sitting');
    santa.style.transform = '';
    bar.appendChild(santa);
  }
  function callSanta() {
    unlocked = true;
    if (reduce.matches || flying) { speak(take(), 150); return; }
    clearTimeout(nextTimer);
    fly(true);
  }
  /* where the sleigh is at progress p (0..1), elapsed ms t, for each mood */
  function pathAt(mood, p, t, geo) {
    var x, y = geo.baseY, r = 0, R, u, a, q;
    if (mood === 'laugh') {
      /* bouncy, with a loop-the-loop in the middle */
      R = Math.min(85, geo.vh * 0.11);
      if (p < 0.42) q = p; else if (p < 0.62) q = 0.42; else q = p - 0.2;
      x = geo.startX + (geo.endX - geo.startX) * (q / 0.8);
      if (p >= 0.42 && p < 0.62) {
        u = (p - 0.42) / 0.2; a = u * Math.PI * 2;
        x += R * Math.sin(a);
        y -= R * (1 - Math.cos(a));
        r = -u * 360;
      } else {
        y += -Math.abs(Math.sin(p * Math.PI * 7)) * 16;
        r = Math.sin(p * Math.PI * 7) * 3;
      }
    } else if (mood === 'worried') {
      /* bumpy, jerky, out of control */
      x = geo.startX + (geo.endX - geo.startX) * (p + 0.035 * Math.sin(p * Math.PI * 8));
      y += Math.sin(t * 0.031) * 10 + Math.sin(t * 0.017 + 1) * 16 + Math.sin(t * 0.083) * 4;
      r = Math.sin(t * 0.045) * 8 + Math.sin(t * 0.021) * 5;
    } else if (mood === 'sick') {
      /* slow, swaying, lurching */
      x = geo.startX + (geo.endX - geo.startX) * (p - 0.05 * Math.sin(p * Math.PI * 2));
      y += Math.sin(p * Math.PI * 5) * 30 + Math.sin(p * Math.PI) * 14;
      r = Math.sin(p * Math.PI * 5 + 0.9) * 12;
    } else {
      /* jolly */
      x = geo.startX + (geo.endX - geo.startX) * p;
      y += -Math.sin(p * Math.PI) * Math.min(60, geo.vh * 0.06) + Math.sin(p * Math.PI * 10) * 7;
      r = Math.cos(p * Math.PI) * -3;
    }
    return { x: x, y: y, r: r };
  }
  function fly(withSound) {
    if (!santa || flying || reduce.matches || document.hidden) return;
    if (santa.classList.contains('sitting')) { santa.classList.remove('sitting'); document.body.appendChild(santa); }
    flying = true;
    current = null;
    santa.style.display = 'block';
    var n = (withSound && unlocked && soundOn) ? take() : null;
    setMood(n === null ? 'jolly' : LINES[n].mood);
    var w = santa.offsetWidth, vw = window.innerWidth, vh = window.innerHeight;
    var h = santa.offsetHeight || w * 0.31;
    var navEl = document.querySelector('nav');
    var floor = 0;
    if (navEl) floor = Math.max(floor, navEl.getBoundingClientRect().bottom);
    if (bar) floor = Math.max(floor, bar.getBoundingClientRect().bottom);
    var extra = flightMood === 'laugh' ? Math.min(85, vh * 0.11) * 2 : 0;
    var baseY = Math.max(floor + 70 + extra, vh * 0.3);
    baseY = Math.min(baseY, vh - h - 30);
    var geo = { startX: -w - 40, endX: vw + 60, baseY: baseY, vh: vh };
    var k = Math.max(0.75, Math.min(1.15, (vw + w) / 1900));
    var dur = DUR[flightMood] * k;
    var t0 = performance.now();
    if (n !== null) speak(n, dur * 0.16);
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur);
      var pos = pathAt(flightMood, p, t - t0, geo);
      santa.style.transform = 'translate3d(' + pos.x.toFixed(1) + 'px,' + pos.y.toFixed(1) + 'px,0) rotate(' + pos.r.toFixed(2) + 'deg)';
      if (p < 1 && flying) { flightRaf = requestAnimationFrame(step); }
      else { land(); }
    })(t0);
  }
  function land() {
    flying = false;
    cancelAnimationFrame(flightRaf);
    santa.style.display = 'none';
    fadeBells();
    clearTimeout(nextTimer);
    nextTimer = setTimeout(function () { fly(true); }, 40000);
  }
  function onFirstGesture() {
    if (unlocked) return;
    unlocked = true;
    window.removeEventListener('pointerdown', onFirstGesture, true);
    window.removeEventListener('keydown', onFirstGesture, true);
    if (!soundOn) return;
    preload();
    if (flying || reduce.matches) return; /* clicks on Santa or the button handle themselves */
    clearTimeout(nextTimer);
    nextTimer = setTimeout(function () { fly(true); }, 400);
  }

  /* ---------- fairy lights under the menu ---------- */
  var lights, nav, raf = 0;
  function waitForNav(cb) {
    var tries = 0;
    (function look() {
      var n = document.querySelector('nav');
      if (n) return cb(n);
      if (++tries < 60) setTimeout(look, 250);
    })();
  }
  function addLights(n) {
    nav = n;
    lights = document.createElement('div');
    lights.className = 'rss-xmas-lights';
    lights.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lights);
    build();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', build, { passive: true });
  }
  function build() {
    if (!lights || !nav) return;
    var r = nav.getBoundingClientRect();
    var w = Math.max(320, Math.round(r.width));
    var gap = w < 700 ? 34 : 44;
    var count = Math.floor(w / gap);
    var path = 'M0 2';
    var html = '';
    for (var i = 0; i <= count; i++) {
      var x = i * gap + gap / 2;
      if (i < count) path += ' Q' + (x + gap / 2) + ' ' + (i % 2 ? 2 : 10) + ' ' + ((i + 1) * gap) + ' 2';
      html += '<span class="rss-xmas-bulb" style="left:' + x + 'px;top:' + (i % 2 ? 4 : 8) + 'px;color:' + COLORS[i % COLORS.length] +
        ';--d:' + (-(i * 0.37) % 2.4).toFixed(2) + 's;--t:' + (1.8 + (i % 4) * 0.5).toFixed(1) + 's"></span>';
    }
    lights.innerHTML = '<svg viewBox="0 0 ' + w + ' 26" preserveAspectRatio="none"><path d="' + path +
      '" fill="none" stroke="#3a3a3a" stroke-width="1.5"/></svg>' + html;
    place();
  }
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; place(); });
  }
  function place() {
    if (!lights || !nav) return;
    var r = nav.getBoundingClientRect();
    lights.style.display = (r.bottom > -30 && r.top < window.innerHeight) ? 'block' : 'none';
    lights.style.top = Math.round(r.bottom - 2) + 'px';
    lights.style.left = Math.round(r.left) + 'px';
    lights.style.width = Math.round(r.width) + 'px';
  }

  /* ---------- snowfall ---------- */
  function addSnow() {
    var canvas = document.createElement('canvas');
    canvas.className = 'rss-xmas-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var flakes = [], W = 0, H = 0, running = false, last = 0, frame = 0;
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.min(160, Math.round(W * H / 11000));
      while (flakes.length < target) flakes.push(make(true));
      flakes.length = target;
    }
    function make(anywhere) {
      var z = Math.random();
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: 0.8 + z * 2.8,
        s: 18 + z * 46, a: 0.3 + z * 0.6, p: Math.random() * Math.PI * 2, w: 0.4 + Math.random() * 0.8 };
    }
    function draw(dt) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.p += f.w * dt; f.y += f.s * dt; f.x += Math.sin(f.p) * 14 * dt;
        if (f.y > H + 10) { flakes[i] = make(false); continue; }
        if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function tick(t) {
      if (!running) return;
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
      last = t; draw(dt);
      frame = requestAnimationFrame(tick);
    }
    function start() {
      if (running || reduce.matches || document.hidden) return;
      canvas.style.display = 'block'; running = true; last = 0;
      frame = requestAnimationFrame(tick);
    }
    function stop() {
      running = false; cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, W, H); canvas.style.display = 'none';
    }
    size();
    window.addEventListener('resize', size, { passive: true });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    var onReduce = function () { reduce.matches ? stop() : start(); };
    if (reduce.addEventListener) reduce.addEventListener('change', onReduce);
    else if (reduce.addListener) reduce.addListener(onReduce);
    if (reduce.matches) stop(); else start();
  }

  /* ---------- go ---------- */
  ready(function () {
    addBar();
    addSnow();
    addSanta();
    waitForNav(addLights);
    window.addEventListener('pointerdown', onFirstGesture, true);
    window.addEventListener('keydown', onFirstGesture, true);
    if (!reduce.matches) nextTimer = setTimeout(function () { fly(true); }, 1500);
    var onMotionPref = function () {
      if (reduce.matches) {
        if (flying) { flying = false; cancelAnimationFrame(flightRaf); }
        clearTimeout(nextTimer);
        santa.style.display = '';
        sitInBanner();
      } else {
        if (santa.classList.contains('sitting')) { santa.classList.remove('sitting'); santa.style.display = 'none'; document.body.appendChild(santa); }
        clearTimeout(nextTimer);
        nextTimer = setTimeout(function () { fly(true); }, 1500);
      }
    };
    if (reduce.addEventListener) reduce.addEventListener('change', onMotionPref);
    else if (reduce.addListener) reduce.addListener(onMotionPref);
  });
})();
