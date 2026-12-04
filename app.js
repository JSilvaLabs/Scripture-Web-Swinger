/* global window, document, requestAnimationFrame, AudioContext, webkitAudioContext, setTimeout, clearTimeout */
/**
 * Scripture Web: Cross-Reference Swinger — 2.5D Cityscape Engine, Spider-Man Physics,
 * 1x/3x/4x Depth Trees, 4-Act Cinematic & Verse Connection Pop-Ups
 * Release: 2026.12.05d
 */
(function (global) {
  'use strict';

  var DATA = global.SWS_DATA;
  if (!DATA) return;

  var BOOKS_66 = DATA.BOOKS_66;
  var DECOY_POOL = DATA.DECOY_POOL || [];
  var I18N = DATA.I18N || {};

  var FALLBACK_EN = {
    appTitle: 'Scripture Web',
    appSubtitle: 'Cross-References Bible Verse Web',
    mode1x: '1x Easy',
    mode3x: '3x Hard',
    mode4x: '4x Master',
    jump: 'Jump',
    crawlHint: 'Crawl up web or walls onto roofs!',
    popupContinue: 'Keep Swinging 🕸️',
    connectedTo: 'Connected',
    lockedTierMsg: 'Connect {parentRef} first!',
    autoCloseOn: 'Auto-Close Verse Pop-Up (4s): On',
    autoCloseOff: 'Auto-Close Verse Pop-Up (4s): Off',
    depthLabel: 'Web Tree Depth',
    chordPatched: 'Chord Connected!'
  };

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
    hudDepthPills: document.getElementById('sws-hud-depth-pills'),
    pauseDepthPills: document.getElementById('sws-pause-depth-pills'),
    lblDepthMode: document.getElementById('lbl-depth-mode'),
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
    jumpBtn: document.getElementById('sws-jump-btn'),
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
    pauseSub: document.getElementById('sws-pause-sub'),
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
    autocloseBtn: document.getElementById('sws-autoclose-btn'),
    lblAutoclose: document.getElementById('lbl-autoclose'),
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
    versePopup: document.getElementById('sws-verse-popup'),
    vpKicker: document.getElementById('sws-vp-kicker'),
    vpTitle: document.getElementById('sws-vp-title'),
    vpQuote: document.getElementById('sws-vp-quote'),
    vpParent: document.getElementById('sws-vp-parent'),
    vpInsight: document.getElementById('sws-vp-insight'),
    vpAutobar: document.getElementById('sws-vp-autobar'),
    vpAutofill: document.getElementById('sws-vp-autofill'),
    vpContinue: document.getElementById('sws-vp-continue'),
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
    modeDepth: 1,
    autoClosePopup: false,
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
        if (parsed.modeDepth === 1 || parsed.modeDepth === 3 || parsed.modeDepth === 4) {
          state.modeDepth = parsed.modeDepth;
        }
        if (typeof parsed.autoClosePopup === 'boolean') state.autoClosePopup = parsed.autoClosePopup;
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
        modeDepth: state.modeDepth,
        autoClosePopup: state.autoClosePopup,
        highestLevel: state.highestLevel,
        completedLevels: state.completedLevels,
        soundOn: state.soundOn,
        pack: state.pack,
        totalBombsDefused: state.totalBombsDefused,
        totalScrolls: state.totalScrolls
      }));
    } catch (e) {}
  }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.en || {};
    var enDict = I18N.en || {};
    var raw = dict[key] !== undefined
      ? dict[key]
      : (enDict[key] !== undefined ? enDict[key] : (FALLBACK_EN[key] !== undefined ? FALLBACK_EN[key] : key));
    if (vars && typeof raw === 'string') {
      for (var vk in vars) {
        if (Object.prototype.hasOwnProperty.call(vars, vk)) {
          raw = raw.split('{' + vk + '}').join(String(vars[vk]));
        }
      }
    }
    return raw;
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
    } else if (kind === 'jump') {
      tone(320, 640, 0.11, 'sine', 0.11, 0);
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
  var STREET_Y = 588;
  var currentStage = null;
  var shards = [];
  var chainShards = [];
  var patchedChords = [];
  var patchBeams = [];
  var bombs = [];
  var particles = [];
  var popups = [];
  var stars = [];
  var clouds = [];
  var citySpireCache = [];
  var streetDecor = [];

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
  var versePopupOpen = false;
  var versePopupTimer = null;
  var versePopupAutoStart = 0;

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
    x: 180,
    y: 300,
    vx: 0,
    vy: 0,
    facing: 1,
    groundedProp: null,
    onStreet: false,
    wallClimb: null,
    airJumpsLeft: 1,
    coyoteTimer: 0,
    walkPhase: 0,
    parachute: false,
    parachuteTarget: null,
    zipping: false,
    zipTarget: null,
    zipTimer: 0,
    scarf: [],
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
  var worldBounds = { minX: -80, maxX: 2800, groundY: STREET_Y, cloudFloorY: 820 };

  // Input State
  var input = {
    joyX: 0,
    joyY: 0,
    joyActive: false,
    joyPointerId: null,
    aimAngle: -0.45,
    webHeld: false,
    webPointerId: null,
    jumpHeld: false,
    jumpPointerId: null,
    jumpHoldTime: 0,
    keys: {}
  };

  var PROP_CYCLE = ['house', 'shop', 'taxi', 'brownstone', 'skyscraper', 'car', 'van', 'house'];

  function resolveStageGraph(lvl, depth) {
    if (typeof DATA.buildStageGraph === 'function') {
      return DATA.buildStageGraph(lvl, depth);
    }
    var legacy = DATA.getChainForLevel(lvl, depth);
    if (legacy && legacy.stageGraph) return legacy.stageGraph;

    var rawNodes = (legacy && legacy.nodes) ? legacy.nodes : [];
    var adaptedNodes = [];
    var countLimit = depth === 1 ? Math.min(rawNodes.length, 6) : rawNodes.length;
    for (var i = 0; i < countLimit; i++) {
      var rn = rawNodes[i];
      var tier = i === 0 ? 1 : (depth === 1 ? 2 : (i <= 2 ? 2 : (i <= 5 ? 3 : 4)));
      var pIdx = i === 0 ? -1 : (tier === 2 ? 0 : (tier === 3 ? ((i - 1) % 2) + 1 : Math.min(i - 1, 4)));
      var parentNode = pIdx >= 0 ? adaptedNodes[pIdx] : null;
      adaptedNodes.push({
        id: 'n' + i,
        ref: rn.ref,
        bookIdx: rn.bookIdx,
        text: rn.text,
        tier: tier,
        parentId: parentNode ? parentNode.id : null,
        parentRef: parentNode ? parentNode.ref : null,
        parentText: parentNode ? parentNode.text : '',
        linkInsight: rn.linkInsight,
        propKind: i === 0 ? 'landmark' : PROP_CYCLE[i % PROP_CYCLE.length]
      });
    }
    var adaptedDecoys = (DECOY_POOL || []).slice(0, 4).map(function (d, idx) {
      return {
        id: 'decoy-' + idx,
        ref: d.ref,
        bookIdx: d.bookIdx,
        text: d.text,
        decoyHint: d.decoyHint,
        propKind: idx % 2 === 0 ? 'shop' : 'van'
      };
    });
    return {
      id: (legacy && legacy.id) || ('stage-' + lvl),
      stageNum: lvl,
      modeDepth: depth,
      title: (legacy && legacy.title) || ('Scripture Web #' + lvl),
      summary: (legacy && legacy.summary) || '',
      themeColor: (legacy && legacy.themeColor) || '#F59E0B',
      rootRef: adaptedNodes[0] ? adaptedNodes[0].ref : 'Gen 1:1',
      nodes: adaptedNodes,
      decoys: adaptedDecoys
    };
  }

  function getPropSpec(kind, idx) {
    var k = kind || 'house';
    if (k === 'landmark') {
      return { kind: k, w: 136, h: 278, isVehicle: false, crawlable: true, bottomY: STREET_Y, roofPitch: 36 };
    }
    if (k === 'skyscraper') {
      return { kind: k, w: 108, h: 245 + (idx % 3) * 42, isVehicle: false, crawlable: true, bottomY: STREET_Y, roofPitch: 0 };
    }
    if (k === 'brownstone') {
      return { kind: k, w: 112, h: 174 + (idx % 2) * 30, isVehicle: false, crawlable: true, bottomY: STREET_Y, roofPitch: 0 };
    }
    if (k === 'shop') {
      return { kind: k, w: 114, h: 144, isVehicle: false, crawlable: true, bottomY: STREET_Y, roofPitch: 0 };
    }
    if (k === 'house') {
      return { kind: k, w: 110, h: 136, isVehicle: false, crawlable: true, bottomY: STREET_Y, roofPitch: 40 };
    }
    if (k === 'car') {
      return { kind: k, w: 102, h: 44, isVehicle: true, crawlable: false, bottomY: STREET_Y + 34, roofPitch: 0 };
    }
    if (k === 'taxi') {
      return { kind: k, w: 106, h: 48, isVehicle: true, crawlable: false, bottomY: STREET_Y + 42, roofPitch: 0 };
    }
    if (k === 'van') {
      return { kind: k, w: 118, h: 62, isVehicle: true, crawlable: false, bottomY: STREET_Y + 36, roofPitch: 0 };
    }
    return { kind: 'house', w: 110, h: 136, isVehicle: false, crawlable: true, bottomY: STREET_Y, roofPitch: 40 };
  }

  function initBackdropProps() {
    stars = [];
    for (var i = 0; i < 95; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.68,
        r: 0.7 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.8
      });
    }
    clouds = [];
    for (var c = 0; c < 14; c++) {
      clouds.push({
        x: c * 310 + Math.random() * 90,
        yOffset: 110 + (c % 3) * 44,
        w: 150 + Math.random() * 120,
        h: 36 + Math.random() * 18,
        speed: 6 + Math.random() * 9
      });
    }
    citySpireCache = [];
    for (var s = 0; s < 38; s++) {
      citySpireCache.push({
        x: s * 124,
        w: 48 + (s * 29) % 44,
        h: 110 + (s * 67) % 180,
        spire: s % 3 === 0,
        windows: 2 + (s % 3)
      });
    }
  }

  function buildIntroArches(stageGraph) {
    introArches = [];
    var nodes = stageGraph.nodes || [];
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n.parentId) continue;
      var parent = nodes.find ? nodes.find(function (p) { return p.id === n.parentId; }) : null;
      if (!parent) {
        for (var p = 0; p < nodes.length; p++) {
          if (nodes[p].id === n.parentId) { parent = nodes[p]; break; }
        }
      }
      if (parent) {
        introArches.push({
          aBook: parent.bookIdx,
          bBook: n.bookIdx,
          hue: (i * 38 + 28) % 360
        });
      }
    }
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

  function recomputeUnlocks() {
    var byId = {};
    for (var i = 0; i < chainShards.length; i++) {
      byId[chainShards[i].id] = chainShards[i];
    }
    for (var j = 0; j < chainShards.length; j++) {
      var sh = chainShards[j];
      sh.parentNode = sh.parentId ? (byId[sh.parentId] || chainShards[0]) : null;
      sh.unlocked = sh.connected || !sh.parentId || Boolean(sh.parentNode && sh.parentNode.connected);
    }
  }

  function getNextUnlockedTarget() {
    for (var i = 0; i < chainShards.length; i++) {
      var sh = chainShards[i];
      if (!sh.connected && sh.unlocked) return sh;
    }
    return null;
  }

  function getConnectedCounts() {
    var total = Math.max(1, chainShards.length - 1);
    var done = 0;
    for (var i = 1; i < chainShards.length; i++) {
      if (chainShards[i].connected) done += 1;
    }
    return { done: done, total: total };
  }

  function loadLevel(lvl, withIntro) {
    state.level = Math.max(1, Math.floor(Number(lvl) || 1));
    if (state.level > state.highestLevel) state.highestLevel = state.level;
    saveState();

    currentStage = resolveStageGraph(state.level, state.modeDepth);
    shards = [];
    chainShards = [];
    patchedChords = [];
    patchBeams = [];
    bombs = [];
    particles = [];
    popups = [];
    streetDecor = [];
    bombsDefused = 0;
    scrollsEarned = 0;
    senseCharges = 3;
    senseTimer = 0;
    zipCharges = 3;
    zipRecharge = 0;
    levelScore = 0;
    decoyHits = 0;
    levelComplete = false;
    versePopupOpen = false;
    if (els.versePopup) els.versePopup.hidden = true;
    if (versePopupTimer) { global.clearTimeout(versePopupTimer); versePopupTimer = null; }
    swing.active = false;
    swing.anchor = null;

    var nodes = currentStage.nodes || [];
    var decoys = currentStage.decoys || [];
    var maxDecoys = state.level === 1 ? 2 : (state.modeDepth === 1 ? 3 : 4);
    var activeDecoys = decoys.slice(0, maxDecoys);

    // Interleave decoys cleanly into the city street slots so buildings & vehicles never overlap
    var slots = [];
    var decoyIdx = 0;
    for (var i = 0; i < nodes.length; i++) {
      slots.push({ isDecoy: false, node: nodes[i], order: i });
      if (decoyIdx < activeDecoys.length && i > 0 && (i % 2 === 1 || i === nodes.length - 1)) {
        slots.push({ isDecoy: true, decoy: activeDecoys[decoyIdx], order: decoyIdx });
        decoyIdx += 1;
      }
    }
    while (decoyIdx < activeDecoys.length) {
      slots.push({ isDecoy: true, decoy: activeDecoys[decoyIdx], order: decoyIdx });
      decoyIdx += 1;
    }

    var cursorX = 185;
    for (var s = 0; s < slots.length; s++) {
      var slot = slots[s];
      var item = slot.isDecoy ? slot.decoy : slot.node;
      var spec = getPropSpec(item.propKind || PROP_CYCLE[s % PROP_CYCLE.length], s);
      if (s > 0) {
        cursorX += spec.isVehicle ? 168 : 196;
      }
      var topY = spec.bottomY - spec.h;
      var anchorY = topY - 6;
      var canRoll = spec.isVehicle && (spec.kind === 'taxi' || spec.kind === 'van');

      var obj = {
        id: item.id || ((slot.isDecoy ? 'decoy-' : 'n') + s),
        chainIdx: slot.isDecoy ? -1 : slot.order,
        isDecoy: slot.isDecoy,
        ref: item.ref,
        bookIdx: item.bookIdx || 0,
        text: item.text || '',
        tier: slot.isDecoy ? 0 : (Number(item.tier) || (slot.order === 0 ? 1 : 2)),
        parentId: slot.isDecoy ? null : (item.parentId || null),
        parentRef: slot.isDecoy ? null : (item.parentRef || null),
        parentText: slot.isDecoy ? '' : (item.parentText || ''),
        linkInsight: slot.isDecoy ? '' : (item.linkInsight || ''),
        decoyHint: slot.isDecoy ? (item.decoyHint || '') : '',
        propKind: spec.kind,
        isVehicle: spec.isVehicle,
        crawlable: spec.crawlable,
        roofPitch: spec.roofPitch,
        x: cursorX,
        baseX: cursorX,
        y: anchorY,
        topY: topY,
        bottomY: spec.bottomY,
        w: spec.w,
        h: spec.h,
        leftX: cursorX - spec.w * 0.5,
        rightX: cursorX + spec.w * 0.5,
        r: 34,
        connected: !slot.isDecoy && (slot.order === 0 || !item.parentId),
        unlocked: !slot.isDecoy && (slot.order === 0 || !item.parentId),
        inspected: false,
        patrolRange: canRoll ? 34 : 0,
        patrolVx: canRoll ? ((s % 2 === 0 ? 1 : -1) * 26) : 0,
        hue: ((slot.order || s) * 44 + 28) % 360
      };

      shards.push(obj);
      if (!slot.isDecoy) {
        chainShards.push(obj);
      }

      if (s < slots.length - 1) {
        streetDecor.push({
          x: cursorX + spec.w * 0.5 + 42,
          kind: s % 2 === 0 ? 'lamp' : 'tree'
        });
      }
    }

    recomputeUnlocks();

    worldBounds.minX = -60;
    worldBounds.maxX = cursorX + 280;
    worldBounds.groundY = STREET_Y;
    worldBounds.cloudFloorY = 820;

    // Position Hero on starting Clocktower/Landmark Root Verse
    var startProp = chainShards[0];
    hero.x = startProp.x;
    hero.y = startProp.topY - 24;
    hero.vx = 0;
    hero.vy = 0;
    hero.facing = 1;
    hero.groundedProp = startProp;
    hero.onStreet = false;
    hero.wallClimb = null;
    hero.airJumpsLeft = 1;
    hero.coyoteTimer = 0;
    hero.walkPhase = 0;
    hero.parachute = false;
    hero.zipping = false;
    hero.scarf = [];
    for (var k = 0; k < 6; k++) {
      hero.scarf.push({ x: hero.x - k * 6, y: hero.y });
    }

    camera.x = hero.x - viewW * 0.34;
    camera.y = hero.y - viewH * 0.45;

    buildIntroArches(currentStage);

    if (withIntro) {
      startIntroCinematic();
    } else {
      introActive = false;
      els.introOverlay.hidden = true;
    }

    syncDepthPills();
    syncHud();
    syncLevelSelect();
    updateInsightPill(startProp);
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
    var startProp = chainShards[0];
    if (startProp) {
      hero.x = startProp.x;
      hero.y = startProp.topY - 24;
      hero.vx = 0;
      hero.vy = 0;
      hero.groundedProp = startProp;
      hero.onStreet = false;
      hero.wallClimb = null;
      hero.airJumpsLeft = 1;
    }
    playSfx('thwip');
  }

  // Insight Pill & HUD Sync
  function updateInsightPill(sh) {
    if (!currentStage) return;
    var nextTarget = getNextUnlockedTarget();
    if (sh && !sh.isDecoy) {
      els.insightRef.textContent = sh.ref + (nextTarget ? (' \u2192 ' + nextTarget.ref) : '');
      els.insightText.textContent = sh.linkInsight || t('insightDefault');
    } else if (nextTarget) {
      els.insightRef.textContent = (nextTarget.parentRef ? nextTarget.parentRef + ' \u2192 ' : '') + nextTarget.ref;
      els.insightText.textContent = t('insightDefault');
    }
  }

  function syncDepthPills() {
    var allPills = document.querySelectorAll('.sws-depth-pill');
    for (var i = 0; i < allPills.length; i++) {
      var p = allPills[i];
      var d = Number(p.getAttribute('data-depth'));
      var active = d === state.modeDepth;
      p.classList.toggle('active', active);
      p.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function setDepthMode(depth) {
    var next = (depth === 3 || depth === 4) ? depth : 1;
    if (next === state.modeDepth) return;
    state.modeDepth = next;
    saveState();
    syncDepthPills();
    loadLevel(state.level, false);
    showToast((next === 1 ? t('mode1x') : (next === 3 ? t('mode3x') : t('mode4x'))), 1600);
  }

  function syncHud() {
    if (!currentStage) return;
    var counts = getConnectedCounts();
    var pct = Math.round((counts.done / counts.total) * 100);

    els.progressFill.style.width = pct + '%';
    els.progressKnob.style.left = pct + '%';
    els.progressBar.setAttribute('aria-valuenow', String(pct));
    els.levelLbl.textContent = t('levelPrefix') + ' ' + state.level;
    els.chainName.textContent = currentStage.title;

    els.valChords.textContent = counts.done + '/' + counts.total;
    els.valBombs.textContent = String(bombsDefused);
    els.valScrolls.textContent = String(scrollsEarned);

    els.senseCount.textContent = String(senseCharges);
    els.zipCount.textContent = String(zipCharges);
    els.webmapCount.textContent = String(counts.done);
    els.senseBtn.classList.toggle('lit', senseTimer > 0);
  }

  // Target Selection in Aim Cone
  function findAimedTarget() {
    var maxRange = 540;
    var best = null;
    var bestScore = Infinity;
    var ax = Math.cos(input.aimAngle);
    var ay = Math.sin(input.aimAngle);

    // Check Distortion Bombs first
    for (var b = 0; b < bombs.length; b++) {
      var bomb = bombs[b];
      if (bomb.defused) continue;
      var bdx = bomb.x - hero.x;
      var bdy = bomb.y - hero.y;
      var bDist = Math.hypot(bdx, bdy);
      if (bDist > 380 || bDist < 20) continue;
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

    // Check City Props (Buildings, Houses, Vehicles)
    for (var i = 0; i < shards.length; i++) {
      var sh = shards[i];
      if (sh === hero.groundedProp) continue;
      var dx = sh.x - hero.x;
      var dy = sh.y - hero.y;
      var dist = Math.hypot(dx, dy);
      if (dist > maxRange || dist < 28) continue;
      var dot = (dx / dist) * ax + (dy / dist) * ay;
      if (dot < -0.18) continue;
      var isReadyTarget = !sh.isDecoy && sh.unlocked && !sh.connected;
      var bonus = isReadyTarget ? 0.72 : (sh.isDecoy ? 1.15 : 1.0);
      var score = dist * (1.35 - dot * 0.65) * bonus;
      if (score < bestScore) {
        bestScore = score;
        best = { type: 'shard', obj: sh, dist: dist };
      }
    }

    // Fallback: closest prop in range
    if (!best) {
      for (var j = 0; j < shards.length; j++) {
        var sh2 = shards[j];
        if (sh2 === hero.groundedProp) continue;
        var dx2 = sh2.x - hero.x;
        var dy2 = sh2.y - hero.y;
        var d2 = Math.hypot(dx2, dy2);
        if (d2 <= maxRange && d2 >= 28 && d2 < bestScore) {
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
      life: 1.25,
      maxLife: 1.25
    });
  }

  // Verse Connection Pop-Up Modal
  function openVersePopup(sh) {
    if (!els.versePopup) return;
    versePopupOpen = true;
    input.webHeld = false;
    input.jumpHeld = false;
    els.webBtn.classList.remove('active');
    if (els.jumpBtn) els.jumpBtn.classList.remove('active');

    var counts = getConnectedCounts();
    var pRef = sh.parentRef || (sh.parentNode && sh.parentNode.ref) || currentStage.rootRef;
    var pText = sh.parentText || (sh.parentNode && sh.parentNode.text) || '';

    var isEn = state.lang === 'en';
    els.vpKicker.textContent = '\uD83D\uDD78\uFE0F Tier ' + sh.tier + ' ' + (isEn ? 'Connected' : t('connectedTo')) + ' (' + counts.done + '/' + counts.total + ')';
    els.vpTitle.textContent = pRef + ' \u21C4 ' + sh.ref;
    els.vpQuote.textContent = '\u201C' + sh.text + '\u201D';
    els.vpParent.innerHTML = pText
      ? ('<strong>' + escapeHtml(pRef) + ':</strong> ' + escapeHtml(pText))
      : ('<strong>' + escapeHtml(pRef) + '</strong>');
    els.vpInsight.textContent = sh.linkInsight || '';
    els.vpContinue.textContent = t('popupContinue');

    if (versePopupTimer) {
      global.clearTimeout(versePopupTimer);
      versePopupTimer = null;
    }

    if (state.autoClosePopup) {
      els.vpAutobar.hidden = false;
      versePopupAutoStart = performance.now();
      els.vpAutofill.style.transform = 'scaleX(1)';
      versePopupTimer = global.setTimeout(closeVersePopup, 4000);
    } else {
      els.vpAutobar.hidden = true;
    }

    els.versePopup.hidden = false;
    els.vpContinue.focus();
  }

  function closeVersePopup() {
    if (!versePopupOpen) return;
    if (versePopupTimer) {
      global.clearTimeout(versePopupTimer);
      versePopupTimer = null;
    }
    versePopupOpen = false;
    els.versePopup.hidden = true;
    lastFrameMs = performance.now();

    var counts = getConnectedCounts();
    if (counts.done >= counts.total) {
      completeCurrentLevel();
    }
  }

  // Connect Node (via Shoot, Land, Crawl, or Zip)
  function connectNode(sh, triggerKind) {
    if (!sh || sh.isDecoy || sh.connected) return false;
    if (!sh.unlocked) {
      var pRef = sh.parentRef || (sh.parentNode && sh.parentNode.ref) || currentStage.rootRef;
      showToast(t('lockedTierMsg', { parentRef: pRef }), 2200);
      return false;
    }

    sh.connected = true;
    var parent = sh.parentNode || chainShards[0];
    if (parent) {
      patchedChords.push({ a: parent, b: sh, hue: sh.hue, born: performance.now() });
    }
    scrollsEarned += 1;
    state.totalScrolls += 1;
    levelScore += 150;

    recomputeUnlocks();

    playSfx('chime', sh.chainIdx);
    spawnParticles(sh.x, sh.topY, '#fde68a', 22, 230);
    addPopup(sh.x, sh.topY - 28, '+150 \uD83D\uDD78\uFE0F', '#fde68a');
    updateInsightPill(sh);
    syncHud();
    saveState();

    if (triggerKind === 'shoot') {
      patchBeams.push({
        x1: hero.x + hero.facing * 5,
        y1: hero.y - 6,
        x2: sh.x,
        y2: sh.y,
        life: 0.65,
        maxLife: 0.65
      });
    }

    openVersePopup(sh);
    return true;
  }

  function perchOnProp(prop) {
    if (!prop) return;
    if (prop.isDecoy) {
      decoyHits += 1;
      prop.inspected = true;
      hero.groundedProp = null;
      hero.onStreet = false;
      hero.wallClimb = null;
      hero.vy = -440;
      hero.vx = (hero.x < prop.x ? -1 : 1) * 150;
      hero.airJumpsLeft = 1;
      playSfx('bounce');
      spawnParticles(prop.x, prop.topY, '#fb7185', 10, 140);
      showToast(t('decoyBounce') + ' ' + prop.decoyHint, 3200);
      return;
    }

    hero.groundedProp = prop;
    hero.onStreet = false;
    hero.wallClimb = null;
    hero.x = Math.max(prop.leftX + 10, Math.min(prop.rightX - 10, hero.x));
    hero.y = prop.topY - 24;
    hero.vx = 0;
    hero.vy = 0;
    hero.airJumpsLeft = 1;

    if (!prop.connected) {
      if (prop.unlocked) {
        connectNode(prop, 'land');
      } else {
        var pRef = prop.parentRef || (prop.parentNode && prop.parentNode.ref) || currentStage.rootRef;
        showToast(t('lockedTierMsg', { parentRef: pRef }), 2200);
      }
    }
  }

  // Spider-Man Jump, Mid-Air Web-Boost, Wall-Jump & Swing-Vault
  function beginJumpAction() {
    if (introActive || paused || levelComplete || versePopupOpen) return;
    ensureAudio();
    input.jumpHeld = true;
    input.jumpHoldTime = 0;
    if (els.jumpBtn) els.jumpBtn.classList.add('active');

    if (swing.active && swing.anchor) {
      // Holding reels up web; quick tap (<0.22s) vaults off on release
      return;
    }

    if (hero.wallClimb) {
      var side = hero.wallClimb.side;
      hero.wallClimb = null;
      hero.vx = side * 280;
      hero.vy = -590;
      hero.facing = side;
      hero.airJumpsLeft = 1;
      playSfx('jump');
      spawnParticles(hero.x, hero.y, '#22d3ee', 10, 160);
      return;
    }

    if (hero.groundedProp || hero.onStreet || hero.coyoteTimer > 0) {
      hero.groundedProp = null;
      hero.onStreet = false;
      hero.coyoteTimer = 0;
      hero.vy = -590;
      if (Math.abs(input.joyX) > 0.15) hero.vx = input.joyX * 260;
      hero.airJumpsLeft = 1;
      playSfx('jump');
      spawnParticles(hero.x, hero.y + 18, '#67e8f9', 8, 120);
      return;
    }

    if (hero.airJumpsLeft > 0) {
      hero.airJumpsLeft = 0;
      hero.vy = -560;
      if (Math.abs(input.joyX) > 0.15) hero.vx = input.joyX * 290;
      playSfx('zip');
      spawnParticles(hero.x, hero.y + 18, '#22d3ee', 14, 195);
      addPopup(hero.x, hero.y + 14, '\u2B06 WEB-BOOST!', '#67e8f9');
    }
  }

  function releaseJumpAction() {
    var heldTime = input.jumpHoldTime;
    input.jumpHeld = false;
    input.jumpHoldTime = 0;
    if (els.jumpBtn) els.jumpBtn.classList.remove('active');

    if (swing.active && swing.anchor && heldTime > 0 && heldTime < 0.22 && !introActive && !paused && !versePopupOpen) {
      swing.active = false;
      swing.anchor = null;
      input.webHeld = false;
      els.webBtn.classList.remove('active');
      hero.vy = -590;
      hero.vx += hero.facing * 95;
      hero.airJumpsLeft = 1;
      playSfx('zip');
      spawnParticles(hero.x, hero.y + 12, '#22d3ee', 12, 180);
    }
  }

  // Grapple / Web Action
  function beginWebAction() {
    if (introActive || paused || levelComplete || versePopupOpen) return;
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
      addPopup(bomb.x, bomb.y - 16, '+75 \uD83D\uDEE1\uFE0F', '#67e8f9');
      showToast(t('bombDefused'), 1900);
      syncHud();
      saveState();
      return;
    }

    var sh = target.obj;

    // Immediately shoot-to-connect if valid & unlocked!
    if (!sh.isDecoy && sh.unlocked && !sh.connected) {
      playSfx('thwip');
      connectNode(sh, 'shoot');
      return;
    }

    if (!sh.isDecoy && !sh.unlocked) {
      var pRef = sh.parentRef || (sh.parentNode && sh.parentNode.ref) || currentStage.rootRef;
      showToast(t('lockedTierMsg', { parentRef: pRef }), 2200);
    }

    // Attach real pendulum web swing to building/house/car!
    hero.groundedProp = null;
    hero.onStreet = false;
    hero.wallClimb = null;
    hero.parachute = false;
    hero.airJumpsLeft = 1;
    swing.active = true;
    swing.anchor = sh;
    var dx = hero.x - sh.x;
    var dy = hero.y - sh.y;
    swing.len = Math.max(60, Math.min(340, Math.hypot(dx, dy)));
    swing.phi = Math.atan2(dx, dy);
    var tangV = hero.vx * Math.cos(swing.phi) - hero.vy * Math.sin(swing.phi);
    if (Math.abs(tangV) < 130) {
      tangV = (sh.x >= hero.x ? 1 : -1) * 245;
    }
    swing.omega = tangV / swing.len;
    playSfx('thwip');
    spawnParticles(sh.x, sh.y, '#e0f2fe', 8, 120);
  }

  function releaseWebAction() {
    input.webHeld = false;
    els.webBtn.classList.remove('active');
    if (!swing.active) return;

    var tangV = swing.omega * swing.len;
    hero.vx = tangV * Math.cos(swing.phi) * 1.15;
    hero.vy = -tangV * Math.sin(swing.phi) * 1.15 - 105;
    if (Math.abs(input.joyX) > 0.15 || Math.abs(input.joyY) > 0.15) {
      hero.vx += input.joyX * 135;
      hero.vy += input.joyY * 90;
    }
    hero.airJumpsLeft = 1;
    swing.active = false;
    swing.anchor = null;
  }

  // Abilities: Sense, Zip, Web Map
  function triggerSense() {
    if (introActive || paused || levelComplete || versePopupOpen) return;
    if (senseCharges <= 0) {
      showToast(t('noSenseLeft'), 2000);
      return;
    }
    senseCharges -= 1;
    senseTimer = 6.5;
    playSfx('sense');
    var nextTarget = getNextUnlockedTarget();
    if (nextTarget) {
      updateInsightPill(nextTarget.parentNode || chainShards[0]);
      els.insightPill.setAttribute('aria-expanded', 'true');
      showToast(nextTarget.ref + ' — ' + (nextTarget.linkInsight || ''), 2800);
    }
    syncHud();
  }

  function triggerZip() {
    if (introActive || paused || levelComplete || versePopupOpen) return;
    if (zipCharges <= 0) {
      showToast(t('noZipLeft'), 1800);
      return;
    }
    var target = findAimedTarget();
    var dest = (target && target.type === 'shard') ? target.obj : getNextUnlockedTarget();
    if (!dest) return;

    zipCharges -= 1;
    swing.active = false;
    swing.anchor = null;
    hero.groundedProp = null;
    hero.onStreet = false;
    hero.wallClimb = null;
    hero.parachute = false;
    hero.zipping = true;
    hero.zipTarget = dest;
    hero.zipTimer = 0.28;
    playSfx('zip');
    spawnParticles(hero.x, hero.y, '#22d3ee', 12, 180);
    syncHud();
  }

  function completeCurrentLevel() {
    levelComplete = true;
    swing.active = false;
    input.webHeld = false;
    els.webBtn.classList.remove('active');
    state.completedLevels[state.level + ':' + state.modeDepth] = true;
    state.completedLevels[state.level] = true;
    saveState();

    var masteredCount = 0;
    for (var k in state.completedLevels) {
      if (Object.prototype.hasOwnProperty.call(state.completedLevels, k) && String(k).indexOf(':') === -1) {
        masteredCount += 1;
      }
    }
    var accuracyPct = Math.max(70, Math.round(100 - decoyHits * 6));
    if (typeof global.bdaReportProgress === 'function') {
      global.bdaReportProgress('scripture-web-swinger', Math.max(1, masteredCount), 8, accuracyPct);
    }

    playSfx('victory');
    renderCircleDiagram(els.completeCanvas, 260, chainShards, true);

    var counts = getConnectedCounts();
    els.completeMetrics.innerHTML =
      '<div class="sws-metric-pill"><span>' + t('chordsLbl') + '</span><strong>' + counts.done + '/' + counts.total + '</strong></div>' +
      '<div class="sws-metric-pill"><span>' + t('bombsLbl') + '</span><strong>' + bombsDefused + '</strong></div>' +
      '<div class="sws-metric-pill"><span>' + t('scrollsLbl') + '</span><strong>' + scrollsEarned + '</strong></div>';

    els.completeBackdrop.hidden = false;
  }

  function spawnBomb() {
    if (introActive || paused || levelComplete || versePopupOpen) return;
    var maxBombs = state.level <= 2 ? 2 : Math.min(5, 2 + Math.floor(state.level / 3));
    var activeCount = bombs.filter(function (b) { return !b.defused; }).length;
    if (activeCount >= maxBombs) return;

    var fromRight = Math.random() < 0.72;
    var sx = hero.x + (fromRight ? viewW * 0.62 : -viewW * 0.48);
    var sy = Math.max(120, Math.min(STREET_Y - 70, hero.y + (Math.random() - 0.5) * 200));
    var spd = 120 + Math.min(130, state.level * 9);
    bombs.push({
      x: sx,
      y: sy,
      vx: (fromRight ? -1 : 1) * spd,
      vy: (hero.y - sy) * 0.2,
      r: 17,
      spin: 0,
      defused: false
    });
  }

  var bombSpawnClock = 0;

  // Physics Step
  function stepPhysics(dt) {
    if (paused || levelComplete) return;

    if (versePopupOpen) {
      if (state.autoClosePopup && !els.vpAutobar.hidden) {
        var elapsed = performance.now() - versePopupAutoStart;
        var frac = Math.max(0, Math.min(1, 1 - elapsed / 4000));
        els.vpAutofill.style.transform = 'scaleX(' + frac.toFixed(3) + ')';
      }
      return;
    }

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

    if (input.jumpHeld) input.jumpHoldTime += dt;
    if (hero.coyoteTimer > 0) hero.coyoteTimer = Math.max(0, hero.coyoteTimer - dt);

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

    // Gently cruise taxis & vans along the 2.5D avenue
    for (var shIdx = 0; shIdx < shards.length; shIdx++) {
      var pr = shards[shIdx];
      if (pr.patrolRange > 0 && pr.patrolVx !== 0) {
        var deltaX = pr.patrolVx * dt;
        pr.x += deltaX;
        if (pr.x > pr.baseX + pr.patrolRange) {
          pr.x = pr.baseX + pr.patrolRange;
          pr.patrolVx = -Math.abs(pr.patrolVx);
        } else if (pr.x < pr.baseX - pr.patrolRange) {
          pr.x = pr.baseX - pr.patrolRange;
          pr.patrolVx = Math.abs(pr.patrolVx);
        }
        pr.leftX = pr.x - pr.w * 0.5;
        pr.rightX = pr.x + pr.w * 0.5;
        if (hero.groundedProp === pr) {
          hero.x += deltaX;
        }
      }
    }

    var prevHeroY = hero.y;

    // Zip Dash
    if (hero.zipping && hero.zipTarget) {
      hero.zipTimer -= dt;
      var zt = hero.zipTarget;
      var tx = zt.x;
      var ty = zt.topY - 24;
      hero.x += (tx - hero.x) * Math.min(1, dt * 15);
      hero.y += (ty - hero.y) * Math.min(1, dt * 15);
      if (hero.zipTimer <= 0 || Math.hypot(tx - hero.x, ty - hero.y) < 18) {
        hero.zipping = false;
        hero.x = tx;
        hero.y = ty;
        perchOnProp(zt);
      }
    } else if (hero.parachute && hero.parachuteTarget) {
      var pt = hero.parachuteTarget;
      var ptx = pt.x;
      var pty = pt.topY - 24;
      hero.x += (ptx - hero.x) * Math.min(1, dt * 4.5);
      hero.y += (pty - hero.y) * Math.min(1, dt * 4.5);
      if (Math.hypot(ptx - hero.x, pty - hero.y) < 16) {
        hero.parachute = false;
        perchOnProp(pt);
      }
    } else if (swing.active && swing.anchor) {
      // Real Pendulum Swing + Web-Crawl Up / Rappel Down
      var anc = swing.anchor;
      var reelUp = input.joyY < -0.25 || input.jumpHeld || input.keys.KeyW || input.keys.ArrowUp;
      var rappelDown = input.joyY > 0.35 || input.keys.KeyS || input.keys.ArrowDown;

      if (reelUp) {
        swing.len -= 190 * dt;
      } else if (rappelDown) {
        swing.len = Math.min(340, swing.len + 155 * dt);
      } else if (swing.len > 155 && Math.abs(swing.phi) < 0.85) {
        swing.len -= 22 * dt;
      }

      if (swing.len <= 44) {
        // Magnetically perch cleanly onto anchored building / house / car!
        swing.active = false;
        swing.anchor = null;
        input.webHeld = false;
        els.webBtn.classList.remove('active');
        hero.x = anc.x;
        hero.y = anc.topY - 24;
        perchOnProp(anc);
      } else {
        var pump = input.joyX * 4.8;
        var alpha = -(GRAVITY / swing.len) * Math.sin(swing.phi) + pump;
        swing.omega = (swing.omega + alpha * dt) * 0.996;
        swing.phi += swing.omega * dt;
        if (swing.phi > 2.35) { swing.phi = 2.35; swing.omega *= -0.45; }
        if (swing.phi < -2.35) { swing.phi = -2.35; swing.omega *= -0.45; }

        hero.x = anc.x + Math.sin(swing.phi) * swing.len;
        hero.y = anc.y + Math.cos(swing.phi) * swing.len;
        if (hero.y > STREET_Y - 24) {
          hero.y = STREET_Y - 24;
        }
        hero.vx = swing.omega * swing.len * Math.cos(swing.phi);
        hero.vy = -swing.omega * swing.len * Math.sin(swing.phi);
        if (Math.abs(hero.vx) > 15) hero.facing = hero.vx >= 0 ? 1 : -1;
      }
    } else if (hero.wallClimb) {
      // Wall-Crawling up/down building facade
      var wc = hero.wallClimb;
      var wp = wc.prop;
      var climbDir = 0;
      if (input.joyY < -0.15 || input.keys.KeyW || input.keys.ArrowUp) climbDir = -1;
      else if (input.joyY > 0.15 || input.keys.KeyS || input.keys.ArrowDown) climbDir = 1;

      hero.x = wc.side === -1 ? wp.leftX - 13 : wp.rightX + 13;
      hero.facing = wc.side === -1 ? 1 : -1;
      hero.vx = 0;
      hero.vy = 0;

      if (climbDir !== 0) {
        hero.y += climbDir * 225 * dt;
        hero.walkPhase += dt * 11;
      }

      if (hero.y <= wp.topY - 10) {
        // Crawl smoothly over edge right onto the rooftop!
        hero.wallClimb = null;
        hero.x = wc.side === -1 ? wp.leftX + 18 : wp.rightX - 18;
        perchOnProp(wp);
      } else if (hero.y >= STREET_Y - 24) {
        hero.wallClimb = null;
        hero.onStreet = true;
        hero.y = STREET_Y - 24;
        hero.airJumpsLeft = 1;
      } else if ((wc.side === -1 && input.joyX < -0.6) || (wc.side === 1 && input.joyX > 0.6)) {
        // Peel off wall horizontally
        hero.wallClimb = null;
        hero.vx = input.joyX * 185;
        hero.facing = input.joyX >= 0 ? 1 : -1;
      }
    } else if (hero.groundedProp) {
      var gp = hero.groundedProp;
      hero.vx = 0;
      hero.vy = 0;
      if (Math.abs(input.joyX) > 0.14) {
        hero.x += input.joyX * 235 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
        hero.walkPhase += dt * 12;
      }
      hero.y = gp.topY - 24;
      if (hero.x < gp.leftX - 10 || hero.x > gp.rightX + 10) {
        hero.groundedProp = null;
        hero.coyoteTimer = 0.13;
      }
    } else if (hero.onStreet) {
      hero.vx = 0;
      hero.vy = 0;
      if (Math.abs(input.joyX) > 0.14) {
        hero.x += input.joyX * 285 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
        hero.walkPhase += dt * 13;
      }
      hero.y = STREET_Y - 24;
    } else {
      // Airborne Ballistic Flight
      hero.vy += GRAVITY * dt;
      if (Math.abs(input.joyX) > 0.15) {
        hero.vx += input.joyX * 280 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
      }
      hero.vx *= 0.994;
      hero.x += hero.vx * dt;
      hero.y += hero.vy * dt;
    }

    // Clamp horizontal bounds gently
    if (hero.x < worldBounds.minX) { hero.x = worldBounds.minX; hero.vx = Math.abs(hero.vx) * 0.5; }
    if (hero.x > worldBounds.maxX) { hero.x = worldBounds.maxX; hero.vx = -Math.abs(hero.vx) * 0.5; }

    // Cityscape Collision: Rooftops, Cars, Wall-Crawl & Sidewalk/Street
    if (!hero.parachute && !hero.zipping && !hero.groundedProp && !hero.onStreet && !hero.wallClimb) {
      for (var i = 0; i < shards.length; i++) {
        var sh = shards[i];

        // Close swing-by touch connects unlocked node cleanly
        if (swing.active && !sh.isDecoy && sh.unlocked && !sh.connected && Math.hypot(hero.x - sh.x, hero.y - sh.y) < 42) {
          connectNode(sh, 'swing');
          break;
        }

        // Rooftop / Vehicle Hood Landing
        if (!swing.active && hero.vy >= 0 && hero.x >= sh.leftX - 12 && hero.x <= sh.rightX + 12 &&
            prevHeroY + 24 <= sh.topY + 18 && hero.y + 24 >= sh.topY - 4) {
          perchOnProp(sh);
          break;
        }

        // Building / House Wall-Crawl Engagement
        if (!swing.active && sh.crawlable && hero.y > sh.topY + 4 && hero.y < STREET_Y - 12) {
          if (Math.abs(hero.x - (sh.leftX - 12)) < 16 && (hero.vx > 8 || input.joyX > 0.25)) {
            hero.wallClimb = { prop: sh, side: -1 };
            hero.x = sh.leftX - 13;
            hero.vx = 0;
            hero.vy = 0;
            hero.facing = 1;
            hero.airJumpsLeft = 1;
            break;
          }
          if (Math.abs(hero.x - (sh.rightX + 12)) < 16 && (hero.vx < -8 || input.joyX < -0.25)) {
            hero.wallClimb = { prop: sh, side: 1 };
            hero.x = sh.rightX + 13;
            hero.vx = 0;
            hero.vy = 0;
            hero.facing = -1;
            hero.airJumpsLeft = 1;
            break;
          }
        }
      }

      // Grounded Street / Sidewalk Surface (0 bottomless falls!)
      if (!hero.groundedProp && !hero.wallClimb && !swing.active && hero.y >= STREET_Y - 24 && hero.vy >= 0) {
        hero.y = STREET_Y - 24;
        hero.vy = 0;
        hero.vx *= 0.65;
        hero.onStreet = true;
        hero.airJumpsLeft = 1;
      }
    }

    // Emergency Silk-Parachute Rescue fallback (safety guard only)
    if (hero.y > worldBounds.cloudFloorY && !hero.parachute) {
      swing.active = false;
      swing.anchor = null;
      hero.parachute = true;
      hero.parachuteTarget = chainShards[0];
      playSfx('rescue');
      showToast(t('rescueMsg'), 2300);
    }

    // Bombs Update
    bombSpawnClock += dt;
    var spawnInterval = Math.max(3.0, 6.4 - state.level * 0.24);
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
        hero.groundedProp = null;
        hero.onStreet = false;
        hero.wallClimb = null;
        hero.vy = -250;
        hero.vx = (hero.x < bm.x ? -1 : 1) * 190;
        playSfx('boom');
        spawnParticles(bm.x, bm.y, '#f43f5e', 14, 190);
        showToast(t('bombHit'), 2000);
      } else if (Math.abs(bm.x - hero.x) > viewW * 1.4) {
        bombs.splice(b, 1);
      }
    }

    // Patch Beam decay
    for (var pb = patchBeams.length - 1; pb >= 0; pb--) {
      patchBeams[pb].life -= dt;
      if (patchBeams[pb].life <= 0) patchBeams.splice(pb, 1);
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
    var targetCamY = hero.y - viewH * 0.48;
    targetCamX = Math.max(-100, Math.min(worldBounds.maxX - viewW * 0.72, targetCamX));
    targetCamY = Math.max(-110, Math.min(STREET_Y + 125 - viewH * 0.85, targetCamY));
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
      top: isLight ? '#2563eb' : '#050814',
      mid: isLight ? '#60a5fa' : accent,
      horizon: isLight ? '#fde68a' : '#131d36',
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
    skyGrad.addColorStop(0.58, pal.mid);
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
      wCtx.fillStyle = 'rgba(255, 250, 230, ' + (pal.isLight ? tw * 0.25 : tw * 0.85) + ')';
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

    // 3. Distant 2.5D Skyline Silhouette Parallax
    wCtx.fillStyle = pal.isLight ? 'rgba(30, 58, 138, 0.22)' : 'rgba(6, 11, 26, 0.72)';
    for (var s = 0; s < citySpireCache.length; s++) {
      var sp = citySpireCache[s];
      var sx = ((sp.x - camera.x * 0.22) % (viewW + 420) + (viewW + 420)) % (viewW + 420) - 120;
      var sy = viewH - sp.h * 0.82;
      wCtx.fillRect(sx, sy, sp.w, sp.h);
      if (sp.spire) {
        wCtx.beginPath();
        wCtx.moveTo(sx, sy);
        wCtx.lineTo(sx + sp.w * 0.5, sy - 30);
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

    // High Sky Clouds
    for (var cl = 0; cl < clouds.length; cl++) {
      var cObj = clouds[cl];
      var cx = cObj.x + ((nowSec * cObj.speed) % 420);
      var cy = cObj.yOffset;
      wCtx.fillStyle = pal.isLight ? 'rgba(255, 255, 255, 0.65)' : 'rgba(226, 232, 240, 0.1)';
      wCtx.beginPath();
      wCtx.ellipse(cx, cy, cObj.w * 0.5, cObj.h * 0.45, 0, 0, Math.PI * 2);
      wCtx.fill();
    }

    // 4. 2.5D City Sidewalk & Paved Avenue Street
    drawCityStreet(pal, nowSec);

    // 5. Dotted Guide Threads for Unlocked Unconnected Nodes (2.5D tree visualization!)
    for (var gIdx = 0; gIdx < chainShards.length; gIdx++) {
      var nd = chainShards[gIdx];
      if (nd.unlocked && !nd.connected && nd.parentNode) {
        var pnd = nd.parentNode;
        var gmx = (pnd.x + nd.x) * 0.5;
        var gmy = Math.min(pnd.y, nd.y) - 85;
        wCtx.save();
        wCtx.setLineDash([6, 8]);
        wCtx.lineDashOffset = -nowSec * 28;
        wCtx.strokeStyle = 'rgba(34, 211, 238, 0.58)';
        wCtx.lineWidth = 2.2;
        wCtx.beginPath();
        wCtx.moveTo(pnd.x, pnd.y - 10);
        wCtx.quadraticCurveTo(gmx, gmy, nd.x, nd.y - 10);
        wCtx.stroke();
        wCtx.restore();
      }
    }

    // 6. Patched Cross-Reference Chords (Luminous Rainbow Arcs!)
    for (var ch = 0; ch < patchedChords.length; ch++) {
      var chord = patchedChords[ch];
      var mx = (chord.a.x + chord.b.x) * 0.5;
      var my = Math.min(chord.a.y, chord.b.y) - 105;
      gCtx.strokeStyle = 'hsla(' + chord.hue + ', 92%, 64%, 0.78)';
      gCtx.lineWidth = 4.2;
      gCtx.beginPath();
      gCtx.moveTo(chord.a.x, chord.a.y - 10);
      gCtx.quadraticCurveTo(mx, my, chord.b.x, chord.b.y - 10);
      gCtx.stroke();

      wCtx.strokeStyle = '#ffffff';
      wCtx.lineWidth = 1.5;
      wCtx.beginPath();
      wCtx.moveTo(chord.a.x, chord.a.y - 10);
      wCtx.quadraticCurveTo(mx, my, chord.b.x, chord.b.y - 10);
      wCtx.stroke();
    }

    // Sense Guiding Laser to Next Unlocked Target
    var trueTarget = getNextUnlockedTarget();
    if (senseTimer > 0 && trueTarget) {
      gCtx.save();
      gCtx.setLineDash([8, 8]);
      gCtx.strokeStyle = 'rgba(253, 230, 138, 0.9)';
      gCtx.lineWidth = 3.2;
      gCtx.beginPath();
      gCtx.moveTo(hero.x, hero.y);
      gCtx.lineTo(trueTarget.x, trueTarget.y);
      gCtx.stroke();
      gCtx.restore();
    }

    // 7. Render 2.5D Buildings, Houses, Shops & Vehicles (No Vertical Pipes!)
    var aimed = findAimedTarget();
    // Draw non-vehicle buildings first, then street vehicles in front!
    for (var pass = 0; pass < 2; pass++) {
      var drawVehicles = pass === 1;
      for (var k = 0; k < shards.length; k++) {
        var sh = shards[k];
        if (Boolean(sh.isVehicle) !== drawVehicles) continue;
        var isTarget = !sh.isDecoy && sh.unlocked && !sh.connected;
        var isAimed = aimed && aimed.type === 'shard' && aimed.obj === sh;
        drawCityProp(sh, isTarget, isAimed, nowSec, pal);
      }
    }

    // 8. Distortion Bombs
    for (var b = 0; b < bombs.length; b++) {
      var bm = bombs[b];
      if (bm.defused) continue;
      var isBombAimed = aimed && aimed.type === 'bomb' && aimed.obj === bm;
      drawDistortionBomb(bm, isBombAimed);
    }

    // 9. Aim Reticle & Active Silk Web Tether & Patch Beams
    if (aimed && !swing.active) {
      var aObj = aimed.obj;
      gCtx.strokeStyle = aimed.type === 'bomb' ? '#f43f5e' : '#22d3ee';
      gCtx.lineWidth = 2.4;
      gCtx.beginPath();
      gCtx.arc(aObj.x, aObj.y, (aObj.r || 24) + 10 + Math.sin(nowSec * 8) * 2.5, 0, Math.PI * 2);
      gCtx.stroke();

      wCtx.save();
      wCtx.setLineDash([5, 6]);
      wCtx.strokeStyle = 'rgba(103, 232, 249, 0.5)';
      wCtx.lineWidth = 1.6;
      wCtx.beginPath();
      wCtx.moveTo(hero.x, hero.y - 6);
      wCtx.lineTo(aObj.x, aObj.y);
      wCtx.stroke();
      wCtx.restore();
    }

    for (var pbi = 0; pbi < patchBeams.length; pbi++) {
      var beam = patchBeams[pbi];
      var bAlpha = Math.max(0, beam.life / beam.maxLife);
      gCtx.strokeStyle = 'rgba(253, 230, 138, ' + bAlpha + ')';
      gCtx.lineWidth = 5 * bAlpha;
      gCtx.beginPath();
      gCtx.moveTo(beam.x1, beam.y1);
      gCtx.lineTo(beam.x2, beam.y2);
      gCtx.stroke();
    }

    if (swing.active && swing.anchor) {
      gCtx.strokeStyle = 'rgba(103, 232, 249, 0.75)';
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

    // 10. Berean Web-Weaver Hero
    drawBereanHero(hero.x, hero.y, hero.facing, swing.active, hero.parachute);

    // 11. FX Particles & Floating Popups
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

  function drawCityStreet(pal, nowSec) {
    var startX = worldBounds.minX - 280;
    var spanW = (worldBounds.maxX - worldBounds.minX) + 700;

    // Sidewalk Deck
    wCtx.fillStyle = pal.isLight ? '#cbd5e1' : '#334155';
    wCtx.fillRect(startX, STREET_Y, spanW, 20);
    wCtx.fillStyle = pal.isLight ? '#94a3b8' : '#1e293b';
    wCtx.fillRect(startX, STREET_Y + 18, spanW, 5);

    // Paved Asphalt Avenue
    var roadGrad = wCtx.createLinearGradient(0, STREET_Y + 23, 0, STREET_Y + 130);
    roadGrad.addColorStop(0, pal.isLight ? '#475569' : '#111827');
    roadGrad.addColorStop(1, pal.isLight ? '#1e293b' : '#030712');
    wCtx.fillStyle = roadGrad;
    wCtx.fillRect(startX, STREET_Y + 23, spanW, 260);

    // Dashed Avenue Lane Striping
    wCtx.fillStyle = 'rgba(253, 224, 71, 0.72)';
    for (var lx = startX; lx < startX + spanW; lx += 72) {
      wCtx.fillRect(lx, STREET_Y + 58, 38, 4);
    }

    // Crosswalk near Clocktower
    wCtx.fillStyle = 'rgba(248, 250, 252, 0.55)';
    for (var cw = 0; cw < 4; cw++) {
      wCtx.fillRect(285, STREET_Y + 28 + cw * 14, 34, 7);
    }

    // Streetlamps & City Trees in sidewalk gaps
    for (var d = 0; d < streetDecor.length; d++) {
      var dec = streetDecor[d];
      if (dec.kind === 'lamp') {
        wCtx.fillStyle = '#475569';
        wCtx.fillRect(dec.x - 2, STREET_Y - 76, 4, 76);
        wCtx.fillStyle = '#fde68a';
        wCtx.beginPath();
        wCtx.arc(dec.x, STREET_Y - 78, 5.5, 0, Math.PI * 2);
        wCtx.fill();

        gCtx.fillStyle = 'rgba(253, 230, 138, 0.24)';
        gCtx.beginPath();
        gCtx.arc(dec.x, STREET_Y - 78, 24 + Math.sin(nowSec * 2 + d) * 2, 0, Math.PI * 2);
        gCtx.fill();
      } else {
        wCtx.fillStyle = '#78350f';
        wCtx.fillRect(dec.x - 4, STREET_Y - 34, 8, 34);
        wCtx.fillStyle = pal.isLight ? '#15803d' : '#166534';
        wCtx.beginPath();
        wCtx.arc(dec.x, STREET_Y - 48, 22, 0, Math.PI * 2);
        wCtx.arc(dec.x - 12, STREET_Y - 40, 15, 0, Math.PI * 2);
        wCtx.arc(dec.x + 12, STREET_Y - 40, 15, 0, Math.PI * 2);
        wCtx.fill();
      }
    }
  }

  function drawCityProp(sh, isTarget, isAimed, nowSec, pal) {
    var x = sh.x;
    var w = sh.w;
    var h = sh.h;
    var left = x - w * 0.5;
    var top = sh.topY;
    var depth = 14;
    var k = sh.propKind;

    if (k === 'landmark') {
      // Grand Clocktower / Stone Library
      wCtx.fillStyle = sh.connected ? '#b45309' : '#334155';
      wCtx.fillRect(left + w, top + 40, depth, h - 40);
      var stoneGrad = wCtx.createLinearGradient(left, top, left + w, top + h);
      stoneGrad.addColorStop(0, sh.connected ? '#fef3c7' : '#e2e8f0');
      stoneGrad.addColorStop(1, sh.connected ? '#d97706' : '#64748b');
      wCtx.fillStyle = stoneGrad;
      wCtx.fillRect(left, top + 36, w, h - 36);

      // Stepped Base & Arch Door
      wCtx.fillStyle = '#475569';
      wCtx.fillRect(left - 8, sh.bottomY - 14, w + 16, 14);
      wCtx.fillStyle = '#1e293b';
      wCtx.beginPath();
      wCtx.roundRect(x - 16, sh.bottomY - 58, 32, 44, [16, 16, 0, 0]);
      wCtx.fill();

      // Spire & Pediment
      wCtx.fillStyle = sh.connected ? '#f59e0b' : '#1e3a8a';
      wCtx.beginPath();
      wCtx.moveTo(left - 6, top + 36);
      wCtx.lineTo(x, top - 2);
      wCtx.lineTo(left + w + 6, top + 36);
      wCtx.closePath();
      wCtx.fill();

      // Glowing Clockface
      wCtx.fillStyle = '#fffbeb';
      wCtx.beginPath();
      wCtx.arc(x, top + 84, 24, 0, Math.PI * 2);
      wCtx.fill();
      wCtx.strokeStyle = '#92400e';
      wCtx.lineWidth = 3;
      wCtx.stroke();
      wCtx.strokeStyle = '#0f172a';
      wCtx.lineWidth = 2.2;
      wCtx.beginPath();
      wCtx.moveTo(x, top + 84);
      wCtx.lineTo(x + Math.cos(nowSec * 0.4) * 14, top + 84 + Math.sin(nowSec * 0.4) * 14);
      wCtx.moveTo(x, top + 84);
      wCtx.lineTo(x, top + 68);
      wCtx.stroke();
    } else if (k === 'skyscraper') {
      // 2.5D Glass & Steel Tower
      wCtx.fillStyle = '#0f172a';
      wCtx.fillRect(left + w, top + 6, depth, h - 6);
      var skGrad = wCtx.createLinearGradient(left, top, left + w, top + h);
      skGrad.addColorStop(0, sh.isDecoy ? '#4c1d95' : (sh.connected ? '#1e3a8a' : '#1e293b'));
      skGrad.addColorStop(1, sh.isDecoy ? '#2e1065' : '#0f172a');
      wCtx.fillStyle = skGrad;
      wCtx.fillRect(left, top, w, h);

      // Cornice
      wCtx.fillStyle = sh.connected ? '#fde68a' : '#64748b';
      wCtx.fillRect(left - 3, top, w + 6, 8);

      // Lit Window Grid
      var rows = Math.floor((h - 32) / 26);
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < 3; c++) {
          var lit = ((r + c + sh.bookIdx) % 3) !== 0;
          wCtx.fillStyle = lit ? (sh.connected ? '#fde68a' : '#38bdf8') : 'rgba(15, 23, 42, 0.8)';
          wCtx.fillRect(left + 12 + c * 30, top + 18 + r * 26, 20, 15);
        }
      }
    } else if (k === 'brownstone') {
      // Brick Apartment with Stoop
      wCtx.fillStyle = '#451a03';
      wCtx.fillRect(left + w, top + 6, depth, h - 6);
      wCtx.fillStyle = sh.isDecoy ? '#581c87' : (sh.connected ? '#b45309' : '#9a3412');
      wCtx.fillRect(left, top, w, h);
      wCtx.fillStyle = '#d6d3d1';
      wCtx.fillRect(left - 4, top, w + 8, 9);

      // Windows
      var bRows = Math.floor((h - 46) / 34);
      for (var br = 0; br < bRows; br++) {
        for (var bc = 0; bc < 3; bc++) {
          wCtx.fillStyle = (br + bc) % 2 === 0 ? '#fef08a' : '#1e293b';
          wCtx.fillRect(left + 12 + bc * 31, top + 18 + br * 34, 18, 22);
        }
      }
      // Front Stoop
      wCtx.fillStyle = '#78716c';
      wCtx.fillRect(x - 16, sh.bottomY - 22, 32, 22);
      wCtx.fillStyle = '#292524';
      wCtx.fillRect(x - 10, sh.bottomY - 40, 20, 20);
    } else if (k === 'house') {
      // Pitched-Roof Home with Chimney & Porch
      var bodyTop = top + 40;
      var bodyH = h - 40;
      wCtx.fillStyle = '#475569';
      wCtx.fillRect(left + w, bodyTop, depth - 2, bodyH);
      wCtx.fillStyle = sh.isDecoy ? '#6b21a8' : (sh.connected ? '#fef3c7' : '#e2e8f0');
      wCtx.fillRect(left, bodyTop, w, bodyH);

      // Chimney
      wCtx.fillStyle = '#991b1b';
      wCtx.fillRect(left + w - 26, top + 6, 14, 28);

      // Pitched Roof (with flat walkable ridge badge!)
      wCtx.fillStyle = sh.isDecoy ? '#4c1d95' : (sh.connected ? '#b45309' : '#1e3a8a');
      wCtx.beginPath();
      wCtx.moveTo(left - 8, bodyTop);
      wCtx.lineTo(x - 24, top);
      wCtx.lineTo(x + 24, top);
      wCtx.lineTo(left + w + 8, bodyTop);
      wCtx.closePath();
      wCtx.fill();

      // Warm Windows & Door
      wCtx.fillStyle = '#fde047';
      wCtx.fillRect(left + 14, bodyTop + 20, 22, 22);
      wCtx.fillRect(left + w - 36, bodyTop + 20, 22, 22);
      wCtx.fillStyle = '#7c2d12';
      wCtx.fillRect(x - 11, sh.bottomY - 38, 22, 38);
    } else if (k === 'shop') {
      // Corner Bookstore / Bakery with Striped Awning
      wCtx.fillStyle = '#334155';
      wCtx.fillRect(left + w, top + 6, depth, h - 6);
      wCtx.fillStyle = sh.isDecoy ? '#5b21b6' : (sh.connected ? '#fef3c7' : '#cbd5e1');
      wCtx.fillRect(left, top, w, h);

      // Upper Windows
      wCtx.fillStyle = '#1e293b';
      wCtx.fillRect(left + 16, top + 16, 24, 24);
      wCtx.fillRect(left + w - 40, top + 16, 24, 24);

      // Striped Awning
      var awnY = top + 54;
      for (var st = 0; st < 6; st++) {
        wCtx.fillStyle = st % 2 === 0 ? (sh.isDecoy ? '#9333ea' : '#dc2626') : '#f8fafc';
        wCtx.fillRect(left - 4 + st * ((w + 8) / 6), awnY, (w + 8) / 6 + 1, 18);
      }

      // Display Window
      wCtx.fillStyle = '#fef08a';
      wCtx.fillRect(left + 12, awnY + 24, w - 24, 34);
    } else if (k === 'car' || k === 'taxi' || k === 'van') {
      // Grounded 2.5D Street Vehicles
      var bodyCol = k === 'taxi' ? '#facc15' : (k === 'van' ? (sh.isDecoy ? '#7e22ce' : '#0284c7') : (sh.isDecoy ? '#9333ea' : '#dc2626'));
      var wheelR = 11;
      var bodyBottom = sh.bottomY - 10;

      if (k === 'van') {
        wCtx.fillStyle = bodyCol;
        wCtx.beginPath();
        wCtx.roundRect(left, top + 6, w, bodyBottom - (top + 6), [10, 14, 4, 4]);
        wCtx.fill();
        // Windshield
        wCtx.fillStyle = '#bae6fd';
        wCtx.fillRect(left + w - 34, top + 14, 24, 20);
        wCtx.fillRect(left + 12, top + 14, 52, 18);
      } else {
        // Car / Taxi Lower Body
        wCtx.fillStyle = bodyCol;
        wCtx.beginPath();
        wCtx.roundRect(left, top + 16, w, bodyBottom - (top + 16), 8);
        wCtx.fill();
        // Cabin
        wCtx.beginPath();
        wCtx.moveTo(left + 20, top + 16);
        wCtx.lineTo(left + 32, top);
        wCtx.lineTo(left + w - 28, top);
        wCtx.lineTo(left + w - 16, top + 16);
        wCtx.closePath();
        wCtx.fill();
        // Windows
        wCtx.fillStyle = '#bae6fd';
        wCtx.beginPath();
        wCtx.moveTo(left + 26, top + 15);
        wCtx.lineTo(left + 35, top + 4);
        wCtx.lineTo(left + w - 31, top + 4);
        wCtx.lineTo(left + w - 22, top + 15);
        wCtx.closePath();
        wCtx.fill();

        if (k === 'taxi') {
          wCtx.fillStyle = '#111827';
          for (var tx = 0; tx < 6; tx++) {
            if (tx % 2 === 0) wCtx.fillRect(left + 12 + tx * 12, top + 24, 10, 5);
          }
          wCtx.fillStyle = '#fef9c3';
          wCtx.fillRect(x - 12, top - 8, 24, 8);
        }
      }

      // Headlights & Wheels
      wCtx.fillStyle = '#fef08a';
      wCtx.fillRect(left + w - 6, top + 22, 6, 8);
      wCtx.fillStyle = '#0f172a';
      wCtx.beginPath();
      wCtx.arc(left + 24, sh.bottomY - 8, wheelR, 0, Math.PI * 2);
      wCtx.arc(left + w - 24, sh.bottomY - 8, wheelR, 0, Math.PI * 2);
      wCtx.fill();
      wCtx.fillStyle = '#cbd5e1';
      wCtx.beginPath();
      wCtx.arc(left + 24, sh.bottomY - 8, 5, 0, Math.PI * 2);
      wCtx.arc(left + w - 24, sh.bottomY - 8, 5, 0, Math.PI * 2);
      wCtx.fill();
    }

    // Glowing Beacon Halo for Unlocked Target or Aimed Prop
    if (isTarget || isAimed || sh.connected) {
      var glowColor = isTarget
        ? 'rgba(34, 211, 238, ' + (senseTimer > 0 ? (0.62 + 0.35 * Math.sin(nowSec * 7)) : (0.35 + 0.2 * Math.sin(nowSec * 4))) + ')'
        : (isAimed ? 'rgba(103, 232, 249, 0.55)' : 'rgba(250, 204, 21, 0.25)');
      gCtx.strokeStyle = glowColor;
      gCtx.lineWidth = isTarget ? 4 : 2.5;
      gCtx.beginPath();
      gCtx.arc(x, sh.y - 12, 32, 0, Math.PI * 2);
      gCtx.stroke();
    }

    // Crisp Rooftop Reference Sign
    var signY = sh.y - 26;
    var lockedNode = !sh.isDecoy && !sh.unlocked;
    wCtx.strokeStyle = '#64748b';
    wCtx.lineWidth = 2.5;
    wCtx.beginPath();
    wCtx.moveTo(x, sh.topY);
    wCtx.lineTo(x, signY + 18);
    wCtx.stroke();

    wCtx.save();
    wCtx.globalAlpha = lockedNode ? 0.58 : 1;
    wCtx.fillStyle = pal.isLight ? 'rgba(15, 23, 42, 0.92)' : 'rgba(7, 11, 24, 0.9)';
    wCtx.beginPath();
    wCtx.roundRect(x - 48, signY - 6, 96, 26, 8);
    wCtx.fill();
    wCtx.strokeStyle = sh.connected ? '#fde68a' : (sh.isDecoy ? '#a78bfa' : (sh.unlocked ? '#22d3ee' : '#64748b'));
    wCtx.lineWidth = sh.unlocked && !sh.connected ? 2 : 1.4;
    wCtx.stroke();

    var labelTxt = sh.ref;
    if (lockedNode && sh.tier > 1) {
      labelTxt = '\uD83D\uDD12 ' + sh.ref;
    } else if (sh.connected && sh.tier > 1) {
      labelTxt = '\u2713 ' + sh.ref;
    }
    wCtx.fillStyle = sh.connected ? '#fde68a' : '#f8fafc';
    wCtx.font = '800 11px Inter, sans-serif';
    wCtx.textAlign = 'center';
    wCtx.textBaseline = 'middle';
    wCtx.fillText(labelTxt, x, signY + 7);
    wCtx.restore();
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

    var morph = 0;
    if (introTime >= 2.2) {
      morph = easeInOutCubic(Math.min(1, (introTime - 2.2) / 1.9));
    }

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

    wCtx.save();
    wCtx.globalAlpha = Math.max(0.25, 1 - shatter * 0.75);
    for (var b = 0; b < 66; b++) {
      var pt = bookPos(b, shatter);
      wCtx.fillStyle = b < 39 ? '#fbbf24' : '#38bdf8';
      wCtx.fillRect(pt.x - 1.5, pt.y - 3, 3, 6);
    }

    var markers = [0, 18, 22, 39, 44, 65];
    wCtx.font = '700 11px Inter, sans-serif';
    wCtx.textAlign = 'center';
    for (var m = 0; m < markers.length; m++) {
      var mp = bookPos(markers[m], shatter);
      wCtx.fillStyle = '#fde68a';
      wCtx.fillText(BOOKS_66[markers[m]], mp.x, mp.y - 10);
    }
    wCtx.restore();

    var revealProgress = Math.min(1, introTime / 1.85);
    var totalArches = Math.ceil(introArches.length * revealProgress);
    for (var a = 0; a < totalArches; a++) {
      var arc = introArches[a];
      var p1 = bookPos(arc.aBook, shatter);
      var p2 = bookPos(arc.bBook, shatter);
      var span = Math.abs(arc.bBook - arc.aBook) / 65;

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

    if (introTime >= 6.45) {
      var act4 = easeInOutCubic(Math.min(1, (introTime - 6.45) / 1.25));
      var hx = viewW * 0.12 + (cx - viewW * 0.12) * act4;
      var hy = viewH * 0.18 + (cy + 20 - viewH * 0.18) * act4 - Math.sin(act4 * Math.PI) * 90;

      // Root Clocktower Top Perch
      wCtx.fillStyle = '#fef3c7';
      wCtx.beginPath();
      wCtx.roundRect(cx - 48, cy + 44, 96, 26, 8);
      wCtx.fill();
      wCtx.fillStyle = '#0f172a';
      wCtx.font = '800 12px Inter, sans-serif';
      wCtx.textAlign = 'center';
      wCtx.textBaseline = 'middle';
      wCtx.fillText(currentStage.rootRef || 'Isa 7:14', cx, cy + 57);

      wCtx.strokeStyle = '#e0f2fe';
      wCtx.lineWidth = 2.4;
      wCtx.beginPath();
      wCtx.moveTo(hx, hy - 8);
      wCtx.lineTo(cx, cy + 44);
      wCtx.stroke();

      drawBereanHero(hx, hy, 1, act4 < 0.85, false);
    }
  }

  function drawDistortionBomb(bm, isAimed) {
    wCtx.save();
    wCtx.translate(bm.x, bm.y);
    wCtx.rotate(bm.spin);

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
    var tilt = swinging
      ? Math.max(-0.55, Math.min(0.55, swing.omega * 0.28))
      : (hero.wallClimb ? -0.18 * hero.facing : hero.vx * 0.0007);
    wCtx.rotate(tilt);
    wCtx.scale(facing, 1);

    var stride = (hero.groundedProp || hero.onStreet || hero.wallClimb) ? Math.sin(hero.walkPhase) * 6 : 0;

    // Legs
    wCtx.strokeStyle = '#1d4ed8';
    wCtx.lineWidth = 6.5;
    wCtx.lineCap = 'round';
    wCtx.beginPath();
    wCtx.moveTo(-4, 6);
    wCtx.lineTo(swinging ? -12 : (-7 + stride), swinging ? 18 : 20);
    wCtx.moveTo(4, 6);
    wCtx.lineTo(swinging ? 12 : (7 - stride), swinging ? 14 : 20);
    wCtx.stroke();

    // Crimson Boots
    wCtx.strokeStyle = '#dc2626';
    wCtx.lineWidth = 7;
    wCtx.beginPath();
    wCtx.moveTo(swinging ? -12 : (-7 + stride), swinging ? 18 : 20);
    wCtx.lineTo(swinging ? -15 : (-8 + stride), 24);
    wCtx.moveTo(swinging ? 12 : (7 - stride), swinging ? 14 : 20);
    wCtx.lineTo(swinging ? 16 : (9 - stride), 24);
    wCtx.stroke();

    // Torso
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

    // Arms
    wCtx.strokeStyle = '#dc2626';
    wCtx.lineWidth = 5.5;
    wCtx.beginPath();
    wCtx.moveTo(4, -5);
    wCtx.lineTo(swinging || hero.wallClimb ? 15 : 13, swinging || hero.wallClimb ? -16 : -2);
    wCtx.moveTo(-5, -5);
    wCtx.lineTo(-13, 3);
    wCtx.stroke();

    // Mask Head
    wCtx.fillStyle = '#dc2626';
    wCtx.beginPath();
    wCtx.arc(0, -17, 11.5, 0, Math.PI * 2);
    wCtx.fill();
    wCtx.strokeStyle = '#0f172a';
    wCtx.lineWidth = 1.8;
    wCtx.stroke();

    // White Eye Lenses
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

  // Circular 66-Book Tree Diagram Renderer
  function renderCircleDiagram(canvas, size, nodes, showAll) {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    var cx = size * 0.5;
    var cy = size * 0.5;
    var r = size * 0.39;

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

    for (var i = 0; i < nodes.length; i++) {
      var n2 = nodes[i];
      var n1 = n2.parentNode;
      if (!n1) continue;
      var a1 = -Math.PI * 0.5 + (n1.bookIdx / 65) * Math.PI * 2;
      var a2 = -Math.PI * 0.5 + (n2.bookIdx / 65) * Math.PI * 2;
      var p1x = cx + Math.cos(a1) * r;
      var p1y = cy + Math.sin(a1) * r;
      var p2x = cx + Math.cos(a2) * r;
      var p2y = cy + Math.sin(a2) * r;

      var active = showAll || (n1.connected && n2.connected);
      ctx.save();
      if (!active) ctx.setLineDash([4, 5]);
      ctx.strokeStyle = active ? 'hsl(' + ((i * 44 + 28) % 360) + ', 92%, 62%)' : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = active ? 2.8 : 1.3;
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.quadraticCurveTo(cx, cy, p2x, p2y);
      ctx.stroke();
      ctx.restore();
    }

    ctx.font = '700 9px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (var j = 0; j < nodes.length; j++) {
      var nd = nodes[j];
      var angN = -Math.PI * 0.5 + (nd.bookIdx / 65) * Math.PI * 2;
      var nx = cx + Math.cos(angN) * r;
      var ny = cy + Math.sin(angN) * r;
      var lit = showAll || nd.connected;

      ctx.fillStyle = lit ? '#fde68a' : '#475569';
      ctx.beginPath();
      ctx.arc(nx, ny, lit ? 4.5 : 3, 0, Math.PI * 2);
      ctx.fill();

      if (nodes.length <= 12 || lit) {
        var lx = cx + Math.cos(angN) * (r + 18);
        var ly = cy + Math.sin(angN) * (r + 18);
        ctx.fillStyle = lit ? '#f8fafc' : 'rgba(203, 213, 225, 0.5)';
        ctx.fillText(nd.ref, lx, ly);
      }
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
    syncDepthPills();
    renderPatchedLog();
    els.pauseBackdrop.hidden = false;
    els.pauseClose.focus();
  }

  function closePauseModal() {
    els.pauseBackdrop.hidden = true;
    paused = false;
    lastFrameMs = performance.now();
  }

  function renderPatchedLog() {
    var html = [];
    for (var i = 0; i < chainShards.length; i++) {
      var sh = chainShards[i];
      if (!sh.connected) continue;
      html.push(
        '<div class="sws-log-item">' +
          '<strong>T' + sh.tier + ' \u00B7 ' + escapeHtml(sh.parentRef ? (sh.parentRef + ' \u21C4 ' + sh.ref) : sh.ref) + '</strong> — ' + escapeHtml(sh.text) +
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
        '<div class="sws-webmap-card' + (sh.connected ? '' : ' locked') + '">' +
          '<strong>T' + sh.tier + ' \u00B7 ' + escapeHtml(sh.parentRef ? (sh.parentRef + ' \u21C4 ' + sh.ref) : sh.ref) + '</strong>' +
          (sh.connected
            ? '<div>' + escapeHtml(sh.text) + '</div><div style="opacity:0.8;margin-top:3px;font-size:11.5px;">' + escapeHtml(sh.linkInsight) + '</div>'
            : '<div>' + (sh.unlocked ? 'Unlocked on the street — swing, climb, or shoot a web to connect!' : escapeHtml(t('lockedTierMsg', { parentRef: sh.parentRef || currentStage.rootRef }))) + '</div>') +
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
    lastFrameMs = performance.now();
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
      opts.push({ lvl: 1, label: 'Lv 1: ' + resolveStageGraph(1, state.modeDepth).title });
      opts.push({ lvl: 5, label: 'Lv 5: ' + resolveStageGraph(5, state.modeDepth).title });
    } else if (pack === 'endless') {
      var start = Math.max(9, state.level >= 9 ? state.level - 2 : 9);
      for (var lv = start; lv <= start + 14; lv++) {
        opts.push({ lvl: lv, label: 'Lv ' + lv + ': ' + resolveStageGraph(lv, state.modeDepth).title });
      }
      if (state.level > start + 14) {
        opts.push({ lvl: state.level, label: 'Lv ' + state.level + ': ' + currentStage.title });
      }
    } else {
      for (var c = 1; c <= 8; c++) {
        opts.push({ lvl: c, label: 'Lv ' + c + ': ' + resolveStageGraph(c, state.modeDepth).title });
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

  function applyDepthLabels() {
    var d1 = t('mode1x');
    var d3 = t('mode3x');
    var d4 = t('mode4x');
    var map = { 1: d1, 3: d3, 4: d4 };
    var allPills = document.querySelectorAll('.sws-depth-pill');
    for (var i = 0; i < allPills.length; i++) {
      var d = Number(allPills[i].getAttribute('data-depth'));
      if (map[d]) allPills[i].textContent = map[d];
    }
    if (els.lblDepthMode) els.lblDepthMode.textContent = t('depthLabel');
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
    if (els.pauseSub) {
      var langSub = I18N[state.lang] && I18N[state.lang].appSubtitle;
      els.pauseSub.textContent = langSub ? (t('appTitle') + ' \u2014 ' + langSub) : t('appTitle');
    }
    els.lblResume.textContent = t('resume');
    els.lblReplayIntro.textContent = t('replayIntro');
    els.lblSources.textContent = t('sourcesBtn');
    els.lblPack.textContent = t('packLabel');
    els.lblSeason.textContent = t('seasonLabel');
    els.lblLang.textContent = t('langLabel');
    els.lblControlsHint.textContent = t('controlsHint') + ' \u2022 ' + t('crawlHint');
    els.lblLog.textContent = t('logLabel');
    els.webmapTitle.textContent = t('webMapTitle');
    els.webmapSub.textContent = t('webMapSub');
    els.completeTitle.textContent = t('chainCompleteTitle');
    els.completeDesc.textContent = t('chainCompleteDesc');
    els.lblNextLevel.textContent = t('nextLevel');
    els.lblReplayChain.textContent = t('replayChain');
    if (els.lblAutoclose) {
      els.lblAutoclose.textContent = state.autoClosePopup ? t('autoCloseOn') : t('autoCloseOff');
    }
    applyDepthLabels();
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

    // Depth Mode Selector Pills (HUD + Pause Menu)
    var bindDepthContainer = function (container) {
      if (!container) return;
      container.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.sws-depth-pill') : null;
        if (!btn) return;
        var depth = Number(btn.getAttribute('data-depth'));
        setDepthMode(depth);
      });
    };
    bindDepthContainer(els.hudDepthPills);
    bindDepthContainer(els.pauseDepthPills);

    // Verse Connection Pop-Up Modal
    if (els.vpContinue) {
      els.vpContinue.addEventListener('click', closeVersePopup);
    }
    if (els.versePopup) {
      els.versePopup.addEventListener('click', function (e) {
        if (e.target === els.versePopup) closeVersePopup();
      });
    }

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

    // Jump Button (Jump, Mid-Air Web-Boost, Wall-Jump, Swing Reel/Vault)
    if (els.jumpBtn) {
      els.jumpBtn.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        input.jumpPointerId = e.pointerId;
        try { els.jumpBtn.setPointerCapture(e.pointerId); } catch (err) {}
        beginJumpAction();
      });
      var endJump = function (e) {
        if (input.jumpPointerId !== null && e.pointerId !== input.jumpPointerId) return;
        input.jumpPointerId = null;
        releaseJumpAction();
      };
      els.jumpBtn.addEventListener('pointerup', endJump);
      els.jumpBtn.addEventListener('pointercancel', endJump);
    }

    // Twin Right Web Button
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

    // Pause Modal Selectors & Toggles
    els.packSelect.value = state.pack;
    els.packSelect.addEventListener('change', function () {
      state.pack = els.packSelect.value;
      if (state.pack === 'endless' && state.level < 9) {
        loadLevel(9, false);
      } else if (state.pack === 'christmas' && state.level !== 1 && state.level !== 5) {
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

    if (els.autocloseBtn) {
      els.autocloseBtn.setAttribute('aria-pressed', state.autoClosePopup ? 'true' : 'false');
      els.autocloseBtn.addEventListener('click', function () {
        state.autoClosePopup = !state.autoClosePopup;
        els.autocloseBtn.setAttribute('aria-pressed', state.autoClosePopup ? 'true' : 'false');
        els.lblAutoclose.textContent = state.autoClosePopup ? t('autoCloseOn') : t('autoCloseOff');
        saveState();
      });
    }

    // Keyboard Support
    global.addEventListener('keydown', function (e) {
      if (e.repeat && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyW' || e.code === 'ArrowUp')) return;
      input.keys[e.code] = true;

      if (versePopupOpen) {
        if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') {
          e.preventDefault();
          closeVersePopup();
        }
        return;
      }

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
        } else if (e.code === 'KeyW' || e.code === 'ArrowUp') {
          if (!hero.wallClimb || Math.abs(input.joyX) > 0.2) {
            beginJumpAction();
          }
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
      } else if (e.code === 'KeyW' || e.code === 'ArrowUp') {
        releaseJumpAction();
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
    if (els.autocloseBtn) {
      els.autocloseBtn.setAttribute('aria-pressed', state.autoClosePopup ? 'true' : 'false');
      els.lblAutoclose.textContent = state.autoClosePopup ? t('autoCloseOn') : t('autoCloseOff');
    }
    updateJoystickVisual(0.85, -0.4);
    bindEvents();
    loadLevel(state.level, true);
    requestAnimationFrame(frameLoop);
  }

  init();
})(window);
