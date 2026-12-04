/* global window, document, requestAnimationFrame, AudioContext, webkitAudioContext, setTimeout */
/**
 * Scripture Web: Cross-Reference Swinger — Main Game Engine, 4-Act Cinematic & Pendulum Physics
 * Release: 2026.12.05
 */
(function (global) {
  'use strict';

  var DATA = global.SWS_DATA;
  if (!DATA) return;

  var BOOKS_66 = DATA.BOOKS_66;
  var DECOY_POOL = DATA.DECOY_POOL;
  var I18N = DATA.I18N;

  // DOM References
  var worldCanvas = document.getElementById('world-canvas');
  var glowCanvas = document.getElementById('glow-canvas');
  var fxCanvas = document.getElementById('fx-canvas');
  var wCtx = worldCanvas.getContext('2d');
  var gCtx = glowCanvas.getContext('2d');
  var fCtx = fxCanvas.getContext('2d');

  if (global.CanvasRenderingContext2D && !global.CanvasRenderingContext2D.prototype.roundRect) {
    global.CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      var rad = Math.min(Number(r) || 0, Math.abs(w) * 0.5, Math.abs(h) * 0.5);
      this.beginPath();
      this.moveTo(x + rad, y);
      this.arcTo(x + w, y, x + w, y + h, rad);
      this.arcTo(x + w, y + h, x, y + h, rad);
      this.arcTo(x, y + h, x, y, rad);
      this.arcTo(x, y, x + w, y, rad);
      this.closePath();
      return this;
    };
  }

  var els = {
    stage: document.getElementById('sws-stage'),
    pauseBtn: document.getElementById('sws-pause-btn'),
    fsBtn: document.getElementById('sws-fs-btn'),
    progressBar: document.getElementById('sws-progress-bar'),
    progressFill: document.getElementById('sws-progress-fill'),
    progressKnob: document.getElementById('sws-progress-knob'),
    levelLbl: document.getElementById('sws-level-lbl'),
    chainName: document.getElementById('sws-chain-name'),
    insightPill: document.getElementById('sws-insight-pill'),
    insightRef: document.getElementById('sws-insight-ref'),
    insightText: document.getElementById('sws-insight-text'),
    valChords: document.getElementById('val-chords'),
    valBombs: document.getElementById('val-bombs'),
    valScrolls: document.getElementById('val-scrolls'),
    introOverlay: document.getElementById('sws-intro-overlay'),
    introSub: document.getElementById('sws-intro-sub'),
    skipIntroBtn: document.getElementById('sws-skip-intro-btn'),
    lblSkipIntro: document.getElementById('lbl-skip-intro'),
    joyRing: document.getElementById('sws-joy-ring'),
    joyVec: document.getElementById('sws-joy-vec'),
    joyLine: document.getElementById('sws-joy-line'),
    joyHead: document.getElementById('sws-joy-head'),
    webBtn: document.getElementById('sws-web-btn'),
    senseBtn: document.getElementById('sws-sense-btn'),
    senseCount: document.getElementById('sws-sense-count'),
    zipBtn: document.getElementById('sws-zip-btn'),
    zipCount: document.getElementById('sws-zip-count'),
    webmapBtn: document.getElementById('sws-webmap-btn'),
    webmapCount: document.getElementById('sws-webmap-count'),
    lblSense: document.getElementById('lbl-sense'),
    lblZip: document.getElementById('lbl-zip'),
    lblWebmap: document.getElementById('lbl-webmap'),
    pauseBackdrop: document.getElementById('sws-pause-backdrop'),
    pauseClose: document.getElementById('sws-pause-close'),
    pauseTitle: document.getElementById('sws-pause-title'),
    resumeBtn: document.getElementById('sws-resume-btn'),
    lblResume: document.getElementById('lbl-resume'),
    replayIntroBtn: document.getElementById('sws-replay-intro-btn'),
    lblReplayIntro: document.getElementById('lbl-replay-intro'),
    sourcesBtn: document.getElementById('sws-sources-btn'),
    lblSources: document.getElementById('lbl-sources'),
    packSelect: document.getElementById('sws-pack-select'),
    levelSelect: document.getElementById('sws-level-select'),
    seasonSelect: document.getElementById('sws-season-select'),
    langSelect: document.getElementById('sws-lang-select'),
    lblPack: document.getElementById('lbl-pack'),
    lblSeason: document.getElementById('lbl-season'),
    lblLang: document.getElementById('lbl-lang'),
    themeBtn: document.getElementById('sws-theme-btn'),
    lblTheme: document.getElementById('lbl-theme'),
    soundBtn: document.getElementById('sws-sound-btn'),
    lblSound: document.getElementById('lbl-sound'),
    lblControlsHint: document.getElementById('lbl-controls-hint'),
    lblLog: document.getElementById('lbl-log'),
    patchedLog: document.getElementById('sws-patched-log'),
    webmapBackdrop: document.getElementById('sws-webmap-backdrop'),
    webmapClose: document.getElementById('sws-webmap-close'),
    webmapTitle: document.getElementById('sws-webmap-title'),
    webmapSub: document.getElementById('sws-webmap-sub'),
    webmapCanvas: document.getElementById('sws-webmap-canvas'),
    webmapList: document.getElementById('sws-webmap-list'),
    completeBackdrop: document.getElementById('sws-complete-backdrop'),
    completeTitle: document.getElementById('sws-complete-title'),
    completeDesc: document.getElementById('sws-complete-desc'),
    completeCanvas: document.getElementById('sws-complete-canvas'),
    completeMetrics: document.getElementById('sws-complete-metrics'),
    nextLevelBtn: document.getElementById('sws-next-level-btn'),
    lblNextLevel: document.getElementById('lbl-next-level'),
    replayChainBtn: document.getElementById('sws-replay-chain-btn'),
    lblReplayChain: document.getElementById('lbl-replay-chain'),
    toast: document.getElementById('sws-toast')
  };

  var reducedMotion = Boolean(
    global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Persistent State
  var STORAGE_KEY = 'bda_sws_progress_v1';
  var state = {
    lang: document.documentElement.lang || 'en',
    theme: document.documentElement.dataset.theme || 'dark',
    soundOn: true,
    pack: 'core',
    level: 1,
    highestLevel: 1,
    completedLevels: {},
    totalBombsDefused: 0,
    totalScrolls: 0
  };

  try {
    var savedRaw = global.localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      var parsed = JSON.parse(savedRaw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.level >= 1) state.level = Number(parsed.level);
        if (parsed.highestLevel >= 1) state.highestLevel = Number(parsed.highestLevel);
        if (parsed.completedLevels) state.completedLevels = parsed.completedLevels;
        if (typeof parsed.soundOn === 'boolean') state.soundOn = parsed.soundOn;
        if (parsed.pack) state.pack = parsed.pack;
        if (parsed.totalBombsDefused) state.totalBombsDefused = Number(parsed.totalBombsDefused) || 0;
        if (parsed.totalScrolls) state.totalScrolls = Number(parsed.totalScrolls) || 0;
      }
    }
  } catch (e) {}

  function saveState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        level: state.level,
        highestLevel: state.highestLevel,
        completedLevels: state.completedLevels,
        soundOn: state.soundOn,
        pack: state.pack,
        totalBombsDefused: state.totalBombsDefused,
        totalScrolls: state.totalScrolls
      }));
    } catch (e) {}
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  // WebAudio Synthesizer
  var audioCtx = null;
  function ensureAudio() {
    if (!state.soundOn) return null;
    if (!audioCtx) {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) {
        try { audioCtx = new Ctx(); } catch (e) {}
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function playSfx(kind, stepIndex) {
    if (!state.soundOn) return;
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;

    function tone(freq1, freq2, dur, type, gainVal, delay) {
      var t0 = now + (delay || 0);
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq1, t0);
      if (freq2 && freq2 !== freq1) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq2), t0 + dur);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gainVal || 0.12, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    if (kind === 'thwip') {
      tone(920, 260, 0.09, 'triangle', 0.14, 0);
      tone(1420, 620, 0.06, 'sine', 0.08, 0.02);
    } else if (kind === 'chime') {
      var scale = [523.25, 587.33, 659.25, 783.99, 880, 987.77, 1046.5, 1174.66];
      var base = scale[(stepIndex || 0) % scale.length];
      tone(base, base * 1.01, 0.28, 'sine', 0.14, 0);
      tone(base * 1.5, base * 1.5, 0.32, 'triangle', 0.09, 0.05);
    } else if (kind === 'boom') {
      tone(125, 36, 0.45, 'sawtooth', 0.18, 0);
      tone(82, 28, 0.52, 'triangle', 0.16, 0.02);
    } else if (kind === 'defuse') {
      tone(660, 1120, 0.16, 'sine', 0.13, 0);
      tone(1320, 1760, 0.2, 'triangle', 0.09, 0.07);
    } else if (kind === 'bounce') {
      tone(340, 220, 0.18, 'sine', 0.12, 0);
    } else if (kind === 'zip') {
      tone(420, 1580, 0.18, 'triangle', 0.14, 0);
    } else if (kind === 'sense') {
      tone(784, 1568, 0.24, 'sine', 0.12, 0);
      tone(1174, 1975, 0.26, 'sine', 0.08, 0.08);
    } else if (kind === 'rescue') {
      tone(392, 784, 0.35, 'sine', 0.11, 0);
    } else if (kind === 'victory') {
      var arp = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < arp.length; i++) {
        tone(arp[i], arp[i], 0.38, 'triangle', 0.12, i * 0.09);
      }
    }
  }

  // Viewport & Canvas Dimensions
  var viewW = 1280;
  var viewH = 800;
  var dpr = 1;

  function resizeCanvases() {
    var rect = els.stage.getBoundingClientRect();
    viewW = Math.max(320, Math.round(rect.width || global.innerWidth));
    viewH = Math.max(320, Math.round(rect.height || global.innerHeight));
    dpr = Math.min(2, global.devicePixelRatio || 1);
    [worldCanvas, glowCanvas, fxCanvas].forEach(function (c) {
      c.width = Math.round(viewW * dpr);
      c.height = Math.round(viewH * dpr);
    });
  }

  // Toast helper
  var toastTimer = null;
  function showToast(msg, durationMs) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(function () {
      els.toast.classList.remove('show');
    }, durationMs || 2600);
  }

  // World & Gameplay Variables
  var GRAVITY = 1040;
  var currentChain = null;
  var shards = [];
  var chainShards = [];
  var patchedChords = [];
  var bombs = [];
  var particles = [];
  var popups = [];
  var stars = [];
  var clouds = [];
  var citySpireCache = [];

  var nextChainIdx = 1;
  var lastSafeIdx = 0;
  var bombsDefused = 0;
  var scrollsEarned = 0;
  var senseCharges = 3;
  var senseTimer = 0;
  var zipCharges = 3;
  var zipRecharge = 0;
  var levelScore = 0;
  var decoyHits = 0;
  var levelComplete = false;
  var paused = false;

  // Intro Cinematic State (4 Acts: 0.0 - 7.8s)
  var introActive = true;
  var introTime = 0;
  var introDuration = 7.8;
  var introBoomPlayed = false;
  var introThwipPlayed = false;
  var introArches = [];
  var introEmbers = [];

  // Hero State
  var hero = {
    x: 160,
    y: 300,
    vx: 0,
    vy: 0,
    facing: 1,
    groundedShard: null,
    parachute: false,
    parachuteTarget: null,
    zipping: false,
    zipTarget: null,
    zipTimer: 0,
    scarf: [],
    squash: 0,
    hurtTimer: 0
  };

  var swing = {
    active: false,
    anchor: null,
    phi: 0,
    omega: 0,
    len: 180
  };

  var camera = { x: 0, y: 0 };
  var worldBounds = { minX: -120, maxX: 2800, cloudFloorY: 760 };

  // Input State
  var input = {
    joyX: 0,
    joyY: 0,
    joyActive: false,
    joyPointerId: null,
    aimAngle: -0.45,
    webHeld: false,
    webPointerId: null,
    keys: {}
  };

  function initBackdropProps() {
    stars = [];
    for (var i = 0; i < 95; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.82,
        r: 0.7 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.8
      });
    }
    clouds = [];
    for (var c = 0; c < 14; c++) {
      clouds.push({
        x: c * 280 + Math.random() * 90,
        yOffset: (Math.random() - 0.5) * 32,
        w: 150 + Math.random() * 140,
        h: 42 + Math.random() * 24,
        speed: 8 + Math.random() * 12
      });
    }
    citySpireCache = [];
    for (var s = 0; s < 36; s++) {
      citySpireCache.push({
        x: s * 130,
        w: 44 + (s * 29) % 48,
        h: 90 + (s * 67) % 190,
        spire: s % 3 === 0
      });
    }
  }

  function buildIntroArches(chain) {
    introArches = [];
    var nodes = chain.nodes;
    for (var i = 0; i < nodes.length - 1; i++) {
      introArches.push({
        aBook: nodes[i].bookIdx,
        bBook: nodes[i + 1].bookIdx,
        hue: (i * 44 + 28) % 360
      });
    }
    // Add decorative canonical background chords for rich 63,779-arc visual feel
    var extra = [
      [0, 18], [0, 42], [1, 57], [4, 39], [18, 41], [18, 57],
      [22, 39], [22, 42], [22, 44], [23, 57], [26, 65], [27, 45],
      [32, 39], [34, 44], [37, 42], [39, 65], [42, 65], [44, 59]
    ];
    for (var j = 0; j < extra.length; j++) {
      introArches.push({
        aBook: extra[j][0],
        bBook: extra[j][1],
        hue: (j * 23 + 185) % 360,
        ambient: true
      });
    }

    introEmbers = [];
    for (var e = 0; e < 42; e++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 120 + Math.random() * 260;
      introEmbers.push({
        ang: ang,
        spd: spd,
        r: 2 + Math.random() * 3.5,
        color: e % 3 === 0 ? '#fde68a' : (e % 3 === 1 ? '#f43f5e' : '#38bdf8')
      });
    }
  }

  function loadLevel(lvl, withIntro) {
    state.level = Math.max(1, Math.floor(Number(lvl) || 1));
    if (state.level > state.highestLevel) state.highestLevel = state.level;
    saveState();

    currentChain = DATA.getChainForLevel(state.level);
    shards = [];
    chainShards = [];
    patchedChords = [];
    bombs = [];
    particles = [];
    popups = [];
    nextChainIdx = 1;
    lastSafeIdx = 0;
    bombsDefused = 0;
    scrollsEarned = 0;
    senseCharges = 3;
    senseTimer = 0;
    zipCharges = 3;
    zipRecharge = 0;
    levelScore = 0;
    decoyHits = 0;
    levelComplete = false;
    swing.active = false;
    swing.anchor = null;

    var nodes = currentChain.nodes;
    var gapX = Math.max(230, Math.min(310, 275));
    var baseY = 340;

    // Place True Chain Shards
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var waveY = Math.sin(i * 1.15) * 95 - (i % 2 === 0 ? 15 : 55);
      var sx = 170 + i * gapX;
      var sy = baseY + waveY;
      var shardObj = {
        id: 'chain-' + i,
        chainIdx: i,
        isDecoy: false,
        ref: node.ref,
        bookIdx: node.bookIdx,
        text: node.text,
        linkInsight: node.linkInsight,
        x: sx,
        y: sy,
        baseY: sy,
        r: 34,
        w: 84,
        h: 110,
        patched: i === 0,
        bobPhase: i * 0.9,
        hue: (i * 44 + 28) % 360
      };
      shards.push(shardObj);
      chainShards.push(shardObj);
    }

    // Place Decoy Shards artfully between chain nodes
    var decoyOffset = (state.level * 3) % DECOY_POOL.length;
    for (var d = 0; d < nodes.length - 1; d++) {
      if (state.level === 1 && d % 2 === 1) continue; // gentler intro level
      var dec = DECOY_POOL[(decoyOffset + d) % DECOY_POOL.length];
      var midX = (chainShards[d].x + chainShards[d + 1].x) * 0.5 + (d % 2 === 0 ? 18 : -18);
      var altSign = d % 2 === 0 ? -1 : 1;
      var midY = ((chainShards[d].y + chainShards[d + 1].y) * 0.5) + altSign * 115;
      midY = Math.max(150, Math.min(470, midY));
      shards.push({
        id: 'decoy-' + d,
        chainIdx: -1,
        isDecoy: true,
        ref: dec.ref,
        bookIdx: dec.bookIdx,
        text: dec.text,
        decoyHint: dec.decoyHint,
        x: midX,
        y: midY,
        baseY: midY,
        r: 30,
        w: 74,
        h: 92,
        inspected: false,
        bobPhase: d * 1.4 + 0.5,
        hue: 350
      });
    }

    worldBounds.minX = -60;
    worldBounds.maxX = chainShards[chainShards.length - 1].x + 260;
    worldBounds.cloudFloorY = 665;

    // Position Hero on starting Shard 0
    var startShard = chainShards[0];
    hero.x = startShard.x;
    hero.y = startShard.y - startShard.r - 18;
    hero.vx = 0;
    hero.vy = 0;
    hero.facing = 1;
    hero.groundedShard = startShard;
    hero.parachute = false;
    hero.zipping = false;
    hero.scarf = [];
    for (var k = 0; k < 6; k++) {
      hero.scarf.push({ x: hero.x - k * 6, y: hero.y });
    }

    camera.x = hero.x - viewW * 0.34;
    camera.y = hero.y - viewH * 0.48;

    buildIntroArches(currentChain);

    if (withIntro) {
      startIntroCinematic();
    } else {
      introActive = false;
      els.introOverlay.hidden = true;
    }

    syncHud();
    syncLevelSelect();
    updateInsightPill(startShard);
  }

  function startIntroCinematic() {
    introActive = true;
    introTime = 0;
    introBoomPlayed = false;
    introThwipPlayed = false;
    els.introOverlay.hidden = false;
    els.introSub.textContent = t('intro1');
  }

  function skipIntroCinematic() {
    if (!introActive) return;
    introActive = false;
    els.introOverlay.hidden = true;
    var startShard = chainShards[0];
    if (startShard) {
      hero.x = startShard.x;
      hero.y = startShard.y - startShard.r - 18;
      hero.vx = 0;
      hero.vy = 0;
      hero.groundedShard = startShard;
    }
    playSfx('thwip');
  }

  // Insight Pill & HUD Sync
  function updateInsightPill(shard) {
    if (!currentChain) return;
    var nextTarget = chainShards[nextChainIdx];
    if (shard && !shard.isDecoy) {
      els.insightRef.textContent = shard.ref + (nextTarget ? (' \u2192 ' + nextTarget.ref) : '');
      els.insightText.textContent = shard.linkInsight || t('insightDefault');
    } else if (nextTarget) {
      els.insightRef.textContent = nextTarget.ref;
      els.insightText.textContent = t('insightDefault');
    }
  }

  function syncHud() {
    if (!currentChain) return;
    var totalLinks = Math.max(1, chainShards.length - 1);
    var patched = Math.max(0, nextChainIdx - 1);
    var pct = Math.round((patched / totalLinks) * 100);

    els.progressFill.style.width = pct + '%';
    els.progressKnob.style.left = pct + '%';
    els.progressBar.setAttribute('aria-valuenow', String(pct));
    els.levelLbl.textContent = t('levelPrefix') + ' ' + state.level;
    els.chainName.textContent = currentChain.title;

    els.valChords.textContent = patched + '/' + totalLinks;
    els.valBombs.textContent = String(bombsDefused);
    els.valScrolls.textContent = String(scrollsEarned);

    els.senseCount.textContent = String(senseCharges);
    els.zipCount.textContent = String(zipCharges);
    els.webmapCount.textContent = String(patched);
    els.senseBtn.classList.toggle('lit', senseTimer > 0);
  }

  // Target Selection in Aim Cone
  function findAimedTarget() {
    var maxRange = 470;
    var best = null;
    var bestScore = Infinity;
    var ax = Math.cos(input.aimAngle);
    var ay = Math.sin(input.aimAngle);

    // Check Distortion Bombs first (so player can wrap/defuse incoming threats)
    for (var b = 0; b < bombs.length; b++) {
      var bomb = bombs[b];
      if (bomb.defused) continue;
      var bdx = bomb.x - hero.x;
      var bdy = bomb.y - hero.y;
      var bDist = Math.hypot(bdx, bdy);
      if (bDist > 360 || bDist < 20) continue;
      var bDot = (bdx / bDist) * ax + (bdy / bDist) * ay;
      if (bDot > 0.42) {
        var bScore = bDist * (1.25 - bDot * 0.55);
        if (bScore < bestScore) {
          bestScore = bScore;
          best = { type: 'bomb', obj: bomb, dist: bDist };
        }
      }
    }
    if (best) return best;

    // Check Shards
    for (var i = 0; i < shards.length; i++) {
      var sh = shards[i];
      if (sh === hero.groundedShard) continue;
      var dx = sh.x - hero.x;
      var dy = sh.y - hero.y;
      var dist = Math.hypot(dx, dy);
      if (dist > maxRange || dist < 35) continue;
      var dot = (dx / dist) * ax + (dy / dist) * ay;
      if (dot < -0.15) continue;
      // Gentle priority bonus for valid chain shards in cone
      var bonus = sh.chainIdx === nextChainIdx ? 0.82 : 1.0;
      var score = dist * (1.35 - dot * 0.65) * bonus;
      if (score < bestScore) {
        bestScore = score;
        best = { type: 'shard', obj: sh, dist: dist };
      }
    }

    // Fallback: if nothing in tight cone, pick closest forward shard in range
    if (!best) {
      for (var j = 0; j < shards.length; j++) {
        var sh2 = shards[j];
        if (sh2 === hero.groundedShard) continue;
        var dx2 = sh2.x - hero.x;
        var dy2 = sh2.y - hero.y;
        var d2 = Math.hypot(dx2, dy2);
        if (d2 <= maxRange && d2 >= 35 && d2 < bestScore) {
          bestScore = d2;
          best = { type: 'shard', obj: sh2, dist: d2 };
        }
      }
    }
    return best;
  }

  function spawnParticles(x, y, color, count, speed) {
    var total = reducedMotion ? Math.min(4, count) : count;
    for (var i = 0; i < total; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = (speed || 160) * (0.35 + Math.random() * 0.75);
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 2 + Math.random() * 3.5,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
        color: color || '#fde68a'
      });
    }
  }

  function addPopup(x, y, text, color) {
    popups.push({
      x: x,
      y: y,
      text: text,
      color: color || '#fde68a',
      life: 1.15,
      maxLife: 1.15
    });
  }

  // Grapple / Web Action
  function beginWebAction() {
    if (introActive || paused || levelComplete) return;
    ensureAudio();
    input.webHeld = true;
    els.webBtn.classList.add('active');

    var target = findAimedTarget();
    if (!target) {
      playSfx('thwip');
      return;
    }

    if (target.type === 'bomb') {
      var bomb = target.obj;
      bomb.defused = true;
      bombsDefused += 1;
      state.totalBombsDefused += 1;
      levelScore += 75;
      if (senseCharges < 5) senseCharges += 1;
      playSfx('defuse');
      spawnParticles(bomb.x, bomb.y, '#67e8f9', 16, 210);
      addPopup(bomb.x, bomb.y - 16, '+75 🛡️', '#67e8f9');
      showToast(t('bombDefused'), 1900);
      syncHud();
      saveState();
      return;
    }

    var sh = target.obj;
    hero.groundedShard = null;
    hero.parachute = false;
    swing.active = true;
    swing.anchor = sh;
    var dx = hero.x - sh.x;
    var dy = hero.y - sh.y;
    swing.len = Math.max(85, Math.min(320, Math.hypot(dx, dy)));
    swing.phi = Math.atan2(dx, dy);
    // Project linear velocity onto pendulum tangent: t = (cos(phi), -sin(phi))
    var tangV = hero.vx * Math.cos(swing.phi) - hero.vy * Math.sin(swing.phi);
    // Give helpful initial swing kick if stationary on shard
    if (Math.abs(tangV) < 120) {
      tangV = (sh.x >= hero.x ? 1 : -1) * 240;
    }
    swing.omega = tangV / swing.len;
    playSfx('thwip');
    spawnParticles(sh.x, sh.y, '#e0f2fe', 7, 110);
  }

  function releaseWebAction() {
    input.webHeld = false;
    els.webBtn.classList.remove('active');
    if (!swing.active) return;

    var tangV = swing.omega * swing.len;
    hero.vx = tangV * Math.cos(swing.phi) * 1.16;
    hero.vy = -tangV * Math.sin(swing.phi) * 1.16 - 95;
    // Slight directional boost from joystick
    if (Math.abs(input.joyX) > 0.15 || Math.abs(input.joyY) > 0.15) {
      hero.vx += input.joyX * 130;
      hero.vy += input.joyY * 90;
    }
    swing.active = false;
    swing.anchor = null;
  }

  // Abilities: Sense, Zip, Web Map
  function triggerSense() {
    if (introActive || paused || levelComplete) return;
    if (senseCharges <= 0) {
      showToast(t('noSenseLeft'), 2000);
      return;
    }
    senseCharges -= 1;
    senseTimer = 6.5;
    playSfx('sense');
    var nextTarget = chainShards[nextChainIdx];
    if (nextTarget) {
      updateInsightPill(chainShards[nextChainIdx - 1] || chainShards[0]);
      els.insightPill.setAttribute('aria-expanded', 'true');
      showToast(nextTarget.ref + ' — ' + (nextTarget.linkInsight || ''), 2800);
    }
    syncHud();
  }

  function triggerZip() {
    if (introActive || paused || levelComplete) return;
    if (zipCharges <= 0) {
      showToast(t('noZipLeft'), 1800);
      return;
    }
    var target = findAimedTarget();
    var dest = (target && target.type === 'shard') ? target.obj : chainShards[nextChainIdx];
    if (!dest) return;

    zipCharges -= 1;
    swing.active = false;
    hero.groundedShard = null;
    hero.parachute = false;
    hero.zipping = true;
    hero.zipTarget = dest;
    hero.zipTimer = 0.28;
    playSfx('zip');
    spawnParticles(hero.x, hero.y, '#22d3ee', 12, 180);
    syncHud();
  }

  // Patching & Decoy Logic
  function patchChainShard(sh) {
    if (sh.patched) return;
    sh.patched = true;
    var prev = chainShards[nextChainIdx - 1];
    if (prev) {
      patchedChords.push({ a: prev, b: sh, hue: sh.hue, born: performance.now() });
    }
    lastSafeIdx = sh.chainIdx;
    nextChainIdx += 1;
    scrollsEarned += 1;
    state.totalScrolls += 1;
    levelScore += 100;
    playSfx('chime', sh.chainIdx);
    spawnParticles(sh.x, sh.y, '#fde68a', 20, 220);
    addPopup(sh.x, sh.y - 36, t('chordPatched') + ' +100', '#fde68a');
    updateInsightPill(sh);
    syncHud();
    saveState();

    if (nextChainIdx >= chainShards.length) {
      completeCurrentLevel();
    }
  }

  function completeCurrentLevel() {
    levelComplete = true;
    swing.active = false;
    input.webHeld = false;
    els.webBtn.classList.remove('active');
    state.completedLevels[state.level] = true;
    saveState();

    var masteredCount = Object.keys(state.completedLevels).length;
    var accuracyPct = Math.max(70, Math.round(100 - decoyHits * 6));
    if (typeof global.bdaReportProgress === 'function') {
      global.bdaReportProgress('scripture-web-swinger', masteredCount, 8, accuracyPct);
    }

    playSfx('victory');
    renderCircleDiagram(els.completeCanvas, 260, chainShards, true);

    els.completeMetrics.innerHTML =
      '<div class="sws-metric-pill"><span>' + t('chordsLbl') + '</span><strong>' + (chainShards.length - 1) + '/' + (chainShards.length - 1) + '</strong></div>' +
      '<div class="sws-metric-pill"><span>' + t('bombsLbl') + '</span><strong>' + bombsDefused + '</strong></div>' +
      '<div class="sws-metric-pill"><span>' + t('scrollsLbl') + '</span><strong>' + scrollsEarned + '</strong></div>';

    els.completeBackdrop.hidden = false;
  }

  function spawnBomb() {
    if (introActive || paused || levelComplete) return;
    var maxBombs = state.level <= 2 ? 2 : Math.min(5, 2 + Math.floor(state.level / 3));
    var activeCount = bombs.filter(function (b) { return !b.defused; }).length;
    if (activeCount >= maxBombs) return;

    var fromRight = Math.random() < 0.72;
    var sx = hero.x + (fromRight ? viewW * 0.62 : -viewW * 0.48);
    var sy = Math.max(110, Math.min(500, hero.y + (Math.random() - 0.5) * 220));
    var spd = 125 + Math.min(140, state.level * 10);
    bombs.push({
      x: sx,
      y: sy,
      vx: (fromRight ? -1 : 1) * spd,
      vy: (hero.y - sy) * 0.25,
      r: 17,
      spin: 0,
      defused: false
    });
  }

  var bombSpawnClock = 0;

  // Physics Step
  function stepPhysics(dt) {
    if (paused || levelComplete) return;

    // Intro progression
    if (introActive) {
      introTime += dt;
      if (introTime < 2.2) {
        els.introSub.textContent = t('intro1');
      } else if (introTime < 4.5) {
        els.introSub.textContent = t('intro2');
      } else if (introTime < 6.7) {
        els.introSub.textContent = t('intro3');
        if (!introBoomPlayed && introTime >= 4.75) {
          introBoomPlayed = true;
          playSfx('boom');
        }
      } else if (introTime < introDuration) {
        els.introSub.textContent = t('intro4');
        if (!introThwipPlayed) {
          introThwipPlayed = true;
          playSfx('thwip');
        }
      } else {
        skipIntroCinematic();
      }
      return;
    }

    // Keyboard steering integration
    var kx = (input.keys.ArrowRight || input.keys.KeyD ? 1 : 0) - (input.keys.ArrowLeft || input.keys.KeyA ? 1 : 0);
    var ky = (input.keys.ArrowDown || input.keys.KeyS ? 1 : 0) - (input.keys.ArrowUp || input.keys.KeyW ? 1 : 0);
    if (kx !== 0 || ky !== 0) {
      var kLen = Math.hypot(kx, ky);
      input.joyX = kx / kLen;
      input.joyY = ky / kLen;
      input.aimAngle = Math.atan2(input.joyY, input.joyX);
      updateJoystickVisual(input.joyX, input.joyY);
    } else if (!input.joyActive) {
      if (Math.abs(input.joyX) > 0.01 || Math.abs(input.joyY) > 0.01) {
        input.joyX *= 0.8;
        input.joyY *= 0.8;
        if (Math.hypot(input.joyX, input.joyY) < 0.03) {
          input.joyX = 0;
          input.joyY = 0;
        }
        updateJoystickVisual(input.joyX, input.joyY);
      }
    }

    // Ability timers
    if (senseTimer > 0) {
      senseTimer = Math.max(0, senseTimer - dt);
      if (senseTimer === 0) els.senseBtn.classList.remove('lit');
    }
    if (zipCharges < 3) {
      zipRecharge += dt;
      if (zipRecharge >= 9) {
        zipRecharge = 0;
        zipCharges += 1;
        syncHud();
      }
    }

    if (hero.hurtTimer > 0) hero.hurtTimer = Math.max(0, hero.hurtTimer - dt);

    // Floating shard bobbing
    var nowSec = performance.now() * 0.001;
    for (var s = 0; s < shards.length; s++) {
      shards[s].y = shards[s].baseY + Math.sin(nowSec * 1.7 + shards[s].bobPhase) * 6;
    }

    // Zip Dash
    if (hero.zipping && hero.zipTarget) {
      hero.zipTimer -= dt;
      var zt = hero.zipTarget;
      var tx = zt.x;
      var ty = zt.y - zt.r - 18;
      hero.x += (tx - hero.x) * Math.min(1, dt * 15);
      hero.y += (ty - hero.y) * Math.min(1, dt * 15);
      if (hero.zipTimer <= 0 || Math.hypot(tx - hero.x, ty - hero.y) < 18) {
        hero.zipping = false;
        hero.x = tx;
        hero.y = ty;
        hero.vx = 0;
        hero.vy = 0;
        if (zt.isDecoy) {
          decoyHits += 1;
          hero.vy = -340;
          playSfx('bounce');
          showToast(t('decoyBounce') + ' ' + zt.decoyHint, 3200);
        } else {
          hero.groundedShard = zt;
          if (zt.chainIdx === nextChainIdx) patchChainShard(zt);
        }
      }
    } else if (hero.parachute && hero.parachuteTarget) {
      var pt = hero.parachuteTarget;
      var ptx = pt.x;
      var pty = pt.y - pt.r - 18;
      hero.x += (ptx - hero.x) * Math.min(1, dt * 4.5);
      hero.y += (pty - hero.y) * Math.min(1, dt * 4.5);
      if (Math.hypot(ptx - hero.x, pty - hero.y) < 16) {
        hero.parachute = false;
        hero.groundedShard = pt;
        hero.vx = 0;
        hero.vy = 0;
      }
    } else if (swing.active && swing.anchor) {
      // Real Pendulum Swing Physics
      var anc = swing.anchor;
      var pump = input.joyX * 4.8;
      var alpha = -(GRAVITY / swing.len) * Math.sin(swing.phi) + pump;
      swing.omega = (swing.omega + alpha * dt) * 0.996;
      // Gentle rope reel-in when below anchor to keep arc buoyant
      if (swing.len > 140 && Math.abs(swing.phi) < 0.9) {
        swing.len -= 28 * dt;
      }
      swing.phi += swing.omega * dt;
      // Prevent looping upside-down awkwardly; gently damp near horizontal-top
      if (swing.phi > 2.35) { swing.phi = 2.35; swing.omega *= -0.45; }
      if (swing.phi < -2.35) { swing.phi = -2.35; swing.omega *= -0.45; }

      hero.x = anc.x + Math.sin(swing.phi) * swing.len;
      hero.y = anc.y + Math.cos(swing.phi) * swing.len;
      hero.vx = swing.omega * swing.len * Math.cos(swing.phi);
      hero.vy = -swing.omega * swing.len * Math.sin(swing.phi);
      if (Math.abs(hero.vx) > 15) hero.facing = hero.vx >= 0 ? 1 : -1;
    } else if (hero.groundedShard) {
      var gs = hero.groundedShard;
      hero.x = gs.x;
      hero.y = gs.y - gs.r - 18;
      hero.vx = 0;
      hero.vy = 0;
      if (Math.abs(input.joyX) > 0.25) hero.facing = input.joyX > 0 ? 1 : -1;
    } else {
      // Airborne Ballistic Flight
      hero.vy += GRAVITY * dt;
      if (Math.abs(input.joyX) > 0.15) {
        hero.vx += input.joyX * 260 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
      }
      hero.vx *= 0.995;
      hero.x += hero.vx * dt;
      hero.y += hero.vy * dt;
    }

    // Clamp horizontal bounds gently
    if (hero.x < worldBounds.minX) { hero.x = worldBounds.minX; hero.vx = Math.abs(hero.vx) * 0.5; }
    if (hero.x > worldBounds.maxX) { hero.x = worldBounds.maxX; hero.vx = -Math.abs(hero.vx) * 0.5; }

    // Shard Interactions (Patching & Landing & Decoy Bounce)
    if (!hero.parachute && !hero.zipping) {
      for (var i = 0; i < shards.length; i++) {
        var sh = shards[i];
        if (sh === hero.groundedShard) continue;
        var dist = Math.hypot(hero.x - sh.x, hero.y - sh.y);

        // Next valid chain shard patches cleanly on close swing-by OR landing!
        if (!sh.isDecoy && sh.chainIdx === nextChainIdx && dist < sh.r + 30) {
          patchChainShard(sh);
          if (!swing.active && hero.vy >= -40) {
            hero.groundedShard = sh;
            hero.vx = 0;
            hero.vy = 0;
          }
          break;
        }

        // Landing on top of any non-target shard
        if (!swing.active && hero.vy > 0 && Math.abs(hero.x - sh.x) < sh.r + 16 &&
            hero.y >= sh.y - sh.r - 24 && hero.y <= sh.y - sh.r + 20) {
          if (sh.isDecoy) {
            decoyHits += 1;
            sh.inspected = true;
            hero.vy = -440;
            hero.vx = (hero.x < sh.x ? -1 : 1) * 140;
            playSfx('bounce');
            spawnParticles(sh.x, sh.y - sh.r, '#fb7185', 10, 140);
            showToast(t('decoyBounce') + ' ' + sh.decoyHint, 3400);
          } else {
            hero.groundedShard = sh;
            hero.x = sh.x;
            hero.y = sh.y - sh.r - 18;
            hero.vx = 0;
            hero.vy = 0;
          }
          break;
        }
      }
    }

    // Cloud Floor Silk-Parachute Rescue
    if (hero.y > worldBounds.cloudFloorY && !hero.parachute) {
      swing.active = false;
      swing.anchor = null;
      hero.parachute = true;
      hero.parachuteTarget = chainShards[lastSafeIdx] || chainShards[0];
      playSfx('rescue');
      showToast(t('rescueMsg'), 2300);
    }

    // Bombs Update
    bombSpawnClock += dt;
    var spawnInterval = Math.max(2.8, 6.2 - state.level * 0.25);
    if (bombSpawnClock >= spawnInterval) {
      bombSpawnClock = 0;
      spawnBomb();
    }

    for (var b = bombs.length - 1; b >= 0; b--) {
      var bm = bombs[b];
      if (bm.defused) {
        bombs.splice(b, 1);
        continue;
      }
      bm.x += bm.vx * dt;
      bm.y += bm.vy * dt;
      bm.spin += dt * 4;
      if (Math.hypot(bm.x - hero.x, bm.y - hero.y) < bm.r + 20 && hero.hurtTimer <= 0) {
        bm.defused = true;
        hero.hurtTimer = 1.0;
        if (swing.active) {
          swing.active = false;
          swing.anchor = null;
        }
        hero.groundedShard = null;
        hero.vy = -250;
        hero.vx = (hero.x < bm.x ? -1 : 1) * 190;
        playSfx('boom');
        spawnParticles(bm.x, bm.y, '#f43f5e', 14, 190);
        showToast(t('bombHit'), 2000);
      } else if (Math.abs(bm.x - hero.x) > viewW * 1.4) {
        bombs.splice(b, 1);
      }
    }

    // Dynamic Flowing Scarf Chain
    if (hero.scarf.length) {
      hero.scarf[0].x = hero.x - hero.facing * 5;
      hero.scarf[0].y = hero.y - 10;
      for (var k = 1; k < hero.scarf.length; k++) {
        var prevK = hero.scarf[k - 1];
        var curK = hero.scarf[k];
        var sdx = curK.x - prevK.x;
        var sdy = curK.y - prevK.y;
        var sDist = Math.hypot(sdx, sdy) || 1;
        var seg = 7;
        curK.x = prevK.x + (sdx / sDist) * seg - hero.facing * 0.8;
        curK.y = prevK.y + (sdy / sDist) * seg + 0.5;
      }
    }

    // Particles & Popups
    for (var p = particles.length - 1; p >= 0; p--) {
      var ptc = particles[p];
      ptc.x += ptc.vx * dt;
      ptc.y += ptc.vy * dt;
      ptc.vy += 220 * dt;
      ptc.life -= dt;
      if (ptc.life <= 0) particles.splice(p, 1);
    }
    for (var u = popups.length - 1; u >= 0; u--) {
      var pop = popups[u];
      pop.y -= 36 * dt;
      pop.life -= dt;
      if (pop.life <= 0) popups.splice(u, 1);
    }

    // Smooth Camera Follow
    var targetCamX = hero.x - viewW * 0.36;
    var targetCamY = hero.y - viewH * 0.46;
    targetCamX = Math.max(-140, Math.min(worldBounds.maxX - viewW * 0.75, targetCamX));
    targetCamY = Math.max(-120, Math.min(220, targetCamY));
    camera.x += (targetCamX - camera.x) * Math.min(1, dt * 6.5);
    camera.y += (targetCamY - camera.y) * Math.min(1, dt * 5.2);
  }

  // Rendering Helpers
  function getSkyPalette() {
    var season = global.BDA_SEASON_ENGINE ? global.BDA_SEASON_ENGINE.getActiveSeason() : null;
    var isLight = state.theme === 'light';
    var accent = season ? season.accent : '#1E3A8A';
    var gold = season ? season.gold : '#D4AF37';
    var ribbon = season ? season.ribbon : '#0F766E';
    return {
      isLight: isLight,
      top: isLight ? '#1e3a5f' : '#050814',
      mid: isLight ? '#3b6998' : accent,
      horizon: isLight ? '#d8e6f3' : '#0f172a',
      accent: accent,
      gold: gold,
      ribbon: ribbon
    };
  }

  function renderWorldAndGlow() {
    var pal = getSkyPalette();
    var nowSec = performance.now() * 0.001;

    wCtx.save();
    wCtx.scale(dpr, dpr);
    gCtx.save();
    gCtx.scale(dpr, dpr);
    fCtx.save();
    fCtx.scale(dpr, dpr);

    gCtx.clearRect(0, 0, viewW, viewH);
    fCtx.clearRect(0, 0, viewW, viewH);

    // 1. Sky Gradient + Liturgical Aurora Tint
    var skyGrad = wCtx.createLinearGradient(0, 0, 0, viewH);
    skyGrad.addColorStop(0, pal.top);
    skyGrad.addColorStop(0.55, pal.mid);
    skyGrad.addColorStop(1, pal.horizon);
    wCtx.fillStyle = skyGrad;
    wCtx.fillRect(0, 0, viewW, viewH);

    // Subtle Nebula Glow
    var neb = gCtx.createRadialGradient(viewW * 0.52, viewH * 0.34, 20, viewW * 0.52, viewH * 0.34, Math.max(viewW, viewH) * 0.55);
    neb.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
    neb.addColorStop(0.5, 'rgba(197, 160, 89, 0.08)');
    neb.addColorStop(1, 'rgba(0,0,0,0)');
    gCtx.fillStyle = neb;
    gCtx.fillRect(0, 0, viewW, viewH);

    // Stars
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var tw = 0.45 + 0.55 * Math.sin(nowSec * st.speed + st.phase);
      wCtx.fillStyle = 'rgba(255, 250, 230, ' + (pal.isLight ? tw * 0.35 : tw * 0.85) + ')';
      wCtx.beginPath();
      wCtx.arc(st.x * viewW, st.y * viewH, st.r, 0, Math.PI * 2);
      wCtx.fill();
    }

    // 2. If 4-Act Opening Cinematic is running, render the cinematic sequence!
    if (introActive) {
      renderIntroCinematic(pal, nowSec);
      wCtx.restore();
      gCtx.restore();
      fCtx.restore();
      return;
    }

    // 3. Distant 2.5D Citadel Skyline Silhouette Parallax
    wCtx.fillStyle = pal.isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(5, 8, 20, 0.65)';
    for (var s = 0; s < citySpireCache.length; s++) {
      var sp = citySpireCache[s];
      var sx = ((sp.x - camera.x * 0.22) % (viewW + 400) + (viewW + 400)) % (viewW + 400) - 120;
      var sy = viewH - sp.h * 0.72;
      wCtx.fillRect(sx, sy, sp.w, sp.h);
      if (sp.spire) {
        wCtx.beginPath();
        wCtx.moveTo(sx, sy);
        wCtx.lineTo(sx + sp.w * 0.5, sy - 34);
        wCtx.lineTo(sx + sp.w, sy);
        wCtx.closePath();
        wCtx.fill();
      }
    }

    // Camera Transform for World Objects
    wCtx.save();
    wCtx.translate(-camera.x, -camera.y);
    gCtx.save();
    gCtx.translate(-camera.x, -camera.y);
    fCtx.save();
    fCtx.translate(-camera.x, -camera.y);

    // Cloud Rescue Floor
    var cloudY = worldBounds.cloudFloorY;
    for (var cl = 0; cl < clouds.length; cl++) {
      var cObj = clouds[cl];
      var cx = cObj.x + ((nowSec * cObj.speed) % 400);
      var cy = cloudY + cObj.yOffset;
      wCtx.fillStyle = pal.isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(226, 232, 240, 0.22)';
      wCtx.beginPath();
      wCtx.ellipse(cx, cy, cObj.w * 0.5, cObj.h * 0.5, 0, 0, Math.PI * 2);
      wCtx.fill();
    }

    // 4. Patched Cross-Reference Chords (Luminous Rainbow Arcs!)
    for (var ch = 0; ch < patchedChords.length; ch++) {
      var chord = patchedChords[ch];
      var mx = (chord.a.x + chord.b.x) * 0.5;
      var my = Math.min(chord.a.y, chord.b.y) - 95;
      gCtx.strokeStyle = 'hsla(' + chord.hue + ', 92%, 64%, 0.78)';
      gCtx.lineWidth = 4;
      gCtx.beginPath();
      gCtx.moveTo(chord.a.x, chord.a.y - 10);
      gCtx.quadraticCurveTo(mx, my, chord.b.x, chord.b.y - 10);
      gCtx.stroke();

      wCtx.strokeStyle = '#ffffff';
      wCtx.lineWidth = 1.4;
      wCtx.beginPath();
      wCtx.moveTo(chord.a.x, chord.a.y - 10);
      wCtx.quadraticCurveTo(mx, my, chord.b.x, chord.b.y - 10);
      wCtx.stroke();
    }

    // Sense Guiding Laser to Next True Shard
    var trueTarget = chainShards[nextChainIdx];
    if (senseTimer > 0 && trueTarget) {
      gCtx.save();
      gCtx.setLineDash([8, 8]);
      gCtx.strokeStyle = 'rgba(253, 230, 138, 0.85)';
      gCtx.lineWidth = 3;
      gCtx.beginPath();
      gCtx.moveTo(hero.x, hero.y);
      gCtx.lineTo(trueTarget.x, trueTarget.y);
      gCtx.stroke();
      gCtx.restore();
    }

    // 5. Render 2.5D Scripture Shard Citadel Towers
    var aimed = findAimedTarget();
    for (var k = 0; k < shards.length; k++) {
      var sh = shards[k];
      var isTarget = !sh.isDecoy && sh.chainIdx === nextChainIdx;
      var isAimed = aimed && aimed.type === 'shard' && aimed.obj === sh;
      drawShardTower(sh, isTarget, isAimed, nowSec);
    }

    // 6. Distortion Bombs
    for (var b = 0; b < bombs.length; b++) {
      var bm = bombs[b];
      if (bm.defused) continue;
      var isBombAimed = aimed && aimed.type === 'bomb' && aimed.obj === bm;
      drawDistortionBomb(bm, isBombAimed);
    }

    // 7. Aim Reticle & Active Silk Web Tether
    if (aimed && !swing.active) {
      var aObj = aimed.obj;
      gCtx.strokeStyle = aimed.type === 'bomb' ? '#f43f5e' : '#22d3ee';
      gCtx.lineWidth = 2.4;
      gCtx.beginPath();
      gCtx.arc(aObj.x, aObj.y, (aObj.r || 24) + 12 + Math.sin(nowSec * 8) * 2.5, 0, Math.PI * 2);
      gCtx.stroke();

      wCtx.save();
      wCtx.setLineDash([5, 6]);
      wCtx.strokeStyle = 'rgba(103, 232, 249, 0.48)';
      wCtx.lineWidth = 1.6;
      wCtx.beginPath();
      wCtx.moveTo(hero.x, hero.y - 6);
      wCtx.lineTo(aObj.x, aObj.y);
      wCtx.stroke();
      wCtx.restore();
    }

    if (swing.active && swing.anchor) {
      gCtx.strokeStyle = 'rgba(103, 232, 249, 0.72)';
      gCtx.lineWidth = 4.5;
      gCtx.beginPath();
      gCtx.moveTo(hero.x + hero.facing * 5, hero.y - 6);
      gCtx.lineTo(swing.anchor.x, swing.anchor.y);
      gCtx.stroke();

      wCtx.strokeStyle = '#ffffff';
      wCtx.lineWidth = 2;
      wCtx.beginPath();
      wCtx.moveTo(hero.x + hero.facing * 5, hero.y - 6);
      wCtx.lineTo(swing.anchor.x, swing.anchor.y);
      wCtx.stroke();
    }

    // 8. Berean Web-Weaver Hero
    drawBereanHero(hero.x, hero.y, hero.facing, swing.active, hero.parachute);

    // 9. FX Particles & Floating Popups
    for (var p = 0; p < particles.length; p++) {
      var pt = particles[p];
      fCtx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      fCtx.fillStyle = pt.color;
      fCtx.beginPath();
      fCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.globalAlpha = 1;

    for (var u = 0; u < popups.length; u++) {
      var pop = popups[u];
      fCtx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
      fCtx.font = '800 14px Inter, sans-serif';
      fCtx.textAlign = 'center';
      fCtx.fillStyle = pop.color;
      fCtx.fillText(pop.text, pop.x, pop.y);
    }
    fCtx.globalAlpha = 1;

    wCtx.restore();
    gCtx.restore();
    fCtx.restore();

    wCtx.restore();
    gCtx.restore();
    fCtx.restore();
  }

  function easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function renderIntroCinematic(pal, nowSec) {
    var cx = viewW * 0.5;
    var cy = viewH * 0.45;
    var radius = Math.min(viewW, viewH) * 0.27;
    var baseLineW = Math.min(viewW * 0.82, 760);
    var baseY = viewH * 0.62;

    // Morph parameter: 0 = straight horizontal baseline (Act I), 1 = 360° circle (Act II)
    var morph = 0;
    if (introTime >= 2.2) {
      morph = easeInOutCubic(Math.min(1, (introTime - 2.2) / 1.9));
    }

    // Shatter parameter in Act III (4.5s - 6.7s)
    var shatter = 0;
    if (introTime >= 4.7) {
      shatter = easeInOutCubic(Math.min(1, (introTime - 4.7) / 1.4));
    }

    function bookPos(bookIdx, explodeAmt) {
      var u = bookIdx / 65;
      var lx = cx - baseLineW * 0.5 + u * baseLineW;
      var ly = baseY;

      var ang = -Math.PI * 0.5 + u * Math.PI * 2;
      var rx = cx + Math.cos(ang) * radius;
      var ry = cy + Math.sin(ang) * radius;

      var px = lx + (rx - lx) * morph;
      var py = ly + (ry - ly) * morph;
      if (explodeAmt > 0) {
        px += Math.cos(ang) * explodeAmt * 185;
        py += Math.sin(ang) * explodeAmt * 145;
      }
      return { x: px, y: py, ang: ang };
    }

    // Draw 66-book baseline / circle ticks
    wCtx.save();
    wCtx.globalAlpha = Math.max(0.25, 1 - shatter * 0.75);
    for (var b = 0; b < 66; b++) {
      var pt = bookPos(b, shatter);
      wCtx.fillStyle = b < 39 ? '#fbbf24' : '#38bdf8';
      wCtx.fillRect(pt.x - 1.5, pt.y - 3, 3, 6);
    }

    // Key canonical markers
    var markers = [0, 18, 22, 39, 44, 65];
    wCtx.font = '700 11px Inter, sans-serif';
    wCtx.textAlign = 'center';
    for (var m = 0; m < markers.length; m++) {
      var mp = bookPos(markers[m], shatter);
      wCtx.fillStyle = '#fde68a';
      wCtx.fillText(BOOKS_66[markers[m]], mp.x, mp.y - 10);
    }
    wCtx.restore();

    // Draw Cross-Reference Arches / Circular Chords
    var revealProgress = Math.min(1, introTime / 1.85);
    var totalArches = Math.ceil(introArches.length * revealProgress);
    for (var a = 0; a < totalArches; a++) {
      var arc = introArches[a];
      var p1 = bookPos(arc.aBook, shatter);
      var p2 = bookPos(arc.bBook, shatter);
      var span = Math.abs(arc.bBook - arc.aBook) / 65;

      // In Act I (morph=0), curve arches smoothly upward above baseline; in Act II (morph=1), pull inward into center chords!
      var flatCtrlX = (p1.x + p2.x) * 0.5;
      var flatCtrlY = baseY - (40 + span * radius * 1.45);
      var circCtrlX = cx * 0.68 + ((p1.x + p2.x) * 0.5) * 0.32;
      var circCtrlY = cy * 0.68 + ((p1.y + p2.y) * 0.5) * 0.32;
      var ctrlX = flatCtrlX + (circCtrlX - flatCtrlX) * morph;
      var ctrlY = flatCtrlY + (circCtrlY - flatCtrlY) * morph;

      var alpha = (arc.ambient ? 0.38 : 0.88) * Math.max(0, 1 - shatter * 1.15);
      if (alpha <= 0.02) continue;

      gCtx.strokeStyle = 'hsla(' + arc.hue + ', 92%, 62%, ' + alpha + ')';
      gCtx.lineWidth = arc.ambient ? 1.5 : 3;
      gCtx.beginPath();
      gCtx.moveTo(p1.x, p1.y);
      gCtx.quadraticCurveTo(ctrlX, ctrlY, p2.x, p2.y);
      gCtx.stroke();
    }

    // Act III: Incoming Distortion Bombs & Radial Shatter Shockwave
    if (introTime >= 4.35 && introTime < 6.7) {
      if (introTime < 4.85) {
        var fly = (introTime - 4.35) / 0.5;
        var bx = viewW * 0.92 + (cx - viewW * 0.92) * fly;
        var by = viewH * 0.14 + (cy - viewH * 0.14) * fly;
        drawDistortionBomb({ x: bx, y: by, r: 22, spin: nowSec * 9 }, true);
      } else {
        var boomT = (introTime - 4.85) / 1.8;
        if (!reducedMotion) {
          fCtx.strokeStyle = 'rgba(244, 63, 94, ' + Math.max(0, 1 - boomT) + ')';
          fCtx.lineWidth = 6 * (1 - boomT * 0.6);
          fCtx.beginPath();
          fCtx.arc(cx, cy, boomT * radius * 2.2, 0, Math.PI * 2);
          fCtx.stroke();

          for (var e = 0; e < introEmbers.length; e++) {
            var em = introEmbers[e];
            var ex = cx + Math.cos(em.ang) * em.spd * boomT;
            var ey = cy + Math.sin(em.ang) * em.spd * boomT;
            fCtx.globalAlpha = Math.max(0, 1 - boomT);
            fCtx.fillStyle = em.color;
            fCtx.beginPath();
            fCtx.arc(ex, ey, em.r, 0, Math.PI * 2);
            fCtx.fill();
          }
          fCtx.globalAlpha = 1;
        }
      }
    }

    // Act IV: Berean Web-Weaver Hero leaps in with twin silk webs onto starting shard!
    if (introTime >= 6.45) {
      var act4 = easeInOutCubic(Math.min(1, (introTime - 6.45) / 1.25));
      var hx = viewW * 0.12 + (cx - viewW * 0.12) * act4;
      var hy = viewH * 0.18 + (cy + 30 - viewH * 0.18) * act4 - Math.sin(act4 * Math.PI) * 90;

      // Starting Shard landing spot
      drawShardTower({
        ref: currentChain.nodes[0].ref,
        x: cx,
        y: cy + 70,
        r: 34,
        w: 84,
        h: 110,
        patched: true,
        isDecoy: false
      }, false, false, nowSec);

      // Twin silk web trails
      wCtx.strokeStyle = '#e0f2fe';
      wCtx.lineWidth = 2.4;
      wCtx.beginPath();
      wCtx.moveTo(hx, hy - 8);
      wCtx.lineTo(cx, cy + 38);
      wCtx.stroke();

      drawBereanHero(hx, hy, 1, act4 < 0.85, false);
    }
  }

  function drawShardTower(sh, isTarget, isAimed, nowSec) {
    var x = sh.x;
    var y = sh.y;
    var w = sh.w || 78;
    var h = sh.h || 100;

    // 2.5D Citadel Tower Column
    var colGrad = wCtx.createLinearGradient(x - w * 0.5, y, x + w * 0.5, y);
    if (sh.isDecoy) {
      colGrad.addColorStop(0, sh.inspected ? '#334155' : '#4c1d95');
      colGrad.addColorStop(0.5, sh.inspected ? '#475569' : '#6d28d9');
      colGrad.addColorStop(1, '#1e1b4b');
    } else if (sh.patched) {
      colGrad.addColorStop(0, '#92400e');
      colGrad.addColorStop(0.5, '#d97706');
      colGrad.addColorStop(1, '#78350f');
    } else {
      colGrad.addColorStop(0, '#0f172a');
      colGrad.addColorStop(0.5, '#1e3a8a');
      colGrad.addColorStop(1, '#091124');
    }

    wCtx.fillStyle = colGrad;
    wCtx.beginPath();
    wCtx.roundRect(x - w * 0.42, y - 16, w * 0.84, h, 10);
    wCtx.fill();

    // 2.5D Top Platform / Isometric Crystal Cap
    wCtx.fillStyle = sh.patched ? '#fde68a' : (sh.isDecoy ? '#c4b5fd' : '#38bdf8');
    wCtx.beginPath();
    wCtx.ellipse(x, y - 16, w * 0.48, 13, 0, 0, Math.PI * 2);
    wCtx.fill();
    wCtx.strokeStyle = '#0f172a';
    wCtx.lineWidth = 2;
    wCtx.stroke();

    // Glowing Beacon Halo for True Next Target or Aimed Target
    if (isTarget || isAimed || sh.patched) {
      var glowColor = isTarget
        ? 'rgba(253, 230, 138, ' + (senseTimer > 0 ? (0.55 + 0.35 * Math.sin(nowSec * 7)) : 0.35) + ')'
        : (isAimed ? 'rgba(34, 211, 238, 0.5)' : 'rgba(245, 158, 11, 0.25)');
      gCtx.strokeStyle = glowColor;
      gCtx.lineWidth = isTarget && senseTimer > 0 ? 5 : 3;
      gCtx.beginPath();
      gCtx.arc(x, y - 10, sh.r + 10, 0, Math.PI * 2);
      gCtx.stroke();
    }

    // Crisp Verse Reference Plaque
    wCtx.fillStyle = 'rgba(7, 11, 24, 0.88)';
    wCtx.beginPath();
    wCtx.roundRect(x - 42, y + 6, 84, 24, 7);
    wCtx.fill();
    wCtx.strokeStyle = sh.patched ? '#fde68a' : (sh.isDecoy ? '#a78bfa' : '#22d3ee');
    wCtx.lineWidth = 1.4;
    wCtx.stroke();

    wCtx.fillStyle = sh.patched ? '#fde68a' : '#f8fafc';
    wCtx.font = '800 11.5px Inter, sans-serif';
    wCtx.textAlign = 'center';
    wCtx.textBaseline = 'middle';
    wCtx.fillText(sh.ref, x, y + 18);
  }

  function drawDistortionBomb(bm, isAimed) {
    wCtx.save();
    wCtx.translate(bm.x, bm.y);
    wCtx.rotate(bm.spin);

    // Crimson-Violet Spikes
    wCtx.fillStyle = '#be123c';
    for (var sp = 0; sp < 8; sp++) {
      var a = (sp / 8) * Math.PI * 2;
      wCtx.beginPath();
      wCtx.moveTo(Math.cos(a - 0.18) * (bm.r * 0.72), Math.sin(a - 0.18) * (bm.r * 0.72));
      wCtx.lineTo(Math.cos(a) * (bm.r + 7), Math.sin(a) * (bm.r + 7));
      wCtx.lineTo(Math.cos(a + 0.18) * (bm.r * 0.72), Math.sin(a + 0.18) * (bm.r * 0.72));
      wCtx.closePath();
      wCtx.fill();
    }

    var grad = wCtx.createRadialGradient(-4, -4, 3, 0, 0, bm.r);
    grad.addColorStop(0, '#fda4af');
    grad.addColorStop(0.45, '#e11d48');
    grad.addColorStop(1, '#4c0519');
    wCtx.fillStyle = grad;
    wCtx.beginPath();
    wCtx.arc(0, 0, bm.r, 0, Math.PI * 2);
    wCtx.fill();

    if (isAimed) {
      wCtx.strokeStyle = '#67e8f9';
      wCtx.lineWidth = 2.5;
      wCtx.beginPath();
      wCtx.arc(0, 0, bm.r + 9, 0, Math.PI * 2);
      wCtx.stroke();
    }
    wCtx.restore();
  }

  function drawBereanHero(x, y, facing, swinging, parachute) {
    // Silk Parachute Canopy when rescuing
    if (parachute) {
      wCtx.strokeStyle = '#e0f2fe';
      wCtx.lineWidth = 1.6;
      wCtx.beginPath();
      wCtx.moveTo(x, y - 8);
      wCtx.lineTo(x - 24, y - 42);
      wCtx.moveTo(x, y - 8);
      wCtx.lineTo(x + 24, y - 42);
      wCtx.stroke();

      wCtx.fillStyle = '#fde68a';
      wCtx.beginPath();
      wCtx.arc(x, y - 42, 26, Math.PI, 0);
      wCtx.closePath();
      wCtx.fill();
      wCtx.strokeStyle = '#ffffff';
      wCtx.stroke();
    }

    // Dynamic Flowing Scarf
    if (hero.scarf.length > 1 && !introActive) {
      wCtx.strokeStyle = '#fde68a';
      wCtx.lineWidth = 4.5;
      wCtx.lineCap = 'round';
      wCtx.lineJoin = 'round';
      wCtx.beginPath();
      wCtx.moveTo(hero.scarf[0].x, hero.scarf[0].y);
      for (var k = 1; k < hero.scarf.length; k++) {
        wCtx.lineTo(hero.scarf[k].x, hero.scarf[k].y);
      }
      wCtx.stroke();
    }

    wCtx.save();
    wCtx.translate(x, y);
    var tilt = swinging ? Math.max(-0.55, Math.min(0.55, swing.omega * 0.28)) : (hero.vx * 0.0007);
    wCtx.rotate(tilt);
    wCtx.scale(facing, 1);

    // Legs (Crimson & Royal Blue)
    wCtx.strokeStyle = '#1d4ed8';
    wCtx.lineWidth = 6.5;
    wCtx.lineCap = 'round';
    wCtx.beginPath();
    wCtx.moveTo(-4, 6);
    wCtx.lineTo(swinging ? -12 : -7, swinging ? 18 : 20);
    wCtx.moveTo(4, 6);
    wCtx.lineTo(swinging ? 12 : 7, swinging ? 14 : 20);
    wCtx.stroke();

    // Crimson Boots
    wCtx.strokeStyle = '#dc2626';
    wCtx.lineWidth = 7;
    wCtx.beginPath();
    wCtx.moveTo(swinging ? -12 : -7, swinging ? 18 : 20);
    wCtx.lineTo(swinging ? -15 : -8, 24);
    wCtx.moveTo(swinging ? 12 : 7, swinging ? 14 : 20);
    wCtx.lineTo(swinging ? 16 : 9, 24);
    wCtx.stroke();

    // Royal-Blue & Crimson Suit Torso
    wCtx.fillStyle = '#1d4ed8';
    wCtx.beginPath();
    wCtx.roundRect(-9, -9, 18, 18, 6);
    wCtx.fill();

    wCtx.fillStyle = '#dc2626';
    wCtx.beginPath();
    wCtx.moveTo(-8, -9);
    wCtx.lineTo(8, -9);
    wCtx.lineTo(5, 4);
    wCtx.lineTo(-5, 4);
    wCtx.closePath();
    wCtx.fill();

    // Articulated Web-Shooting Arm
    wCtx.strokeStyle = '#dc2626';
    wCtx.lineWidth = 5.5;
    wCtx.beginPath();
    wCtx.moveTo(4, -5);
    wCtx.lineTo(swinging ? 15 : 13, swinging ? -16 : -2);
    wCtx.moveTo(-5, -5);
    wCtx.lineTo(-13, 3);
    wCtx.stroke();

    // Crimson Mask Head with Web Pattern
    wCtx.fillStyle = '#dc2626';
    wCtx.beginPath();
    wCtx.arc(0, -17, 11.5, 0, Math.PI * 2);
    wCtx.fill();
    wCtx.strokeStyle = '#0f172a';
    wCtx.lineWidth = 1.8;
    wCtx.stroke();

    // Expressive White Eye Lenses
    wCtx.fillStyle = '#ffffff';
    wCtx.beginPath();
    wCtx.moveTo(-4, -18);
    wCtx.quadraticCurveTo(-1, -22, 2, -16);
    wCtx.quadraticCurveTo(-1, -14, -4, -18);
    wCtx.fill();

    wCtx.beginPath();
    wCtx.moveTo(3, -16);
    wCtx.quadraticCurveTo(7, -23, 10, -17);
    wCtx.quadraticCurveTo(7, -13, 3, -16);
    wCtx.fill();

    wCtx.restore();
  }

  // Circular 66-Book Diagram Renderer (used in Web Map Modal & Level Complete Modal)
  function renderCircleDiagram(canvas, size, nodes, showAll) {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    var cx = size * 0.5;
    var cy = size * 0.5;
    var r = size * 0.39;

    // Outer 66-book ring
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    for (var b = 0; b < 66; b++) {
      var ang = -Math.PI * 0.5 + (b / 65) * Math.PI * 2;
      var x1 = cx + Math.cos(ang) * (r - 4);
      var y1 = cy + Math.sin(ang) * (r - 4);
      var x2 = cx + Math.cos(ang) * (r + 4);
      var y2 = cy + Math.sin(ang) * (r + 4);
      ctx.strokeStyle = b < 39 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Chords between consecutive chain nodes
    for (var i = 0; i < nodes.length - 1; i++) {
      var n1 = nodes[i];
      var n2 = nodes[i + 1];
      var a1 = -Math.PI * 0.5 + (n1.bookIdx / 65) * Math.PI * 2;
      var a2 = -Math.PI * 0.5 + (n2.bookIdx / 65) * Math.PI * 2;
      var p1x = cx + Math.cos(a1) * r;
      var p1y = cy + Math.sin(a1) * r;
      var p2x = cx + Math.cos(a2) * r;
      var p2y = cy + Math.sin(a2) * r;

      var active = showAll || (n1.patched && n2.patched);
      ctx.save();
      if (!active) ctx.setLineDash([4, 5]);
      ctx.strokeStyle = active ? 'hsl(' + ((i * 44 + 28) % 360) + ', 92%, 62%)' : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = active ? 3 : 1.4;
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.quadraticCurveTo(cx, cy, p2x, p2y);
      ctx.stroke();
      ctx.restore();
    }

    // Verse Node Dots & Labels
    ctx.font = '700 9.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (var j = 0; j < nodes.length; j++) {
      var nd = nodes[j];
      var angN = -Math.PI * 0.5 + (nd.bookIdx / 65) * Math.PI * 2;
      var nx = cx + Math.cos(angN) * r;
      var ny = cy + Math.sin(angN) * r;
      var lit = showAll || nd.patched;

      ctx.fillStyle = lit ? '#fde68a' : '#475569';
      ctx.beginPath();
      ctx.arc(nx, ny, lit ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fill();

      var lx = cx + Math.cos(angN) * (r + 19);
      var ly = cy + Math.sin(angN) * (r + 19);
      ctx.fillStyle = lit ? '#f8fafc' : 'rgba(203, 213, 225, 0.5)';
      ctx.fillText(nd.ref, lx, ly);
    }
  }

  // Twin Cyan Joystick Vector Update (o->)
  function updateJoystickVisual(nx, ny) {
    var mag = Math.min(1, Math.hypot(nx, ny));
    var ang = Math.atan2(ny, nx);
    var deg = (ang * 180) / Math.PI;
    var len = 24 + mag * 28;
    els.joyVec.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
    els.joyLine.setAttribute('x2', String(len.toFixed(1)));
    els.joyHead.setAttribute('points', len.toFixed(1) + ',-8 ' + (len + 15).toFixed(1) + ',0 ' + len.toFixed(1) + ',8');
  }

  function handleJoystickPointer(ev) {
    var rect = els.joyRing.getBoundingClientRect();
    var cx = rect.left + rect.width * 0.5;
    var cy = rect.top + rect.height * 0.5;
    var maxR = rect.width * 0.44;
    var dx = ev.clientX - cx;
    var dy = ev.clientY - cy;
    var dist = Math.hypot(dx, dy);
    var clamped = Math.min(1, dist / maxR);
    var nx = dist > 2 ? (dx / dist) * clamped : 0;
    var ny = dist > 2 ? (dy / dist) * clamped : 0;
    input.joyX = nx;
    input.joyY = ny;
    if (clamped > 0.1) {
      input.aimAngle = Math.atan2(ny, nx);
    }
    updateJoystickVisual(nx, ny);
  }

  // Modals & Selectors
  function openPauseModal() {
    paused = true;
    renderPatchedLog();
    els.pauseBackdrop.hidden = false;
    els.pauseClose.focus();
  }

  function closePauseModal() {
    els.pauseBackdrop.hidden = true;
    paused = false;
  }

  function renderPatchedLog() {
    var html = [];
    for (var i = 0; i < chainShards.length; i++) {
      var sh = chainShards[i];
      if (!sh.patched) continue;
      html.push(
        '<div class="sws-log-item">' +
          '<strong>' + escapeHtml(sh.ref) + '</strong> — ' + escapeHtml(sh.text) +
          '<div style="opacity:0.8;margin-top:3px;font-size:11.5px;">' + escapeHtml(sh.linkInsight) + '</div>' +
        '</div>'
      );
    }
    els.patchedLog.innerHTML = html.join('');
  }

  function openWebMapModal() {
    paused = true;
    renderCircleDiagram(els.webmapCanvas, 360, chainShards, false);
    var listHtml = [];
    for (var i = 0; i < chainShards.length; i++) {
      var sh = chainShards[i];
      listHtml.push(
        '<div class="sws-webmap-card' + (sh.patched ? '' : ' locked') + '">' +
          '<strong>' + (i + 1) + '. ' + escapeHtml(sh.ref) + '</strong>' +
          (sh.patched
            ? '<div>' + escapeHtml(sh.text) + '</div><div style="opacity:0.8;margin-top:3px;font-size:11.5px;">' + escapeHtml(sh.linkInsight) + '</div>'
            : '<div>Patch this Cross-Reference Shard in the sky to unlock its BSB link!</div>') +
        '</div>'
      );
    }
    els.webmapList.innerHTML = listHtml.join('');
    els.webmapBackdrop.hidden = false;
    els.webmapClose.focus();
  }

  function closeWebMapModal() {
    els.webmapBackdrop.hidden = true;
    paused = false;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function syncLevelSelect() {
    var opts = [];
    var pack = state.pack;
    if (pack === 'christmas') {
      opts.push({ lvl: 1, label: 'Lv 1: Christmas & Incarnation Web' });
      opts.push({ lvl: 8, label: 'Lv 8: Good Shepherd & Refuge Web' });
    } else if (pack === 'endless') {
      var start = Math.max(9, state.level >= 9 ? state.level - 2 : 9);
      for (var lv = start; lv <= start + 14; lv++) {
        opts.push({ lvl: lv, label: 'Lv ' + lv + ': ' + DATA.getChainForLevel(lv).title });
      }
      if (state.level > start + 14) {
        opts.push({ lvl: state.level, label: 'Lv ' + state.level + ': ' + currentChain.title });
      }
    } else {
      for (var c = 1; c <= 8; c++) {
        opts.push({ lvl: c, label: 'Lv ' + c + ': ' + DATA.getChainForLevel(c).title });
      }
    }
    els.levelSelect.innerHTML = opts.map(function (o) {
      return '<option value="' + o.lvl + '"' + (o.lvl === state.level ? ' selected' : '') + '>' + escapeHtml(o.label) + '</option>';
    }).join('');
  }

  function populateSeasonSelect() {
    if (!global.BDA_SEASON_ENGINE) return;
    var active = global.BDA_SEASON_ENGINE.getActiveSeason();
    var seasons = global.BDA_SEASON_ENGINE.getAllSeasons();
    var html = '<option value="auto">Auto (Liturgical Calendar)</option>';
    for (var i = 0; i < seasons.length; i++) {
      var s = seasons[i];
      var sel = active && active.slug === s.slug ? ' selected' : '';
      html += '<option value="' + s.slug + '"' + sel + '>' + escapeHtml(s.badge + ' (' + s.dates + ')') + '</option>';
    }
    els.seasonSelect.innerHTML = html;
  }

  function applyLanguage(lang) {
    state.lang = I18N[lang] ? lang : 'en';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = (state.lang === 'he' || state.lang === 'ar' || state.lang === 'fa') ? 'rtl' : 'ltr';
    try { global.localStorage.setItem('bda_lang_v31', state.lang); } catch (e) {}

    els.langSelect.value = state.lang;
    els.lblSkipIntro.textContent = t('skipIntro');
    els.lblSense.textContent = t('senseBtn');
    els.lblZip.textContent = t('zipBtn');
    els.lblWebmap.textContent = t('webBtn');
    els.pauseTitle.textContent = t('pauseTitle');
    els.lblResume.textContent = t('resume');
    els.lblReplayIntro.textContent = t('replayIntro');
    els.lblSources.textContent = t('sourcesBtn');
    els.lblPack.textContent = t('packLabel');
    els.lblSeason.textContent = t('seasonLabel');
    els.lblLang.textContent = t('langLabel');
    els.lblControlsHint.textContent = t('controlsHint');
    els.lblLog.textContent = t('logLabel');
    els.webmapTitle.textContent = t('webMapTitle');
    els.webmapSub.textContent = t('webMapSub');
    els.completeTitle.textContent = t('chainCompleteTitle');
    els.completeDesc.textContent = t('chainCompleteDesc');
    els.lblNextLevel.textContent = t('nextLevel');
    els.lblReplayChain.textContent = t('replayChain');
    syncHud();
  }

  function applyTheme(nextTheme) {
    state.theme = nextTheme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    try {
      global.localStorage.setItem('bda_theme_v31', state.theme);
      global.sessionStorage.setItem('bda_theme_v31', state.theme);
    } catch (e) {}
    els.lblTheme.textContent = t('themeLabel') + ': ' + (state.theme === 'light' ? 'Light' : 'Dark');
  }

  // Fullscreen Support
  function isNativeFs() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function toggleFullscreen() {
    var nextFull = !(document.documentElement.getAttribute('data-bda-fullscreen') === '1' || isNativeFs());
    if (nextFull) {
      document.documentElement.setAttribute('data-bda-fullscreen', '1');
      var req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (typeof req === 'function') {
        try {
          var r = req.call(document.documentElement);
          if (r && typeof r.catch === 'function') r.catch(function () {});
        } catch (e) {}
      }
    } else {
      document.documentElement.removeAttribute('data-bda-fullscreen');
      if (isNativeFs()) {
        var ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof ex === 'function') {
          try {
            var er = ex.call(document);
            if (er && typeof er.catch === 'function') er.catch(function () {});
          } catch (e) {}
        }
      }
    }
    try {
      if (global.parent && global.parent !== global) {
        global.parent.postMessage({ type: 'BDA_TOGGLE_FULLSCREEN', app: 'scripture-web-swinger' }, '*');
      }
    } catch (e) {}
    els.fsBtn.setAttribute('aria-pressed', nextFull ? 'true' : 'false');
    resizeCanvases();
  }

  // Event Wiring
  function bindEvents() {
    global.addEventListener('resize', resizeCanvases);
    document.addEventListener('fullscreenchange', resizeCanvases);

    els.pauseBtn.addEventListener('click', openPauseModal);
    els.pauseClose.addEventListener('click', closePauseModal);
    els.resumeBtn.addEventListener('click', closePauseModal);
    els.pauseBackdrop.addEventListener('click', function (e) {
      if (e.target === els.pauseBackdrop) closePauseModal();
    });

    els.replayIntroBtn.addEventListener('click', function () {
      closePauseModal();
      loadLevel(state.level, true);
    });

    els.sourcesBtn.addEventListener('click', function () {
      if (typeof global.bdaOpenSourcesPanel === 'function') {
        global.bdaOpenSourcesPanel(els.sourcesBtn);
      }
    });

    els.skipIntroBtn.addEventListener('click', skipIntroCinematic);
    els.fsBtn.addEventListener('click', toggleFullscreen);

    els.insightPill.addEventListener('click', function () {
      var expanded = els.insightPill.getAttribute('aria-expanded') === 'true';
      els.insightPill.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });

    // Twin Left Joystick
    els.joyRing.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      ensureAudio();
      input.joyActive = true;
      input.joyPointerId = e.pointerId;
      try { els.joyRing.setPointerCapture(e.pointerId); } catch (err) {}
      handleJoystickPointer(e);
    });
    els.joyRing.addEventListener('pointermove', function (e) {
      if (!input.joyActive || (input.joyPointerId !== null && e.pointerId !== input.joyPointerId)) return;
      handleJoystickPointer(e);
    });
    var endJoy = function (e) {
      if (!input.joyActive || (input.joyPointerId !== null && e.pointerId !== input.joyPointerId)) return;
      input.joyActive = false;
      input.joyPointerId = null;
    };
    els.joyRing.addEventListener('pointerup', endJoy);
    els.joyRing.addEventListener('pointercancel', endJoy);

    // Twin Right Web Button (Press & Hold to Swing, Release to Launch)
    els.webBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      input.webPointerId = e.pointerId;
      try { els.webBtn.setPointerCapture(e.pointerId); } catch (err) {}
      beginWebAction();
    });
    var endWeb = function (e) {
      if (input.webPointerId !== null && e.pointerId !== input.webPointerId) return;
      input.webPointerId = null;
      releaseWebAction();
    };
    els.webBtn.addEventListener('pointerup', endWeb);
    els.webBtn.addEventListener('pointercancel', endWeb);

    // 3 Center Badges
    els.senseBtn.addEventListener('click', triggerSense);
    els.zipBtn.addEventListener('click', triggerZip);
    els.webmapBtn.addEventListener('click', openWebMapModal);
    els.webmapClose.addEventListener('click', closeWebMapModal);
    els.webmapBackdrop.addEventListener('click', function (e) {
      if (e.target === els.webmapBackdrop) closeWebMapModal();
    });

    // Completion Modal
    els.nextLevelBtn.addEventListener('click', function () {
      els.completeBackdrop.hidden = true;
      if (state.level >= 8) state.pack = 'endless';
      els.packSelect.value = state.pack;
      loadLevel(state.level + 1, false);
    });
    els.replayChainBtn.addEventListener('click', function () {
      els.completeBackdrop.hidden = true;
      loadLevel(state.level, false);
    });

    // Pause Modal Selectors
    els.packSelect.value = state.pack;
    els.packSelect.addEventListener('change', function () {
      state.pack = els.packSelect.value;
      if (state.pack === 'endless' && state.level < 9) {
        loadLevel(9, false);
      } else if (state.pack === 'christmas' && state.level !== 1 && state.level !== 8) {
        loadLevel(1, false);
      } else if (state.pack === 'core' && state.level > 8) {
        loadLevel(1, false);
      } else {
        syncLevelSelect();
      }
    });

    els.levelSelect.addEventListener('change', function () {
      var lv = Number(els.levelSelect.value) || 1;
      closePauseModal();
      loadLevel(lv, false);
    });

    els.seasonSelect.addEventListener('change', function () {
      if (global.BDA_SEASON_ENGINE) {
        global.BDA_SEASON_ENGINE.applySeason(els.seasonSelect.value);
      }
    });

    els.langSelect.addEventListener('change', function () {
      applyLanguage(els.langSelect.value);
    });

    els.themeBtn.addEventListener('click', function () {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    els.soundBtn.addEventListener('click', function () {
      state.soundOn = !state.soundOn;
      els.soundBtn.setAttribute('aria-pressed', state.soundOn ? 'true' : 'false');
      els.lblSound.textContent = t('soundLabel') + ': ' + (state.soundOn ? 'On' : 'Off');
      saveState();
    });

    // Keyboard Support
    global.addEventListener('keydown', function (e) {
      if (e.repeat && (e.code === 'Space' || e.code === 'Enter')) return;
      input.keys[e.code] = true;

      if (e.code === 'Escape') {
        if (!els.webmapBackdrop.hidden) closeWebMapModal();
        else if (!els.pauseBackdrop.hidden) closePauseModal();
        else if (introActive) skipIntroCinematic();
        return;
      }
      if (e.code === 'KeyP') {
        if (els.pauseBackdrop.hidden) openPauseModal();
        else closePauseModal();
        return;
      }
      if (e.code === 'KeyF') {
        toggleFullscreen();
        return;
      }
      if (introActive && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        skipIntroCinematic();
        return;
      }
      if (!paused && !levelComplete) {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          beginWebAction();
        } else if (e.code === 'KeyQ' || e.code === 'Digit1') {
          triggerSense();
        } else if (e.code === 'KeyE' || e.code === 'Digit2') {
          triggerZip();
        } else if (e.code === 'KeyM' || e.code === 'Digit3') {
          openWebMapModal();
        }
      }
    });

    global.addEventListener('keyup', function (e) {
      input.keys[e.code] = false;
      if (e.code === 'Space' || e.code === 'Enter') {
        releaseWebAction();
      }
    });
  }

  // Main Animation Loop
  var lastFrameMs = performance.now();
  function frameLoop(nowMs) {
    var dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) * 0.001));
    lastFrameMs = nowMs;
    stepPhysics(dt);
    renderWorldAndGlow();
    requestAnimationFrame(frameLoop);
  }

  // Boot
  function init() {
    initBackdropProps();
    resizeCanvases();
    populateSeasonSelect();
    applyTheme(state.theme);
    applyLanguage(state.lang);
    els.soundBtn.setAttribute('aria-pressed', state.soundOn ? 'true' : 'false');
    els.lblSound.textContent = t('soundLabel') + ': ' + (state.soundOn ? 'On' : 'Off');
    updateJoystickVisual(0.85, -0.4);
    bindEvents();
    loadLevel(state.level, true);
    requestAnimationFrame(frameLoop);
  }

  init();
})(window);
