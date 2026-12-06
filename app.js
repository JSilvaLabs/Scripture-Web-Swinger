/* global window, document, requestAnimationFrame, AudioContext, webkitAudioContext, setTimeout, clearTimeout */
/**
 * Scripture Web: Cross-Reference Swinger — 2.5D Cityscape Engine, 10x Fluid Spider-Man Physics,
 * Sky Verse Mural, Overhead Sky-Hooks, 1x/3x/4x Depth Trees & 4-Act Cinematic
 * Release: 2026.12.06a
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
    crawlHint: 'Shoot Web Bullets (J/X or tap building) • Crawl walls (Up/Down) • Land on roofs & cars!',
    popupContinue: 'Keep Swinging 🕸️',
    connectedTo: 'Connected',
    lockedTierMsg: 'Connect {parentRef} first!',
    autoCloseOn: 'Auto-Close Verse Pop-Up (4s): On',
    autoCloseOff: 'Auto-Close Verse Pop-Up (4s): Off',
    depthLabel: 'Web Tree Depth',
    chordPatched: 'Chord Connected!',
    praises: ['Good job!', 'Great swing!', 'Awesome link!', 'Nice connection!', 'Spot on!'],
    mainVerseLabel: 'Stage {n} · Main Verse',
    startSwinging: 'Swing!',
    perfectRelease: 'PERFECT SWING!',
    stageObjective: 'Connect {count} linked references ({mode})'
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
    closeEmbedBtn: document.getElementById('sws-close-embed'),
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
    shootBtn: document.getElementById('sws-shoot-btn'),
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
    toast: document.getElementById('sws-toast'),
    joyFlash: document.getElementById('sws-joy-flash'),
    nodePips: document.getElementById('sws-node-pips'),
    comboBadge: document.getElementById('sws-combo-badge'),
    stageStart: document.getElementById('sws-stage-start'),
    ssKicker: document.getElementById('sws-ss-kicker'),
    ssRef: document.getElementById('sws-ss-ref'),
    ssText: document.getElementById('sws-ss-text'),
    ssObj: document.getElementById('sws-ss-obj'),
    stageStartBtn: document.getElementById('sws-stage-start-btn')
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
    } else if (kind === 'bullet') {
      tone(680, 1320, 0.08, 'triangle', 0.13, 0);
      tone(1040, 1760, 0.06, 'sine', 0.08, 0.015);
    } else if (kind === 'jump') {
      tone(320, 640, 0.11, 'sine', 0.11, 0);
    } else if (kind === 'chime') {
      var scale = [523.25, 587.33, 659.25, 783.99, 880, 987.77, 1046.5, 1174.66];
      var base = scale[(stepIndex || 0) % scale.length];
      tone(base, base * 1.01, 0.28, 'sine', 0.14, 0);
      tone(base * 1.5, base * 1.5, 0.32, 'triangle', 0.09, 0.05);
    } else if (kind === 'celebrate') {
      var comboSemis = Math.min(7, Math.max(0, (stepIndex || 1) - 1));
      var pitchMult = Math.pow(2, comboSemis / 12);
      var celebNotes = [523.25, 659.25, 783.99, 1046.5];
      for (var ci = 0; ci < celebNotes.length; ci++) {
        var f = celebNotes[ci] * pitchMult;
        tone(f, f * 1.015, 0.26, ci % 2 === 0 ? 'triangle' : 'sine', 0.13, ci * 0.055);
      }
    } else if (kind === 'perfect') {
      tone(587.33, 1174.66, 0.18, 'triangle', 0.13, 0);
      tone(880, 1318.5, 0.22, 'sine', 0.09, 0.03);
    } else if (kind === 'mote') {
      var mFreq = 880 + ((stepIndex || 0) % 5) * 110;
      tone(mFreq, mFreq * 1.25, 0.14, 'sine', 0.09, 0);
    } else if (kind === 'boing') {
      tone(220, 690, 0.22, 'sine', 0.14, 0);
    } else if (kind === 'steam') {
      tone(260, 940, 0.24, 'triangle', 0.12, 0);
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
  var webBullets = [];
  var webSplats = [];
  var landingRings = [];
  var skyBeams = [];
  var chordSparks = [];
  var skyHooks = [];
  var skyMotes = [];
  var steamVents = [];
  var bombs = [];
  var particles = [];
  var popups = [];
  var stars = [];
  var clouds = [];
  var citySpireCache = [];
  var streetDecor = [];
  var shootCooldown = 0;

  var bombsDefused = 0;
  var scrollsEarned = 0;
  var senseCharges = 3;
  var senseTimer = 0;
  var senseRecharge = 0;
  var zipCharges = 3;
  var zipRecharge = 0;
  var levelScore = 0;
  var decoyHits = 0;
  var flowCombo = 0;
  var comboTimer = 0;
  var praiseIdx = 0;
  var skyVerseCard = null;
  var stageStartOpen = false;
  var completeTimer = null;
  var joyFlashTimer = null;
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
    somersaultTimer: 0,
    pose: 'perch',
    scarf: [],
    ribbon: [],
    flowTrail: [],
    hurtTimer: 0
  };

  var swing = {
    active: false,
    anchor: null,
    phi: 0,
    omega: 0,
    len: 180
  };

  var camera = { x: 0, y: 0, zoom: 1, targetZoom: 1 };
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
    webHoldTime: 0,
    webConnectedDuringHold: false,
    shootHeld: false,
    shootPointerId: null,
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
    webBullets = [];
    webSplats = [];
    landingRings = [];
    skyBeams = [];
    shootCooldown = 0;
    chordSparks = [];
    skyHooks = [];
    skyMotes = [];
    steamVents = [];
    bombs = [];
    particles = [];
    popups = [];
    streetDecor = [];
    bombsDefused = 0;
    scrollsEarned = 0;
    senseCharges = 3;
    senseTimer = 0;
    senseRecharge = 0;
    zipCharges = 3;
    zipRecharge = 0;
    levelScore = 0;
    decoyHits = 0;
    flowCombo = 0;
    comboTimer = 0;
    skyVerseCard = null;
    levelComplete = false;
    versePopupOpen = false;
    if (completeTimer) { global.clearTimeout(completeTimer); completeTimer = null; }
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
        var gapX = cursorX + spec.w * 0.5 + 42;
        streetDecor.push({
          x: gapX,
          kind: s % 2 === 0 ? 'lamp' : 'tree'
        });
        if (s % 2 === 1) {
          steamVents.push({ x: gapX + 26, y: STREET_Y, cooldown: 0 });
        }
      }
    }

    recomputeUnlocks();

    worldBounds.minX = -60;
    worldBounds.maxX = cursorX + 280;
    worldBounds.groundY = STREET_Y;
    worldBounds.cloudFloorY = 820;

    // Generate Overhead Sky-Hooks (drones, cranes, luminous light-nodes) for open-air swings
    var hookKinds = ['drone', 'crane', 'lightnode'];
    var hookIdx = 0;
    for (var hx = 140; hx <= worldBounds.maxX - 90; hx += 215) {
      var hy = 68 + ((hookIdx * 47) % 118); // y = 68..185
      skyHooks.push({
        id: 'hook-' + hookIdx,
        isSkyHook: true,
        kind: hookKinds[hookIdx % hookKinds.length],
        x: hx,
        y: hy,
        baseY: hy,
        topY: hy,
        r: 22,
        phase: hookIdx * 1.1
      });
      hookIdx += 1;
    }

    // Generate Golden Sky-Arc Mote Trails between elevated props & sky-hooks
    for (var mIdx = 0; mIdx < shards.length - 1; mIdx += 2) {
      var sa = shards[mIdx];
      var sb = shards[mIdx + 1];
      var arcPeakY = Math.min(sa.topY, sb.topY) - (95 + (mIdx % 3) * 26);
      for (var step = 1; step <= 4; step++) {
        var u = step / 5;
        var mx = sa.x + (sb.x - sa.x) * u;
        var my = (1 - u) * (sa.topY - 40) + u * (sb.topY - 40) - Math.sin(u * Math.PI) * (sa.topY - arcPeakY);
        skyMotes.push({
          x: mx,
          y: Math.max(70, my),
          r: 7,
          collected: false,
          phase: mIdx + step * 0.7
        });
      }
    }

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
    hero.somersaultTimer = 0;
    hero.pose = 'perch';
    hero.scarf = [];
    hero.ribbon = [];
    hero.flowTrail = [];
    for (var k = 0; k < 6; k++) {
      hero.scarf.push({ x: hero.x - k * 6, y: hero.y });
      hero.ribbon.push({ x: hero.x - k * 7, y: hero.y + 4 });
    }

    camera.x = hero.x - viewW * 0.34;
    camera.y = hero.y - viewH * 0.45;
    camera.zoom = 1;
    camera.targetZoom = 1;

    buildIntroArches(currentStage);

    if (withIntro) {
      startIntroCinematic();
      dismissStageStart();
    } else {
      introActive = false;
      els.introOverlay.hidden = true;
      showStageStartSpotlight();
    }

    syncDepthPills();
    syncHud();
    syncLevelSelect();
    updateInsightPill(startProp);
  }

  function showStageStartSpotlight() {
    if (!els.stageStart || !currentStage || !chainShards[0]) return;
    var counts = getConnectedCounts();
    var modeName = state.modeDepth === 1 ? t('mode1x') : (state.modeDepth === 3 ? t('mode3x') : t('mode4x'));
    els.ssKicker.textContent = t('mainVerseLabel', { n: currentStage.stageNum || state.level });
    els.ssRef.textContent = currentStage.rootRef || chainShards[0].ref;
    els.ssText.textContent = '\u201C' + (chainShards[0].text || '') + '\u201D';
    els.ssObj.textContent = t('stageObjective', { count: counts.total, mode: modeName });
    els.stageStartBtn.textContent = t('startSwinging');
    stageStartOpen = true;
    els.stageStart.hidden = false;
  }

  function dismissStageStart() {
    if (!stageStartOpen) return;
    stageStartOpen = false;
    if (els.stageStart) els.stageStart.hidden = true;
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
    showStageStartSpotlight();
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

  function renderHudNodePips() {
    if (!els.nodePips) return;
    var html = [];
    for (var i = 1; i < chainShards.length; i++) {
      var nd = chainShards[i];
      var cls = 'sws-node-pip' + (nd.connected ? ' connected' : (nd.unlocked ? ' unlocked' : ''));
      html.push('<span class="' + cls + '" title="' + escapeHtml(nd.ref) + '"></span>');
    }
    els.nodePips.innerHTML = html.join('');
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
    els.senseBtn.classList.toggle('recharging', senseCharges < 3);
    if (senseCharges >= 3) {
      els.senseBtn.style.setProperty('--sense-pct', '0');
    }

    if (els.comboBadge) {
      if (flowCombo >= 2) {
        var mult = Math.min(5, flowCombo);
        els.comboBadge.textContent = 'x' + mult + (flowCombo > 5 ? '+' : '');
        els.comboBadge.hidden = false;
      } else {
        els.comboBadge.hidden = true;
      }
    }
    renderHudNodePips();
  }

  function findBestOverheadHook(dirHint) {
    var dir = dirHint || hero.facing || 1;
    var best = null;
    var bestScore = Infinity;
    for (var i = 0; i < skyHooks.length; i++) {
      var hk = skyHooks[i];
      var dx = hk.x - hero.x;
      var dy = hk.y - hero.y;
      var dist = Math.hypot(dx, dy);
      if (dist > 440 || dist < 24 || dy > 10) continue;
      var forwardBonus = (dx * dir >= -25) ? 0.62 : 1.35;
      var sc = dist * forwardBonus;
      if (sc < bestScore) {
        bestScore = sc;
        best = hk;
      }
    }
    return best;
  }

  // Smart Forward-Upward Arc Grapple Assist Target Selection
  function findAimedTarget() {
    var maxRange = 540;
    var best = null;
    var bestScore = Infinity;
    var ax = Math.cos(input.aimAngle);
    var ay = Math.sin(input.aimAngle);
    var moveDir = Math.abs(hero.vx) > 30 ? (hero.vx > 0 ? 1 : -1) : hero.facing;

    // 1. Check Distortion Bombs first (allows mid-swing web-snatch!)
    for (var b = 0; b < bombs.length; b++) {
      var bomb = bombs[b];
      if (bomb.defused) continue;
      var bdx = bomb.x - hero.x;
      var bdy = bomb.y - hero.y;
      var bDist = Math.hypot(bdx, bdy);
      if (bDist > 420 || bDist < 18) continue;
      var bDot = (bdx / bDist) * ax + (bdy / bDist) * ay;
      if (bDot > 0.35 || bDist < 180) {
        var bScore = bDist * (1.15 - Math.max(0, bDot) * 0.5);
        if (bScore < bestScore) {
          bestScore = bScore;
          best = { type: 'bomb', obj: bomb, dist: bDist };
        }
      }
    }
    if (best) return best;

    // 2. Evaluate City Props & Overhead Sky-Hooks with Forward-Upward Arc Assist
    for (var i = 0; i < shards.length; i++) {
      var sh = shards[i];
      if (sh === hero.groundedProp) continue;
      var dx = sh.x - hero.x;
      var dy = sh.y - hero.y;
      var dist = Math.hypot(dx, dy);
      if (dist > maxRange || dist < 28) continue;
      var dot = (dx / dist) * ax + (dy / dist) * ay;
      if (dot < -0.25) continue;
      var isReadyTarget = !sh.isDecoy && sh.unlocked && !sh.connected;
      var forwardBoost = (dx * moveDir >= -20) ? 0.85 : 1.15;
      var bonus = (isReadyTarget ? 0.65 : (sh.isDecoy ? 1.2 : 1.0)) * forwardBoost;
      var score = dist * (1.3 - dot * 0.6) * bonus;
      if (score < bestScore) {
        bestScore = score;
        best = { type: 'shard', obj: sh, dist: dist };
      }
    }

    for (var h = 0; h < skyHooks.length; h++) {
      var hk = skyHooks[h];
      var hdx = hk.x - hero.x;
      var hdy = hk.y - hero.y;
      var hDist = Math.hypot(hdx, hdy);
      if (hDist > 450 || hDist < 28 || hdy > 18) continue;
      var hDot = (hdx / hDist) * ax + (hdy / hDist) * ay;
      var hForward = (hdx * moveDir >= -30) ? 0.72 : 1.28;
      // Prefer sky-hook when aiming upward/forward or when no unlocked shard is right in front
      var hScore = hDist * (1.22 - Math.max(-0.2, hDot) * 0.55) * hForward;
      if (hScore < bestScore) {
        bestScore = hScore;
        best = { type: 'skyHook', obj: hk, dist: hDist };
      }
    }

    // Fallback: closest prop or sky-hook in range
    if (!best) {
      var bestHook = findBestOverheadHook(moveDir);
      if (bestHook) {
        return { type: 'skyHook', obj: bestHook, dist: Math.hypot(bestHook.x - hero.x, bestHook.y - hero.y) };
      }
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

  function spawnConfetti(x, y, count) {
    var palette = ['#fde68a', '#34d399', '#22d3ee', '#f59e0b', '#fb7185', '#ffffff'];
    var total = reducedMotion ? Math.min(8, count) : count;
    for (var i = 0; i < total; i++) {
      var ang = -Math.PI * 0.1 - Math.random() * Math.PI * 0.8;
      var spd = 160 + Math.random() * 270;
      particles.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y - 8,
        vx: Math.cos(ang) * spd + (Math.random() - 0.5) * 90,
        vy: Math.sin(ang) * spd - 40,
        r: 3 + Math.random() * 3.5,
        life: 0.85 + Math.random() * 0.55,
        maxLife: 1.4,
        color: palette[i % palette.length],
        confetti: true,
        rot: Math.random() * Math.PI * 2
      });
    }
  }

  function addPopup(x, y, text, color, scale) {
    popups.push({
      x: x,
      y: y,
      text: text,
      color: color || '#fde68a',
      scale: scale || 1,
      life: 1.45,
      maxLife: 1.45
    });
  }

  function triggerJoyFlash() {
    if (els.joyFlash) {
      els.joyFlash.classList.remove('flash');
      void els.joyFlash.offsetWidth;
      els.joyFlash.classList.add('flash');
    }
    if (els.joyRing) {
      els.joyRing.classList.add('joy-flash');
      if (joyFlashTimer) global.clearTimeout(joyFlashTimer);
      joyFlashTimer = global.setTimeout(function () {
        if (els.joyRing) els.joyRing.classList.remove('joy-flash');
      }, 650);
    }
  }

  // Verse Connection Pop-Up Modal (Pause Web Map study inspection only)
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
    els.vpAutobar.hidden = true;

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
  }

  function creditOrHintProp(prop, triggerKind) {
    if (!prop || prop.isSkyHook) return false;
    if (prop.isDecoy) {
      prop.inspected = true;
      if ((prop.hintCooldown || 0) <= 0) {
        prop.hintCooldown = 1.3;
        playSfx('bounce');
        showToast(t('decoyBounce') + ' ' + (prop.decoyHint || ''), 2800);
      }
      return false;
    }
    if (prop.connected) return false;
    if (prop.unlocked) {
      return connectNode(prop, triggerKind);
    }
    if ((prop.hintCooldown || 0) <= 0) {
      prop.hintCooldown = 1.3;
      var pRef = prop.parentRef || (prop.parentNode && prop.parentNode.ref) || currentStage.rootRef;
      showToast(t('lockedTierMsg', { parentRef: pRef }), 2200);
    }
    return false;
  }

  // Connect Node (via Web Bullet, Crawl, Land, Swing, or Zip) — ZERO Mid-Game Stopping!
  function connectNode(sh, triggerKind) {
    if (!sh || sh.isDecoy || sh.connected) return false;
    if (!sh.unlocked) {
      var pRefLocked = sh.parentRef || (sh.parentNode && sh.parentNode.ref) || currentStage.rootRef;
      showToast(t('lockedTierMsg', { parentRef: pRefLocked }), 2200);
      return false;
    }

    dismissStageStart();
    sh.connected = true;
    sh.celebrateTimer = 2.4;
    var parent = sh.parentNode || chainShards[0];
    if (parent) {
      patchedChords.push({ a: parent, b: sh, hue: sh.hue, born: performance.now() });
      for (var cs = 0; cs < 14; cs++) {
        chordSparks.push({
          a: parent,
          b: sh,
          t: cs / 14,
          speed: 0.9 + (cs % 3) * 0.35,
          life: 1.35,
          maxLife: 1.35,
          hue: (sh.hue + cs * 24) % 360
        });
      }
    }

    flowCombo += 1;
    comboTimer = 14.0;
    var mult = Math.min(5, Math.max(1, flowCombo));
    var pts = 150 * mult;
    scrollsEarned += 1;
    state.totalScrolls += 1;
    levelScore += pts;
    hero.airJumpsLeft = 1;
    if (zipCharges < 3 && flowCombo % 2 === 0) zipCharges += 1;

    recomputeUnlocks();

    var praises = t('praises');
    if (!Array.isArray(praises) || !praises.length) praises = FALLBACK_EN.praises;
    var praise = praises[praiseIdx % praises.length];
    praiseIdx += 1;

    var pRef = sh.parentRef || (sh.parentNode && sh.parentNode.ref) || currentStage.rootRef;
    var methodMap = {
      bullet: 'WEB SHOT!',
      shoot: 'WEB SHOT!',
      crawl: 'WALL CRAWL!',
      land: 'LANDED!',
      zip: 'WEB ZIP!',
      swing: 'SWING LINK!'
    };
    var methodTag = methodMap[triggerKind] || '';
    skyVerseCard = {
      praise: praise,
      methodTag: methodTag,
      ref: sh.ref,
      parentRef: pRef,
      linkLabel: pRef + ' \u21C4 ' + sh.ref,
      text: sh.text || '',
      insight: sh.linkInsight || '',
      hue: sh.hue,
      themeColor: currentStage.themeColor || '#F59E0B',
      age: 0,
      life: 16.0
    };

    skyBeams.push({ x: sh.x, y: sh.topY, life: 1.5, maxLife: 1.5, hue: sh.hue });
    playSfx('celebrate', flowCombo);
    spawnConfetti(sh.x, sh.topY, 35);
    addPopup(
      sh.x,
      sh.topY - 34,
      (methodTag ? methodTag + ' ' : '') + praise.toUpperCase() + ' +' + pts + (mult > 1 ? ' (x' + mult + ')' : ''),
      '#fde68a',
      1.32
    );
    triggerJoyFlash();
    if (global.navigator && typeof global.navigator.vibrate === 'function') {
      try { global.navigator.vibrate(25); } catch (e) {}
    }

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

    var counts = getConnectedCounts();
    if (counts.done >= counts.total && !completeTimer) {
      completeTimer = global.setTimeout(function () {
        completeTimer = null;
        completeCurrentLevel();
      }, 950);
    }
    return true;
  }

  function perchOnProp(prop) {
    if (!prop) return;
    if (prop.isSkyHook) {
      hero.groundedProp = null;
      hero.onStreet = false;
      hero.wallClimb = null;
      hero.airJumpsLeft = 1;
      hero.vx = hero.facing * 270;
      hero.vy = -410;
      hero.somersaultTimer = 0.48;
      playSfx('perfect');
      spawnParticles(prop.x, prop.y, '#fde68a', 12, 160);
      return;
    }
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
    landingRings.push({
      x: hero.x,
      y: prop.topY,
      r: 8,
      maxR: 54,
      life: 0.42,
      maxLife: 0.42,
      color: prop.connected ? '#67e8f9' : '#fde68a'
    });

    creditOrHintProp(prop, 'land');

    // Bouncy shop awnings launch Spider-Hero skyward!
    if (prop.propKind === 'shop') {
      prop.awningBounce = 0.42;
      hero.groundedProp = null;
      hero.vy = -760;
      hero.vx = hero.facing * 175;
      hero.somersaultTimer = 0.5;
      hero.airJumpsLeft = 1;
      playSfx('boing');
      spawnParticles(prop.x, prop.topY + 46, '#fde68a', 14, 195);
      addPopup(prop.x, prop.topY - 12, 'BOING!', '#22d3ee', 1.05);
    }
  }

  // Spider-Man Jump, Mid-Air Web-Boost, Wall-Jump & Swing-Vault
  function beginJumpAction() {
    if (introActive || paused || levelComplete) return;
    dismissStageStart();
    ensureAudio();
    input.jumpHeld = true;
    input.jumpHoldTime = 0;
    if (els.jumpBtn) els.jumpBtn.classList.add('active');

    if (swing.active && swing.anchor) {
      // Holding reels up web; quick tap (<0.22s) vaults off on release
      return;
    }

    if (hero.wallClimb) {
      var pushDir = Math.abs(input.joyX) > 0.2 ? (input.joyX > 0 ? 1 : -1) : hero.facing;
      hero.wallClimb = null;
      hero.vx = pushDir * 260;
      hero.vy = -590;
      hero.facing = pushDir;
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

    if (swing.active && swing.anchor && heldTime > 0 && heldTime < 0.22 && !introActive && !paused) {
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

  function attachSwingToAnchor(anchorObj) {
    if (!anchorObj) return;
    hero.groundedProp = null;
    hero.onStreet = false;
    hero.wallClimb = null;
    hero.parachute = false;
    hero.zipping = false;
    hero.airJumpsLeft = 1;
    swing.active = true;
    swing.anchor = anchorObj;
    var dx = hero.x - anchorObj.x;
    var dy = hero.y - anchorObj.y;
    swing.len = Math.max(58, Math.min(340, Math.hypot(dx, dy)));
    swing.phi = Math.atan2(dx, dy);
    var tangV = hero.vx * Math.cos(swing.phi) - hero.vy * Math.sin(swing.phi);
    if (Math.abs(tangV) < 155) {
      tangV = (anchorObj.x >= hero.x ? 1 : -1) * 265;
    }
    swing.omega = tangV / swing.len;
    playSfx('thwip');
    spawnParticles(anchorObj.x, anchorObj.y, '#e0f2fe', 8, 120);
  }

  function snatchBomb(bomb) {
    if (!bomb || bomb.defused) return;
    bomb.defused = true;
    bombsDefused += 1;
    state.totalBombsDefused += 1;
    flowCombo += 1;
    comboTimer = 14.0;
    var bonus = swing.active ? 100 : 75;
    levelScore += bonus;
    if (senseCharges < 5) senseCharges += 1;
    patchBeams.push({
      x1: hero.x + hero.facing * 5,
      y1: hero.y - 6,
      x2: bomb.x,
      y2: bomb.y,
      life: 0.45,
      maxLife: 0.45
    });
    playSfx('defuse');
    spawnParticles(bomb.x, bomb.y, '#67e8f9', 18, 220);
    addPopup(bomb.x, bomb.y - 16, '+' + bonus + ' \uD83D\uDEE1\uFE0F', '#67e8f9', 1.1);
    showToast(t('bombDefused'), 1900);
    syncHud();
    saveState();
  }

  function engageBuildingCrawl(sh, startX, startY) {
    if (!sh || !sh.crawlable) return false;
    swing.active = false;
    swing.anchor = null;
    input.webHeld = false;
    if (els.webBtn) els.webBtn.classList.remove('active');
    hero.groundedProp = null;
    hero.onStreet = false;
    hero.zipping = false;
    hero.parachute = false;
    hero.wallClimb = { prop: sh };
    hero.x = Math.max(sh.leftX - 10, Math.min(sh.rightX + 10, startX));
    hero.y = Math.max(sh.topY - 2, Math.min(STREET_Y - 26, startY));
    hero.vx = 0;
    hero.vy = 0;
    hero.airJumpsLeft = 1;
    creditOrHintProp(sh, 'crawl');
    return true;
  }

  function fireWebBullet(targetWorldX, targetWorldY) {
    if (shootCooldown > 0 || introActive || paused || levelComplete) return false;
    shootCooldown = 0.14;
    dismissStageStart();
    ensureAudio();

    var sx = hero.x + hero.facing * 12;
    var sy = hero.y - 10;
    var ang;

    if (typeof targetWorldX === 'number' && typeof targetWorldY === 'number' && isFinite(targetWorldX) && isFinite(targetWorldY)) {
      ang = Math.atan2(targetWorldY - sy, targetWorldX - sx);
      hero.facing = targetWorldX >= hero.x ? 1 : -1;
    } else if (Math.hypot(input.joyX, input.joyY) > 0.22) {
      ang = Math.atan2(input.joyY, input.joyX);
      var bestSnapAngle = ang;
      var bestSnapScore = Infinity;
      for (var si = 0; si < shards.length; si++) {
        var sObj = shards[si];
        if (sObj.isDecoy || sObj.connected || !sObj.unlocked) continue;
        var ty = Math.min(sObj.y, sObj.topY + 26);
        var distS = Math.hypot(sObj.x - sx, ty - sy);
        if (distS > 560) continue;
        var candAng = Math.atan2(ty - sy, sObj.x - sx);
        var diff = Math.abs(Math.atan2(Math.sin(candAng - ang), Math.cos(candAng - ang)));
        if (diff <= 0.42 && distS + diff * 220 < bestSnapScore) {
          bestSnapScore = distS + diff * 220;
          bestSnapAngle = candAng;
        }
      }
      for (var bi = 0; bi < bombs.length; bi++) {
        var bObj = bombs[bi];
        if (bObj.defused) continue;
        var distB = Math.hypot(bObj.x - sx, bObj.y - sy);
        if (distB > 540) continue;
        var candBAng = Math.atan2(bObj.y - sy, bObj.x - sx);
        var diffB = Math.abs(Math.atan2(Math.sin(candBAng - ang), Math.cos(candBAng - ang)));
        if (diffB <= 0.42 && distB + diffB * 220 < bestSnapScore) {
          bestSnapScore = distB + diffB * 220;
          bestSnapAngle = candBAng;
        }
      }
      ang = bestSnapAngle;
    } else {
      var bestTarget = null;
      var bestScore = Infinity;
      for (var sj = 0; sj < shards.length; sj++) {
        var shItem = shards[sj];
        if (shItem.isDecoy || shItem.connected || !shItem.unlocked) continue;
        var aimY = Math.min(shItem.y, shItem.topY + 24);
        var dSh = Math.hypot(shItem.x - sx, aimY - sy);
        if (dSh > 620) continue;
        var inFront = (shItem.x - sx) * hero.facing >= -40;
        var sc = inFront ? dSh * 0.45 : dSh;
        if ((inFront || dSh <= 300) && sc < bestScore) {
          bestScore = sc;
          bestTarget = { x: shItem.x, y: aimY };
        }
      }
      for (var bj = 0; bj < bombs.length; bj++) {
        var bmItem = bombs[bj];
        if (bmItem.defused) continue;
        var dBm = Math.hypot(bmItem.x - sx, bmItem.y - sy);
        if (dBm > 540) continue;
        var frontBm = (bmItem.x - sx) * hero.facing >= -30;
        var scBm = frontBm ? dBm * 0.5 : dBm;
        if ((frontBm || dBm <= 260) && scBm < bestScore) {
          bestScore = scBm;
          bestTarget = { x: bmItem.x, y: bmItem.y };
        }
      }
      if (bestTarget) {
        ang = Math.atan2(bestTarget.y - sy, bestTarget.x - sx);
      } else {
        ang = hero.facing === 1 ? -0.1 : Math.PI + 0.1;
      }
    }

    var spd = 960;
    webBullets.push({
      x: sx,
      y: sy,
      prevX: sx,
      prevY: sy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      r: 7.5,
      life: 1.35,
      maxLife: 1.35,
      trail: [{ x: sx, y: sy }]
    });
    spawnParticles(sx, sy, '#67e8f9', 6, 130);
    playSfx('bullet');
    return true;
  }

  // Grapple / Web Action — Non-Blocking! Shooting an unlocked node connects AND launches/latches swing!
  function beginWebAction() {
    if (introActive || paused || levelComplete) return;
    dismissStageStart();
    ensureAudio();
    input.webHeld = true;
    input.webHoldTime = 0;
    input.webConnectedDuringHold = false;
    els.webBtn.classList.add('active');

    var target = findAimedTarget();
    if (!target) {
      var fallbackHook = findBestOverheadHook(hero.facing);
      if (fallbackHook) {
        attachSwingToAnchor(fallbackHook);
      } else {
        playSfx('thwip');
      }
      return;
    }

    if (target.type === 'bomb') {
      snatchBomb(target.obj);
      return;
    }

    if (target.type === 'skyHook') {
      attachSwingToAnchor(target.obj);
      return;
    }

    var sh = target.obj;
    if (!sh.isDecoy && sh.unlocked && !sh.connected) {
      input.webConnectedDuringHold = true;
      connectNode(sh, 'shoot');
      // Never kill momentum: latch overhead swing onto sh if above hero, or nearest sky-hook ahead!
      var swingAnchor = (sh.y < hero.y - 24) ? sh : (findBestOverheadHook(sh.x >= hero.x ? 1 : -1) || sh);
      if (swingAnchor.y < hero.y - 12) {
        attachSwingToAnchor(swingAnchor);
      } else {
        hero.groundedProp = null;
        hero.onStreet = false;
        hero.vy = Math.min(hero.vy, -460);
        hero.vx += (sh.x >= hero.x ? 1 : -1) * 190;
        hero.somersaultTimer = 0.42;
      }
      return;
    }

    if (!sh.isDecoy && !sh.unlocked) {
      var pRef = sh.parentRef || (sh.parentNode && sh.parentNode.ref) || currentStage.rootRef;
      showToast(t('lockedTierMsg', { parentRef: pRef }), 2200);
    }

    // Attach real pendulum web swing (prefer overhead sky-hook if target prop is low on the street)
    var archAnchor = (sh.y >= hero.y - 15) ? (findBestOverheadHook(hero.facing) || sh) : sh;
    attachSwingToAnchor(archAnchor);
  }

  function releaseWebAction() {
    var heldTime = input.webHoldTime;
    var connectedHere = input.webConnectedDuringHold;
    input.webHeld = false;
    input.webHoldTime = 0;
    input.webConnectedDuringHold = false;
    els.webBtn.classList.remove('active');
    if (!swing.active) {
      if (heldTime > 0 && heldTime < 0.17 && !connectedHere && !introActive && !paused && !levelComplete) {
        fireWebBullet();
      }
      return;
    }

    var tangV = swing.omega * swing.len;
    hero.vx = tangV * Math.cos(swing.phi) * 1.18;
    hero.vy = -tangV * Math.sin(swing.phi) * 1.18 - 115;
    if (Math.abs(input.joyX) > 0.15 || Math.abs(input.joyY) > 0.15) {
      hero.vx += input.joyX * 145;
      hero.vy += input.joyY * 95;
    }

    // Perfect Release Turbo + 360 Somersault near upward swing arc!
    var speed = Math.hypot(hero.vx, hero.vy);
    var risingArc = hero.vy < -55 || (swing.omega * swing.phi > 0 && Math.abs(swing.phi) > 0.28);
    if (risingArc && speed > 175) {
      hero.vx *= 1.24;
      hero.vy = Math.min(hero.vy - 135, -360);
      hero.somersaultTimer = 0.56;
      playSfx('perfect');
      spawnParticles(hero.x, hero.y, '#fde68a', 16, 210);
      addPopup(hero.x, hero.y - 26, t('perfectRelease'), '#34d399', 1.15);
    }

    hero.airJumpsLeft = 1;
    swing.active = false;
    swing.anchor = null;
    if (heldTime > 0 && heldTime < 0.16 && !connectedHere && !(risingArc && speed > 175)) {
      fireWebBullet();
    }
  }

  // Abilities: Sense, Zip, Web Map
  function triggerSense() {
    if (introActive || paused || levelComplete) return;
    dismissStageStart();
    if (senseCharges <= 0) {
      var waitSec = Math.max(1, Math.ceil(10 - senseRecharge));
      showToast(t('noSenseLeft') + ' (' + waitSec + 's)', 2000);
      return;
    }
    senseCharges -= 1;
    senseTimer = 7.5;
    playSfx('sense');
    var nextTarget = getNextUnlockedTarget();
    if (nextTarget) {
      updateInsightPill(nextTarget.parentNode || chainShards[0]);
      els.insightPill.setAttribute('aria-expanded', 'true');
      var dirArrow = nextTarget.x >= hero.x ? '\u2192' : '\u2190';
      var propTag = nextTarget.isVehicle ? '\ud83d\ude97' : '\ud83c\udfe2';
      showToast('\ud83d\udca1 ' + dirArrow + ' ' + propTag + ' ' + nextTarget.ref + (nextTarget.linkInsight ? ' \u2014 ' + nextTarget.linkInsight : ''), 3200);
    }
    syncHud();
  }

  function startWebZipTo(dest) {
    if (!dest) return;
    dismissStageStart();
    swing.active = false;
    swing.anchor = null;
    hero.groundedProp = null;
    hero.onStreet = false;
    hero.wallClimb = null;
    hero.parachute = false;
    hero.zipping = true;
    hero.zipTarget = dest;
    hero.zipTimer = 0.27;
    hero.facing = dest.x >= hero.x ? 1 : -1;
    patchBeams.push({
      x1: hero.x,
      y1: hero.y - 6,
      x2: dest.x,
      y2: dest.isSkyHook ? dest.y : dest.topY,
      life: 0.35,
      maxLife: 0.35
    });
    playSfx('zip');
    spawnParticles(hero.x, hero.y, '#22d3ee', 12, 180);
  }

  function triggerZip() {
    if (introActive || paused || levelComplete) return;
    dismissStageStart();
    if (zipCharges <= 0) {
      showToast(t('noZipLeft'), 1800);
      return;
    }
    var target = findAimedTarget();
    var dest = (target && (target.type === 'shard' || target.type === 'skyHook')) ? target.obj : getNextUnlockedTarget();
    if (!dest) return;

    zipCharges -= 1;
    startWebZipTo(dest);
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
    if (introActive || paused || levelComplete) return;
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

  // Physics Step (Zero Mid-Game Verse Popup Freeze!)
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

    var nowSec = performance.now() * 0.001;

    // Keyboard steering integration
    var kx = (input.keys.ArrowRight || input.keys.KeyD ? 1 : 0) - (input.keys.ArrowLeft || input.keys.KeyA ? 1 : 0);
    var ky = (input.keys.ArrowDown || input.keys.KeyS ? 1 : 0) - (input.keys.ArrowUp || input.keys.KeyW ? 1 : 0);
    if (kx !== 0 || ky !== 0) {
      dismissStageStart();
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
    if (input.webHeld) input.webHoldTime += dt;
    if (shootCooldown > 0) shootCooldown = Math.max(0, shootCooldown - dt);
    if (input.shootHeld && shootCooldown <= 0) {
      fireWebBullet();
    }
    if (hero.coyoteTimer > 0) hero.coyoteTimer = Math.max(0, hero.coyoteTimer - dt);
    if (hero.somersaultTimer > 0) hero.somersaultTimer = Math.max(0, hero.somersaultTimer - dt);

    // Ability & Celebration Timers
    if (senseTimer > 0) {
      senseTimer = Math.max(0, senseTimer - dt);
      if (senseTimer === 0) els.senseBtn.classList.remove('lit');
    }
    if (senseCharges < 3) {
      senseRecharge += dt;
      if (els.senseBtn) {
        els.senseBtn.classList.add('recharging');
        els.senseBtn.style.setProperty('--sense-pct', Math.min(100, (senseRecharge / 10) * 100).toFixed(1));
      }
      if (senseRecharge >= 10) {
        senseRecharge = 0;
        senseCharges += 1;
        syncHud();
        showToast('\u2726 ' + t('senseBtn') + ' +1', 1500);
      }
    } else if (senseRecharge !== 0) {
      senseRecharge = 0;
      if (els.senseBtn) {
        els.senseBtn.classList.remove('recharging');
        els.senseBtn.style.setProperty('--sense-pct', '0');
      }
    }
    if (zipCharges < 3) {
      zipRecharge += dt;
      if (zipRecharge >= 8) {
        zipRecharge = 0;
        zipCharges += 1;
        syncHud();
      }
    }
    if (hero.hurtTimer > 0) hero.hurtTimer = Math.max(0, hero.hurtTimer - dt);

    if (flowCombo > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) {
        flowCombo = 0;
        syncHud();
      }
    }

    if (skyVerseCard) {
      skyVerseCard.age += dt;
      skyVerseCard.life -= dt;
      if (skyVerseCard.life <= 0) skyVerseCard = null;
    }

    // Bobbing Sky-Hooks
    for (var hi = 0; hi < skyHooks.length; hi++) {
      var hk = skyHooks[hi];
      hk.y = hk.baseY + Math.sin(nowSec * 2.2 + hk.phase) * 5;
      hk.topY = hk.y;
    }

    // Gently cruise taxis & vans + decay celebrate/bounce timers
    for (var shIdx = 0; shIdx < shards.length; shIdx++) {
      var pr = shards[shIdx];
      if (pr.celebrateTimer > 0) pr.celebrateTimer = Math.max(0, pr.celebrateTimer - dt);
      if (pr.awningBounce > 0) pr.awningBounce = Math.max(0, pr.awningBounce - dt);
      if (pr.hintCooldown > 0) pr.hintCooldown = Math.max(0, pr.hintCooldown - dt);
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
      var ty = zt.isSkyHook ? (zt.y + 10) : (zt.topY - 24);
      hero.x += (tx - hero.x) * Math.min(1, dt * 17);
      hero.y += (ty - hero.y) * Math.min(1, dt * 17);
      if (hero.zipTimer <= 0 || Math.hypot(tx - hero.x, ty - hero.y) < 20) {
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
      // Real Pendulum Swing + Web-Crawl Up / Rappel Down + Auto Ground-Clearance Silk Reel
      var anc = swing.anchor;
      var reelUp = input.joyY < -0.25 || input.jumpHeld || input.keys.KeyW || input.keys.ArrowUp;
      var rappelDown = input.joyY > 0.35 || input.keys.KeyS || input.keys.ArrowDown;

      if (reelUp) {
        swing.len -= 200 * dt;
      } else if (rappelDown) {
        swing.len = Math.min(340, swing.len + 155 * dt);
      } else if (swing.len > 155 && Math.abs(swing.phi) < 0.85) {
        swing.len -= 24 * dt;
      }

      // Auto Ground-Clearance Silk Reel near STREET_Y so hero skims heroically over traffic!
      if (hero.y > STREET_Y - 76 && swing.len > 54) {
        swing.len = Math.max(54, swing.len - 290 * dt);
      }

      if (swing.len <= 44) {
        // Magnetically perch cleanly onto anchored building / house / car / sky-hook!
        swing.active = false;
        swing.anchor = null;
        input.webHeld = false;
        els.webBtn.classList.remove('active');
        hero.x = anc.x;
        hero.y = anc.isSkyHook ? anc.y : (anc.topY - 24);
        perchOnProp(anc);
      } else {
        var pump = input.joyX * 5.2;
        var alpha = -(GRAVITY / swing.len) * Math.sin(swing.phi) + pump;
        swing.omega = (swing.omega + alpha * dt) * 0.997;
        swing.phi += swing.omega * dt;
        if (swing.phi > 2.35) { swing.phi = 2.35; swing.omega *= -0.45; }
        if (swing.phi < -2.35) { swing.phi = -2.35; swing.omega *= -0.45; }

        hero.x = anc.x + Math.sin(swing.phi) * swing.len;
        hero.y = anc.y + Math.cos(swing.phi) * swing.len;
        if (hero.y > STREET_Y - 26) {
          hero.y = STREET_Y - 26;
        }
        hero.vx = swing.omega * swing.len * Math.cos(swing.phi);
        hero.vy = -swing.omega * swing.len * Math.sin(swing.phi);
        if (Math.abs(hero.vx) > 15) hero.facing = hero.vx >= 0 ? 1 : -1;
      }
    } else if (hero.wallClimb) {
      // Omni-Building 2D Facade Wall-Crawl (Climb Up/Down + Crawl Left/Right Across Building!)
      var wc = hero.wallClimb;
      var wp = wc.prop;
      var climbDir = 0;
      if (input.joyY < -0.15 || input.keys.KeyW || input.keys.ArrowUp) climbDir = -1;
      else if (input.joyY > 0.15 || input.keys.KeyS || input.keys.ArrowDown) climbDir = 1;
      var sideDir = Math.abs(input.joyX) > 0.15 ? input.joyX : 0;

      hero.vx = 0;
      hero.vy = 0;
      if (sideDir !== 0) {
        hero.facing = sideDir > 0 ? 1 : -1;
        hero.x += sideDir * 220 * dt;
      }
      if (climbDir !== 0) {
        hero.y += climbDir * 245 * dt;
      }
      if (climbDir !== 0 || sideDir !== 0) {
        hero.walkPhase += dt * 12;
      }

      // Immediate credit while crawling anywhere on the unlocked building facade
      if (!wp.isDecoy && wp.unlocked && !wp.connected) {
        creditOrHintProp(wp, 'crawl');
      }

      if (hero.y <= wp.topY - 10) {
        hero.wallClimb = null;
        hero.x = Math.max(wp.leftX + 12, Math.min(wp.rightX - 12, hero.x));
        perchOnProp(wp);
      } else if (hero.y >= STREET_Y - 24) {
        hero.wallClimb = null;
        hero.onStreet = true;
        hero.y = STREET_Y - 24;
        hero.airJumpsLeft = 1;
      } else if ((hero.x <= wp.leftX - 13 && input.joyX < -0.35) || (hero.x >= wp.rightX + 13 && input.joyX > 0.35)) {
        hero.wallClimb = null;
        hero.vx = input.joyX * 195;
        hero.coyoteTimer = 0.16;
        hero.airJumpsLeft = 1;
        hero.facing = input.joyX >= 0 ? 1 : -1;
      } else {
        hero.x = Math.max(wp.leftX - 12, Math.min(wp.rightX + 12, hero.x));
      }
    } else if (hero.groundedProp) {
      var gp = hero.groundedProp;
      hero.vx = 0;
      hero.vy = 0;
      if (Math.abs(input.joyX) > 0.14) {
        hero.x += input.joyX * 245 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
        hero.walkPhase += dt * 12;
      }
      hero.y = gp.topY - 24;
      if (gp.crawlable && (input.joyY > 0.35 || input.keys.KeyS || input.keys.ArrowDown)) {
        engageBuildingCrawl(gp, hero.x, gp.topY + 12);
      } else if (hero.x < gp.leftX - 12 || hero.x > gp.rightX + 12) {
        hero.groundedProp = null;
        hero.coyoteTimer = 0.14;
      }
    } else if (hero.onStreet) {
      hero.vx = 0;
      hero.vy = 0;
      if (Math.abs(input.joyX) > 0.14) {
        hero.x += input.joyX * 295 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
        hero.walkPhase += dt * 13;
      }
      hero.y = STREET_Y - 24;

      var wantStreetCrawl = input.joyY < -0.22 || input.keys.KeyW || input.keys.ArrowUp;
      for (var stIdx = 0; stIdx < shards.length; stIdx++) {
        var stProp = shards[stIdx];
        if (wantStreetCrawl && stProp.crawlable && hero.x >= stProp.leftX - 16 && hero.x <= stProp.rightX + 16) {
          engageBuildingCrawl(stProp, hero.x, STREET_Y - 30);
          break;
        }
        if (stProp.isVehicle && !stProp.isDecoy && stProp.unlocked && !stProp.connected &&
            hero.x >= stProp.leftX - 10 && hero.x <= stProp.rightX + 10) {
          perchOnProp(stProp);
          break;
        }
      }
    } else {
      // Airborne Ballistic Flight
      hero.vy += GRAVITY * dt;
      if (Math.abs(input.joyX) > 0.15) {
        hero.vx += input.joyX * 300 * dt;
        hero.facing = input.joyX > 0 ? 1 : -1;
      }
      hero.vx *= 0.994;
      hero.x += hero.vx * dt;
      hero.y += hero.vy * dt;
    }

    // Clamp horizontal bounds gently
    if (hero.x < worldBounds.minX) { hero.x = worldBounds.minX; hero.vx = Math.abs(hero.vx) * 0.5; }
    if (hero.x > worldBounds.maxX) { hero.x = worldBounds.maxX; hero.vx = -Math.abs(hero.vx) * 0.5; }

    // Cityscape Collision: Rooftops, Magnetic Ledge Perch, Vehicles, Omni-Building Crawl, Swing Touchdown & Sidewalk/Street
    if (!hero.parachute && !hero.zipping && !hero.groundedProp && !hero.onStreet && !hero.wallClimb) {
      for (var i = 0; i < shards.length; i++) {
        var sh = shards[i];

        if (swing.active && !sh.isDecoy && sh.unlocked && !sh.connected) {
          if (hero.x >= sh.leftX - 18 && hero.x <= sh.rightX + 18 &&
              hero.y + 24 >= sh.topY - 12 && hero.y <= sh.topY + 32) {
            connectNode(sh, 'land');
            break;
          }
          if (Math.hypot(hero.x - sh.x, hero.y - sh.y) < 52 ||
              (hero.x >= sh.leftX - 10 && hero.x <= sh.rightX + 10 && hero.y >= sh.topY - 24 && hero.y <= sh.bottomY)) {
            connectNode(sh, 'swing');
            break;
          }
        }

        // Generous Magnetic Ledge Perch / Rooftop / Vehicle Hood Landing
        if (!swing.active && hero.vy >= -25 && hero.x >= sh.leftX - 22 && hero.x <= sh.rightX + 22 &&
            prevHeroY + 24 <= sh.topY + 32 && hero.y + 24 >= sh.topY - 14) {
          perchOnProp(sh);
          break;
        }

        // Omni-Building Facade & Side Wall Crawl Engagement
        if (!swing.active && sh.crawlable && hero.y > sh.topY + 4 && hero.y < STREET_Y - 12) {
          var grabLeft = Math.abs(hero.x - (sh.leftX - 10)) < 18 && (hero.vx > 5 || input.joyX > 0.2);
          var grabRight = Math.abs(hero.x - (sh.rightX + 10)) < 18 && (hero.vx < -5 || input.joyX < -0.2);
          var wantFacadeCrawl = hero.x >= sh.leftX - 12 && hero.x <= sh.rightX + 12 &&
            (Math.abs(input.joyY) > 0.22 || input.keys.KeyW || input.keys.KeyS || input.keys.ArrowUp || input.keys.ArrowDown);
          if (grabLeft || grabRight || wantFacadeCrawl) {
            engageBuildingCrawl(sh, hero.x, hero.y);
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

    // Street Steam Vents Launch Spider-Hero Skyward!
    for (var sv = 0; sv < steamVents.length; sv++) {
      var vent = steamVents[sv];
      if (vent.cooldown > 0) vent.cooldown = Math.max(0, vent.cooldown - dt);
      if (vent.cooldown <= 0 && Math.abs(hero.x - vent.x) < 28 && hero.y >= STREET_Y - 48 && hero.vy >= -40 && !swing.active) {
        vent.cooldown = 1.05;
        hero.onStreet = false;
        hero.groundedProp = null;
        hero.vy = -750;
        hero.vx += hero.facing * 95;
        hero.airJumpsLeft = 1;
        hero.somersaultTimer = 0.45;
        playSfx('steam');
        spawnParticles(vent.x, STREET_Y - 6, '#e0f2fe', 16, 220);
        addPopup(vent.x, STREET_Y - 44, 'STEAM BOOST!', '#67e8f9', 0.95);
      }
    }

    // Golden Sky-Arc Mote Trails Collection
    for (var sm = 0; sm < skyMotes.length; sm++) {
      var mote = skyMotes[sm];
      if (!mote.collected && Math.hypot(hero.x - mote.x, hero.y - mote.y) < 32) {
        mote.collected = true;
        scrollsEarned += 1;
        levelScore += 25;
        playSfx('mote', sm);
        spawnParticles(mote.x, mote.y, '#fde68a', 8, 130);
        addPopup(mote.x, mote.y - 12, '+25', '#fde68a', 0.9);
        syncHud();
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
        flowCombo = 0;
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
        syncHud();
      } else if (Math.abs(bm.x - hero.x) > viewW * 1.4) {
        bombs.splice(b, 1);
      }
    }

    // Web Bullets Update & Sweep Hit-Test (against Bombs & City Props)
    for (var wb = webBullets.length - 1; wb >= 0; wb--) {
      var bul = webBullets[wb];
      bul.prevX = bul.x;
      bul.prevY = bul.y;
      bul.life -= dt;
      if (bul.life <= 0) {
        webBullets.splice(wb, 1);
        continue;
      }

      // Gentle magnetic steer toward close unlocked shard or bomb
      var steerTarget = null;
      var minSteerDist = 96;
      for (var stS = 0; stS < shards.length; stS++) {
        var stCand = shards[stS];
        if (stCand.isDecoy || stCand.connected || !stCand.unlocked) continue;
        var sDist = Math.hypot(stCand.x - bul.x, Math.min(stCand.y, stCand.topY + 24) - bul.y);
        if (sDist < minSteerDist) {
          minSteerDist = sDist;
          steerTarget = { x: stCand.x, y: Math.min(stCand.y, stCand.topY + 24) };
        }
      }
      for (var stB = 0; stB < bombs.length; stB++) {
        var bCand = bombs[stB];
        if (bCand.defused) continue;
        var bDist = Math.hypot(bCand.x - bul.x, bCand.y - bul.y);
        if (bDist < 84 && bDist < minSteerDist) {
          minSteerDist = bDist;
          steerTarget = { x: bCand.x, y: bCand.y };
        }
      }
      if (steerTarget) {
        var curAng = Math.atan2(bul.vy, bul.vx);
        var tgtAng = Math.atan2(steerTarget.y - bul.y, steerTarget.x - bul.x);
        var deltaA = Math.atan2(Math.sin(tgtAng - curAng), Math.cos(tgtAng - curAng));
        var newAng = curAng + Math.max(-5.2 * dt, Math.min(5.2 * dt, deltaA));
        var bSpd = Math.hypot(bul.vx, bul.vy) || 960;
        bul.vx = Math.cos(newAng) * bSpd;
        bul.vy = Math.sin(newAng) * bSpd;
      }

      bul.x += bul.vx * dt;
      bul.y += bul.vy * dt;
      bul.trail.push({ x: bul.x, y: bul.y });
      if (bul.trail.length > 9) bul.trail.shift();

      var bulletHit = false;
      for (var sub = 1; sub <= 3 && !bulletHit; sub++) {
        var frac = sub / 3;
        var sx = bul.prevX + (bul.x - bul.prevX) * frac;
        var sy = bul.prevY + (bul.y - bul.prevY) * frac;

        for (var hb = 0; hb < bombs.length; hb++) {
          var hbm = bombs[hb];
          if (!hbm.defused && Math.hypot(sx - hbm.x, sy - hbm.y) <= hbm.r + 16) {
            snatchBomb(hbm);
            bulletHit = true;
            break;
          }
        }
        if (bulletHit) break;

        for (var hs = 0; hs < shards.length; hs++) {
          var hsh = shards[hs];
          if (sx >= hsh.leftX - 12 && sx <= hsh.rightX + 12 &&
              sy >= hsh.topY - 38 && sy <= hsh.bottomY + 8) {
            webSplats.push({
              prop: hsh,
              ox: sx - hsh.x,
              oy: sy - hsh.topY,
              r: 13 + (hs % 4),
              life: 4.5,
              maxLife: 4.5
            });
            spawnParticles(sx, sy, '#e0f2fe', 10, 175);
            creditOrHintProp(hsh, 'bullet');
            bulletHit = true;
            break;
          }
        }
      }
      if (bulletHit || bul.y > STREET_Y + 60 || bul.y < -280) {
        webBullets.splice(wb, 1);
      }
    }

    for (var ws = webSplats.length - 1; ws >= 0; ws--) {
      webSplats[ws].life -= dt;
      if (webSplats[ws].life <= 0) webSplats.splice(ws, 1);
    }
    for (var lr = landingRings.length - 1; lr >= 0; lr--) {
      landingRings[lr].life -= dt;
      if (landingRings[lr].life <= 0) landingRings.splice(lr, 1);
    }

    // Beams & Chord Sparks Decay
    for (var pb = patchBeams.length - 1; pb >= 0; pb--) {
      patchBeams[pb].life -= dt;
      if (patchBeams[pb].life <= 0) patchBeams.splice(pb, 1);
    }
    for (var sb = skyBeams.length - 1; sb >= 0; sb--) {
      skyBeams[sb].life -= dt;
      if (skyBeams[sb].life <= 0) skyBeams.splice(sb, 1);
    }
    for (var cs = chordSparks.length - 1; cs >= 0; cs--) {
      var spk = chordSparks[cs];
      spk.t = (spk.t + spk.speed * dt) % 1;
      spk.life -= dt;
      if (spk.life <= 0) chordSparks.splice(cs, 1);
    }

    // Expressive Pose State & Golden Flow Trail
    if (hero.somersaultTimer > 0) hero.pose = 'somersault';
    else if (hero.zipping) hero.pose = 'zip';
    else if (swing.active) hero.pose = 'swing';
    else if (hero.wallClimb) hero.pose = 'crawl';
    else if (hero.groundedProp || hero.onStreet) hero.pose = Math.abs(input.joyX) > 0.14 ? 'run' : 'perch';
    else hero.pose = 'air';

    var heroSpd = Math.hypot(hero.vx, hero.vy);
    if (heroSpd > 240 || flowCombo >= 2 || hero.somersaultTimer > 0 || hero.zipping) {
      hero.flowTrail.push({ x: hero.x, y: hero.y, life: 0.34, maxLife: 0.34 });
      if (hero.flowTrail.length > 18) hero.flowTrail.shift();
    }
    for (var ft = hero.flowTrail.length - 1; ft >= 0; ft--) {
      hero.flowTrail[ft].life -= dt;
      if (hero.flowTrail[ft].life <= 0) hero.flowTrail.splice(ft, 1);
    }

    // Dynamic Flowing Scarf & Web-Cape Ribbon Chains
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
    if (hero.ribbon.length) {
      hero.ribbon[0].x = hero.x - hero.facing * 6;
      hero.ribbon[0].y = hero.y - 2;
      for (var rk = 1; rk < hero.ribbon.length; rk++) {
        var prK = hero.ribbon[rk - 1];
        var crK = hero.ribbon[rk];
        var rdx = crK.x - prK.x;
        var rdy = crK.y - prK.y;
        var rDist = Math.hypot(rdx, rdy) || 1;
        crK.x = prK.x + (rdx / rDist) * 8 - hero.facing * 1.1;
        crK.y = prK.y + (rdy / rDist) * 8 + 0.7;
      }
    }

    // Particles & Popups
    for (var p = particles.length - 1; p >= 0; p--) {
      var ptc = particles[p];
      ptc.x += ptc.vx * dt;
      ptc.y += ptc.vy * dt;
      ptc.vy += (ptc.confetti ? 190 : 220) * dt;
      if (ptc.confetti) ptc.rot += dt * 7;
      ptc.life -= dt;
      if (ptc.life <= 0) particles.splice(p, 1);
    }
    for (var u = popups.length - 1; u >= 0; u--) {
      var pop = popups[u];
      pop.y -= 36 * dt;
      pop.life -= dt;
      if (pop.life <= 0) popups.splice(u, 1);
    }

    // Dynamic Look-Ahead & Speed-Zoom Camera
    var lookAheadX = Math.max(-180, Math.min(220, hero.vx * 0.28 + hero.facing * 55));
    var lookAheadY = Math.max(-90, Math.min(90, hero.vy * 0.12));
    var targetCamX = hero.x + lookAheadX - viewW * 0.42;
    var targetCamY = hero.y + lookAheadY - viewH * 0.48;
    targetCamX = Math.max(-120, Math.min(worldBounds.maxX - viewW * 0.68, targetCamX));
    targetCamY = Math.max(-130, Math.min(STREET_Y + 125 - viewH * 0.85, targetCamY));
    camera.x += (targetCamX - camera.x) * Math.min(1, dt * 6.5);
    camera.y += (targetCamY - camera.y) * Math.min(1, dt * 5.2);
    camera.targetZoom = heroSpd > 240 ? Math.max(0.84, 1 - (heroSpd - 240) / 2400) : 1.0;
    camera.zoom += (camera.targetZoom - camera.zoom) * Math.min(1, dt * 3.5);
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

  function screenToWorld(clientX, clientY) {
    var rect = worldCanvas.getBoundingClientRect();
    var sx = clientX - rect.left;
    var sy = clientY - rect.top;
    var wx = (sx - viewW * 0.5) / (camera.zoom || 1) + viewW * 0.5 + camera.x;
    var wy = (sy - viewH * 0.5) / (camera.zoom || 1) + viewH * 0.5 + camera.y;
    return { x: wx, y: wy };
  }

  function worldToScreen(wx, wy) {
    var z = camera.zoom || 1;
    return {
      x: (wx - camera.x - viewW * 0.5) * z + viewW * 0.5,
      y: (wy - camera.y - viewH * 0.5) * z + viewH * 0.5
    };
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/);
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var test = cur ? (cur + ' ' + words[i]) : words[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawSkyVerseMural(pal, nowSec) {
    if (!skyVerseCard) return;
    var fadeIn = Math.min(1, skyVerseCard.age / 0.35);
    var fadeOut = Math.min(1, skyVerseCard.life / 1.2);
    var alpha = fadeIn * fadeOut;
    if (alpha <= 0.02) return;

    var cardW = Math.min(viewW - 24, 620);
    var padX = viewW < 480 ? 14 : 20;
    var maxTxtW = cardW - padX * 2;
    var isRtl = state.lang === 'he' || state.lang === 'ar' || state.lang === 'fa';

    wCtx.save();
    wCtx.font = (viewW < 480 ? 'italic 500 12.5px ' : 'italic 500 13.5px ') + 'Lora, Georgia, serif';
    var verseLines = wrapCanvasText(wCtx, '\u201C' + skyVerseCard.text + '\u201D', maxTxtW).slice(0, 4);
    wCtx.font = (viewW < 480 ? '600 10.5px ' : '600 11.5px ') + 'Inter, sans-serif';
    var insightLines = wrapCanvasText(wCtx, skyVerseCard.insight, maxTxtW).slice(0, 2);

    var lineH = viewW < 480 ? 16 : 18;
    var cardH = 66 + verseLines.length * lineH + insightLines.length * 14;
    var maxParallax = Math.max(0, (viewW - cardW) * 0.5 - 12);
    var parallaxX = Math.max(-maxParallax, Math.min(maxParallax, -camera.x * 0.03));
    var leftX = Math.max(12, Math.min(viewW - cardW - 12, viewW * 0.5 + parallaxX - cardW * 0.5));
    var cx = leftX + cardW * 0.5;
    var minTop = viewW < 520 ? 124 : 96;
    var topY = Math.max(minTop, Math.min(144, viewH * 0.16));

    // Celestial Golden Halo behind Sky Verse Mural
    gCtx.save();
    gCtx.globalAlpha = alpha * 0.72;
    var halo = gCtx.createRadialGradient(cx, topY + cardH * 0.45, 24, cx, topY + cardH * 0.45, cardW * 0.62);
    halo.addColorStop(0, 'rgba(253, 230, 138, 0.28)');
    halo.addColorStop(0.55, 'rgba(34, 211, 238, 0.14)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    gCtx.fillStyle = halo;
    gCtx.fillRect(cx - cardW * 0.7, topY - 40, cardW * 1.4, cardH + 80);
    gCtx.restore();

    wCtx.globalAlpha = alpha;
    wCtx.fillStyle = pal.isLight ? 'rgba(255, 253, 245, 0.74)' : 'rgba(7, 11, 24, 0.56)';
    wCtx.beginPath();
    wCtx.roundRect(leftX, topY, cardW, cardH, 16);
    wCtx.fill();

    wCtx.strokeStyle = pal.isLight ? 'rgba(154, 107, 22, 0.55)' : 'rgba(253, 230, 138, 0.48)';
    wCtx.lineWidth = 1.6;
    wCtx.stroke();

    // Praise Header + Link Pill
    wCtx.textAlign = 'center';
    wCtx.textBaseline = 'top';
    wCtx.fillStyle = pal.isLight ? '#047857' : '#34d399';
    wCtx.font = '800 18px Cinzel, Georgia, serif';
    wCtx.fillText('\u2726 ' + skyVerseCard.praise + ' \u2726', cx, topY + 10);

    wCtx.fillStyle = pal.isLight ? '#9A6B16' : '#fde68a';
    wCtx.font = '800 12.5px Inter, sans-serif';
    var skyHeader = (skyVerseCard.methodTag ? skyVerseCard.methodTag + ' \u00B7 ' : '') + skyVerseCard.linkLabel;
    wCtx.fillText(skyHeader, cx, topY + 34);

    // Full Readable BSB Verse Text
    var textY = topY + 54;
    wCtx.fillStyle = pal.isLight ? '#0B192C' : '#f8fafc';
    wCtx.font = (viewW < 480 ? 'italic 500 12.5px ' : 'italic 500 13.5px ') + 'Lora, Georgia, serif';
    wCtx.textAlign = isRtl ? 'right' : 'center';
    var anchorX = isRtl ? (leftX + cardW - padX) : cx;
    for (var vi = 0; vi < verseLines.length; vi++) {
      wCtx.fillText(verseLines[vi], anchorX, textY + vi * lineH);
    }

    // Concise Link Insight Note
    var insY = textY + verseLines.length * lineH + 4;
    wCtx.fillStyle = pal.isLight ? '#0e7490' : '#67e8f9';
    wCtx.font = (viewW < 480 ? '600 10.5px ' : '600 11.5px ') + 'Inter, sans-serif';
    for (var ii = 0; ii < insightLines.length; ii++) {
      wCtx.fillText(insightLines[ii], anchorX, insY + ii * 14);
    }

    wCtx.restore();
  }

  function drawSkyHooks(nowSec) {
    for (var i = 0; i < skyHooks.length; i++) {
      var hk = skyHooks[i];
      gCtx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
      gCtx.lineWidth = 2.4;
      gCtx.beginPath();
      gCtx.arc(hk.x, hk.y, 16 + Math.sin(nowSec * 3.5 + i) * 2, 0, Math.PI * 2);
      gCtx.stroke();

      if (hk.kind === 'drone') {
        wCtx.fillStyle = '#0ea5e9';
        wCtx.beginPath();
        wCtx.roundRect(hk.x - 14, hk.y - 6, 28, 10, 5);
        wCtx.fill();
        wCtx.strokeStyle = '#e0f2fe';
        wCtx.lineWidth = 2;
        wCtx.beginPath();
        wCtx.moveTo(hk.x - 20, hk.y - 9);
        wCtx.lineTo(hk.x - 6, hk.y - 9);
        wCtx.moveTo(hk.x + 6, hk.y - 9);
        wCtx.lineTo(hk.x + 20, hk.y - 9);
        wCtx.stroke();
        wCtx.fillStyle = '#fde68a';
        wCtx.beginPath();
        wCtx.arc(hk.x, hk.y + 4, 4, 0, Math.PI * 2);
        wCtx.fill();
      } else if (hk.kind === 'crane') {
        wCtx.strokeStyle = '#94a3b8';
        wCtx.lineWidth = 2;
        wCtx.beginPath();
        wCtx.moveTo(hk.x, hk.y - 70);
        wCtx.lineTo(hk.x, hk.y - 6);
        wCtx.stroke();
        wCtx.strokeStyle = '#f59e0b';
        wCtx.lineWidth = 3.2;
        wCtx.beginPath();
        wCtx.arc(hk.x, hk.y + 1, 7, 0.2, Math.PI * 1.45);
        wCtx.stroke();
      } else {
        wCtx.fillStyle = '#fde68a';
        wCtx.beginPath();
        wCtx.arc(hk.x, hk.y, 7.5, 0, Math.PI * 2);
        wCtx.fill();
        wCtx.strokeStyle = '#ffffff';
        wCtx.lineWidth = 1.8;
        wCtx.stroke();
      }
    }
  }

  function drawSkyMotes(nowSec) {
    for (var i = 0; i < skyMotes.length; i++) {
      var m = skyMotes[i];
      if (m.collected) continue;
      var bobY = m.y + Math.sin(nowSec * 3.2 + m.phase) * 4;
      gCtx.fillStyle = 'rgba(253, 230, 138, 0.48)';
      gCtx.beginPath();
      gCtx.arc(m.x, bobY, m.r + 5, 0, Math.PI * 2);
      gCtx.fill();

      wCtx.fillStyle = '#fde68a';
      wCtx.beginPath();
      wCtx.arc(m.x, bobY, m.r, 0, Math.PI * 2);
      wCtx.fill();
      wCtx.fillStyle = '#ffffff';
      wCtx.beginPath();
      wCtx.arc(m.x - 1.5, bobY - 1.5, 2.2, 0, Math.PI * 2);
      wCtx.fill();
    }
  }

  function drawEdgeWaypoints(pal, nowSec) {
    var usedLeftY = [];
    var usedRightY = [];
    for (var i = 0; i < chainShards.length; i++) {
      var sh = chainShards[i];
      if (sh.connected || !sh.unlocked || sh.isDecoy) continue;
      var sp = worldToScreen(sh.x, sh.topY - 22);
      if (sp.x >= 26 && sp.x <= viewW - 26) continue;
      var isRight = sp.x > viewW - 26;
      var py = Math.max(115, Math.min(viewH - 165, sp.y));
      var list = isRight ? usedRightY : usedLeftY;
      for (var u = 0; u < list.length; u++) {
        if (Math.abs(list[u] - py) < 32) py += 32;
      }
      py = Math.max(115, Math.min(viewH - 165, py));
      list.push(py);

      var pillW = 92;
      var pillH = 26;
      var px = isRight ? (viewW - pillW - 10) : 10;
      var pulse = 0.85 + 0.15 * Math.sin(nowSec * 5 + i);

      fCtx.save();
      fCtx.globalAlpha = pulse;
      fCtx.fillStyle = pal.isLight ? 'rgba(11, 25, 44, 0.9)' : 'rgba(8, 13, 28, 0.88)';
      fCtx.beginPath();
      fCtx.roundRect(px, py - pillH * 0.5, pillW, pillH, 13);
      fCtx.fill();
      fCtx.strokeStyle = '#22d3ee';
      fCtx.lineWidth = 1.8;
      fCtx.stroke();

      fCtx.fillStyle = '#fde68a';
      fCtx.font = '800 11px Inter, sans-serif';
      fCtx.textAlign = 'center';
      fCtx.textBaseline = 'middle';
      var lbl = isRight ? (sh.ref + ' \u25B6') : ('\u25C0 ' + sh.ref);
      fCtx.fillText(lbl, px + pillW * 0.5, py);
      fCtx.restore();
    }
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

    // 3. Distant 2.5D Skyline Silhouette Parallax + High Sky Clouds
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

    for (var cl = 0; cl < clouds.length; cl++) {
      var cObj = clouds[cl];
      var clX = ((cObj.x - camera.x * 0.18 + nowSec * cObj.speed) % (viewW + 500) + (viewW + 500)) % (viewW + 500) - 140;
      var clY = cObj.yOffset * 0.85;
      wCtx.fillStyle = pal.isLight ? 'rgba(255, 255, 255, 0.65)' : 'rgba(226, 232, 240, 0.1)';
      wCtx.beginPath();
      wCtx.ellipse(clX, clY, cObj.w * 0.5, cObj.h * 0.45, 0, 0, Math.PI * 2);
      wCtx.fill();
    }

    // 3b. Non-Blocking Background Sky Verse Mural (BEHIND foreground cityscape, bridges, webs & Spider-Hero!)
    drawSkyVerseMural(pal, nowSec);

    // Camera Transform (with Speed-Zoom) for Midground/Foreground World Objects
    var zoom = camera.zoom || 1;
    wCtx.save();
    wCtx.translate(viewW * 0.5, viewH * 0.5);
    wCtx.scale(zoom, zoom);
    wCtx.translate(-viewW * 0.5 - camera.x, -viewH * 0.5 - camera.y);
    gCtx.save();
    gCtx.translate(viewW * 0.5, viewH * 0.5);
    gCtx.scale(zoom, zoom);
    gCtx.translate(-viewW * 0.5 - camera.x, -viewH * 0.5 - camera.y);
    fCtx.save();
    fCtx.translate(viewW * 0.5, viewH * 0.5);
    fCtx.scale(zoom, zoom);
    fCtx.translate(-viewW * 0.5 - camera.x, -viewH * 0.5 - camera.y);

    // 4. 2.5D City Sidewalk, Paved Avenue Street & Steam Vents
    drawCityStreet(pal, nowSec);

    // 4b. Target Searchlights & Celebration Vertical Golden Sky Beams
    for (var sl = 0; sl < chainShards.length; sl++) {
      var tSh = chainShards[sl];
      if (!tSh.isDecoy && tSh.unlocked && !tSh.connected) {
        var sway = Math.sin(nowSec * 1.4 + sl) * 28;
        var sGrad = gCtx.createLinearGradient(tSh.x, tSh.topY, tSh.x + sway, tSh.topY - 340);
        sGrad.addColorStop(0, 'rgba(34, 211, 238, 0.24)');
        sGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
        gCtx.fillStyle = sGrad;
        gCtx.beginPath();
        gCtx.moveTo(tSh.x - 14, tSh.topY);
        gCtx.lineTo(tSh.x + sway - 46, tSh.topY - 340);
        gCtx.lineTo(tSh.x + sway + 46, tSh.topY - 340);
        gCtx.lineTo(tSh.x + 14, tSh.topY);
        gCtx.closePath();
        gCtx.fill();
      }
    }

    for (var sb = 0; sb < skyBeams.length; sb++) {
      var beamSky = skyBeams[sb];
      var bFrac = Math.max(0, beamSky.life / beamSky.maxLife);
      var bGrad = gCtx.createLinearGradient(beamSky.x, beamSky.y, beamSky.x, -260);
      bGrad.addColorStop(0, 'rgba(253, 230, 138, ' + (0.82 * bFrac) + ')');
      bGrad.addColorStop(0.5, 'rgba(16, 185, 129, ' + (0.42 * bFrac) + ')');
      bGrad.addColorStop(1, 'rgba(253, 230, 138, 0)');
      gCtx.fillStyle = bGrad;
      gCtx.fillRect(beamSky.x - 22 * bFrac, -260, 44 * bFrac, beamSky.y + 260);
    }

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

    // 6. Patched Cross-Reference Chords + Living Rainbow Chord Sparks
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

    for (var cs = 0; cs < chordSparks.length; cs++) {
      var spk = chordSparks[cs];
      var cmx = (spk.a.x + spk.b.x) * 0.5;
      var cmy = Math.min(spk.a.y, spk.b.y) - 105;
      var u = spk.t;
      var inv = 1 - u;
      var qx = inv * inv * spk.a.x + 2 * inv * u * cmx + u * u * spk.b.x;
      var qy = inv * inv * (spk.a.y - 10) + 2 * inv * u * cmy + u * u * (spk.b.y - 10);
      gCtx.globalAlpha = Math.max(0, spk.life / spk.maxLife);
      gCtx.fillStyle = 'hsl(' + spk.hue + ', 95%, 70%)';
      gCtx.beginPath();
      gCtx.arc(qx, qy, 5, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.globalAlpha = 1;
    }

    // Overhead Sky-Hooks & Golden Sky-Arc Motes
    drawSkyHooks(nowSec);
    drawSkyMotes(nowSec);

    // Sense Guiding Laser + Golden Target Beacon to Next Unlocked Building/Car
    var trueTarget = getNextUnlockedTarget();
    if (senseTimer > 0 && trueTarget) {
      gCtx.save();
      gCtx.shadowColor = 'rgba(250, 204, 21, 0.9)';
      gCtx.shadowBlur = 14;
      gCtx.setLineDash([10, 7]);
      gCtx.lineDashOffset = -nowSec * 42;
      gCtx.strokeStyle = 'rgba(253, 230, 138, 0.94)';
      gCtx.lineWidth = 3.6;
      gCtx.beginPath();
      gCtx.moveTo(hero.x, hero.y - 6);
      gCtx.lineTo(trueTarget.x, trueTarget.y);
      gCtx.stroke();

      gCtx.setLineDash([]);
      var pulseR = (trueTarget.r || 30) + 14 + Math.sin(nowSec * 7) * 5;
      gCtx.strokeStyle = 'rgba(253, 224, 71, 0.88)';
      gCtx.lineWidth = 3;
      gCtx.beginPath();
      gCtx.arc(trueTarget.x, trueTarget.y, pulseR, 0, Math.PI * 2);
      gCtx.stroke();

      var beadU = (nowSec * 1.45) % 1;
      var bx = hero.x + (trueTarget.x - hero.x) * beadU;
      var by = (hero.y - 6) + (trueTarget.y - (hero.y - 6)) * beadU;
      gCtx.fillStyle = '#fef9c3';
      gCtx.beginPath();
      gCtx.arc(bx, by, 5.5, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.restore();
    }

    // 7. Render 2.5D Buildings, Houses, Shops & Vehicles (No Vertical Pipes!)
    var aimed = findAimedTarget();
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

    for (var ws = 0; ws < webSplats.length; ws++) {
      var spl = webSplats[ws];
      var sa = Math.min(1, spl.life / 1.1);
      var spx = spl.prop.x + spl.ox;
      var spy = spl.prop.topY + spl.oy;
      wCtx.save();
      wCtx.globalAlpha = sa * 0.9;
      wCtx.strokeStyle = '#e0f2fe';
      wCtx.lineWidth = 1.5;
      for (var spkIdx = 0; spkIdx < 6; spkIdx++) {
        var spkAng = (spkIdx * Math.PI) / 3;
        wCtx.beginPath();
        wCtx.moveTo(spx, spy);
        wCtx.lineTo(spx + Math.cos(spkAng) * spl.r, spy + Math.sin(spkAng) * spl.r);
        wCtx.stroke();
      }
      wCtx.beginPath();
      wCtx.arc(spx, spy, spl.r * 0.55, 0, Math.PI * 2);
      wCtx.stroke();
      wCtx.restore();
    }

    for (var lr = 0; lr < landingRings.length; lr++) {
      var lring = landingRings[lr];
      var lprog = 1 - Math.max(0, lring.life / lring.maxLife);
      var lrad = lring.r + (lring.maxR - lring.r) * lprog;
      fCtx.save();
      fCtx.globalAlpha = (1 - lprog) * 0.85;
      fCtx.strokeStyle = lring.color || '#fde68a';
      fCtx.lineWidth = 3 * (1 - lprog * 0.5);
      fCtx.beginPath();
      fCtx.ellipse(lring.x, lring.y, lrad, lrad * 0.34, 0, 0, Math.PI * 2);
      fCtx.stroke();
      fCtx.restore();
    }

    for (var wbIdx = 0; wbIdx < webBullets.length; wbIdx++) {
      var bDraw = webBullets[wbIdx];
      if (bDraw.trail.length > 1) {
        gCtx.save();
        gCtx.strokeStyle = 'rgba(34, 211, 238, 0.72)';
        gCtx.lineWidth = 4;
        gCtx.lineCap = 'round';
        gCtx.beginPath();
        gCtx.moveTo(bDraw.trail[0].x, bDraw.trail[0].y);
        for (var ti = 1; ti < bDraw.trail.length; ti++) {
          gCtx.lineTo(bDraw.trail[ti].x, bDraw.trail[ti].y);
        }
        gCtx.stroke();
        gCtx.restore();
      }

      gCtx.fillStyle = 'rgba(34, 211, 238, 0.62)';
      gCtx.beginPath();
      gCtx.arc(bDraw.x, bDraw.y, bDraw.r + 5, 0, Math.PI * 2);
      gCtx.fill();

      wCtx.save();
      wCtx.fillStyle = '#ffffff';
      wCtx.beginPath();
      wCtx.arc(bDraw.x, bDraw.y, bDraw.r, 0, Math.PI * 2);
      wCtx.fill();
      wCtx.strokeStyle = '#22d3ee';
      wCtx.lineWidth = 1.8;
      wCtx.beginPath();
      wCtx.moveTo(bDraw.x - bDraw.r, bDraw.y);
      wCtx.lineTo(bDraw.x + bDraw.r, bDraw.y);
      wCtx.moveTo(bDraw.x, bDraw.y - bDraw.r);
      wCtx.lineTo(bDraw.x, bDraw.y + bDraw.r);
      wCtx.stroke();
      wCtx.restore();
    }

    // 10. Berean Web-Weaver Hero (with Golden Flow Trail)
    drawBereanHero(hero.x, hero.y, hero.facing, swing.active, hero.parachute);

    // 11. FX Particles (including Confetti!) & Scaled Floating Popups
    for (var p = 0; p < particles.length; p++) {
      var pt = particles[p];
      fCtx.save();
      fCtx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      fCtx.fillStyle = pt.color;
      if (pt.confetti) {
        fCtx.translate(pt.x, pt.y);
        fCtx.rotate(pt.rot || 0);
        fCtx.fillRect(-pt.r, -pt.r * 0.55, pt.r * 2, pt.r * 1.1);
      } else {
        fCtx.beginPath();
        fCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        fCtx.fill();
      }
      fCtx.restore();
    }

    for (var u = 0; u < popups.length; u++) {
      var pop = popups[u];
      var pAlpha = Math.max(0, pop.life / pop.maxLife);
      var sc = pop.scale || 1;
      fCtx.save();
      fCtx.globalAlpha = pAlpha;
      fCtx.font = '900 ' + Math.round(14 * sc) + 'px Inter, sans-serif';
      fCtx.textAlign = 'center';
      fCtx.lineWidth = 3.5;
      fCtx.strokeStyle = 'rgba(7, 11, 24, 0.85)';
      fCtx.strokeText(pop.text, pop.x, pop.y);
      fCtx.fillStyle = pop.color;
      fCtx.fillText(pop.text, pop.x, pop.y);
      fCtx.restore();
    }

    wCtx.restore();
    gCtx.restore();
    fCtx.restore();

    // 12. Off-Screen Edge Waypoint Pills (screen-space)
    drawEdgeWaypoints(pal, nowSec);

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

    // Street Steam Vents (launch Spider-Hero skyward!)
    for (var sv = 0; sv < steamVents.length; sv++) {
      var vent = steamVents[sv];
      wCtx.fillStyle = '#1e293b';
      wCtx.fillRect(vent.x - 16, STREET_Y + 1, 32, 6);
      wCtx.fillStyle = '#64748b';
      for (var gr = -10; gr <= 10; gr += 5) {
        wCtx.fillRect(vent.x + gr - 1, STREET_Y + 2, 2, 4);
      }
      for (var stP = 0; stP < 3; stP++) {
        var ph = (nowSec * 1.4 + stP * 0.33 + sv * 0.2) % 1;
        wCtx.fillStyle = 'rgba(224, 242, 254, ' + ((1 - ph) * 0.34).toFixed(2) + ')';
        wCtx.beginPath();
        wCtx.arc(vent.x + Math.sin(ph * 6 + sv) * 5, STREET_Y - ph * 46, 5 + ph * 9, 0, Math.PI * 2);
        wCtx.fill();
      }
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
    var celebrating = (sh.celebrateTimer || 0) > 0;
    if (celebrating) {
      var pulseFrac = sh.celebrateTimer / 2.4;
      gCtx.save();
      gCtx.fillStyle = 'rgba(253, 230, 138, ' + (0.28 * pulseFrac).toFixed(2) + ')';
      gCtx.beginPath();
      gCtx.roundRect(left - 12, top - 12, w + 24, h + 18, 16);
      gCtx.fill();
      gCtx.restore();
    }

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
          var lit = celebrating || sh.connected || ((r + c + sh.bookIdx) % 3) !== 0;
          wCtx.fillStyle = lit ? (sh.connected || celebrating ? '#fde68a' : '#38bdf8') : 'rgba(15, 23, 42, 0.8)';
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
          wCtx.fillStyle = (celebrating || sh.connected || (br + bc) % 2 === 0) ? '#fef08a' : '#1e293b';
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
      wCtx.fillStyle = (celebrating || sh.connected) ? '#fde68a' : '#1e293b';
      wCtx.fillRect(left + 16, top + 16, 24, 24);
      wCtx.fillRect(left + w - 40, top + 16, 24, 24);

      // Striped Awning (bouncy trampoline!)
      var awnY = top + 54 + ((sh.awningBounce || 0) > 0 ? Math.sin(sh.awningBounce * 26) * 6 : 0);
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
    // Golden Flow Trail at high speed / combo / somersault / zip
    if (hero.flowTrail.length > 1 && !introActive) {
      gCtx.save();
      for (var fi = 1; fi < hero.flowTrail.length; fi++) {
        var fp0 = hero.flowTrail[fi - 1];
        var fp1 = hero.flowTrail[fi];
        var fa = Math.max(0, fp1.life / fp1.maxLife);
        gCtx.strokeStyle = flowCombo >= 2
          ? 'rgba(253, 230, 138, ' + (fa * 0.72).toFixed(2) + ')'
          : 'rgba(34, 211, 238, ' + (fa * 0.52).toFixed(2) + ')';
        gCtx.lineWidth = 2 + fa * 8;
        gCtx.lineCap = 'round';
        gCtx.beginPath();
        gCtx.moveTo(fp0.x, fp0.y);
        gCtx.lineTo(fp1.x, fp1.y);
        gCtx.stroke();
      }
      gCtx.restore();
    }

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

    // Flowing Web-Cape Ribbon + Golden Scarf
    if (hero.ribbon.length > 1 && !introActive) {
      wCtx.strokeStyle = 'rgba(220, 38, 38, 0.78)';
      wCtx.lineWidth = 5.5;
      wCtx.lineCap = 'round';
      wCtx.lineJoin = 'round';
      wCtx.beginPath();
      wCtx.moveTo(hero.ribbon[0].x, hero.ribbon[0].y);
      for (var rk = 1; rk < hero.ribbon.length; rk++) {
        wCtx.lineTo(hero.ribbon[rk].x, hero.ribbon[rk].y);
      }
      wCtx.stroke();
    }

    if (hero.scarf.length > 1 && !introActive) {
      wCtx.strokeStyle = '#fde68a';
      wCtx.lineWidth = 4.2;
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

    var pose = introActive ? (swinging ? 'swing' : 'air') : (hero.pose || 'perch');
    var tilt = swinging
      ? Math.max(-0.55, Math.min(0.55, swing.omega * 0.28))
      : (pose === 'somersault'
        ? ((1 - hero.somersaultTimer / 0.56) * Math.PI * 2 * facing)
        : (pose === 'zip'
          ? (facing * 0.42)
          : (pose === 'crawl' ? -0.18 * facing : hero.vx * 0.0007)));
    wCtx.rotate(tilt);
    wCtx.scale(facing, 1);

    if (pose === 'somersault') {
      gCtx.save();
      gCtx.strokeStyle = 'rgba(253, 230, 138, 0.68)';
      gCtx.lineWidth = 3;
      gCtx.beginPath();
      gCtx.arc(x, y, 26, 0, Math.PI * 2);
      gCtx.stroke();
      gCtx.restore();
    }

    var crouchY = pose === 'perch' ? 4 : 0;
    var stride = (pose === 'run' || pose === 'crawl') ? Math.sin(hero.walkPhase) * 7 : 0;

    // Legs
    wCtx.strokeStyle = '#1d4ed8';
    wCtx.lineWidth = 6.5;
    wCtx.lineCap = 'round';
    wCtx.beginPath();
    wCtx.moveTo(-4, 6 + crouchY * 0.5);
    if (pose === 'swing' || pose === 'somersault') {
      wCtx.lineTo(-12, 16);
      wCtx.moveTo(4, 6);
      wCtx.lineTo(12, 12);
    } else if (pose === 'crawl') {
      wCtx.lineTo(-13, 12 + stride * 0.45);
      wCtx.lineTo(-17, 19 + stride * 0.35);
      wCtx.moveTo(4, 6);
      wCtx.lineTo(13, 12 - stride * 0.45);
      wCtx.lineTo(17, 19 - stride * 0.35);
    } else if (pose === 'zip') {
      wCtx.lineTo(-14, 10);
      wCtx.moveTo(4, 6);
      wCtx.lineTo(-8, 16);
    } else if (pose === 'perch') {
      wCtx.lineTo(-9, 17);
      wCtx.moveTo(4, 8);
      wCtx.lineTo(9, 17);
    } else {
      wCtx.lineTo(-7 + stride, 20);
      wCtx.moveTo(4, 6);
      wCtx.lineTo(7 - stride, 20);
    }
    wCtx.stroke();

    // Crimson Boots
    wCtx.strokeStyle = '#dc2626';
    wCtx.lineWidth = 7;
    wCtx.beginPath();
    if (pose === 'swing' || pose === 'somersault') {
      wCtx.moveTo(-12, 16);
      wCtx.lineTo(-15, 22);
      wCtx.moveTo(12, 12);
      wCtx.lineTo(16, 20);
    } else if (pose === 'crawl') {
      wCtx.moveTo(-17, 19 + stride * 0.35);
      wCtx.lineTo(-20, 22 + stride * 0.35);
      wCtx.moveTo(17, 19 - stride * 0.35);
      wCtx.lineTo(20, 22 - stride * 0.35);
    } else if (pose === 'zip') {
      wCtx.moveTo(-14, 10);
      wCtx.lineTo(-19, 12);
      wCtx.moveTo(-8, 16);
      wCtx.lineTo(-13, 19);
    } else {
      wCtx.moveTo(-7 + stride, 20);
      wCtx.lineTo(-8 + stride, 24);
      wCtx.moveTo(7 - stride, 20);
      wCtx.lineTo(9 - stride, 24);
    }
    wCtx.stroke();

    // Torso
    wCtx.fillStyle = '#1d4ed8';
    wCtx.beginPath();
    wCtx.roundRect(-9, -9 + crouchY, 18, 18, 6);
    wCtx.fill();

    wCtx.fillStyle = '#dc2626';
    wCtx.beginPath();
    wCtx.moveTo(-8, -9 + crouchY);
    wCtx.lineTo(8, -9 + crouchY);
    wCtx.lineTo(5, 4 + crouchY);
    wCtx.lineTo(-5, 4 + crouchY);
    wCtx.closePath();
    wCtx.fill();

    // Arms
    wCtx.strokeStyle = '#dc2626';
    wCtx.lineWidth = 5.5;
    wCtx.beginPath();
    wCtx.moveTo(4, -5 + crouchY);
    if (pose === 'swing' || pose === 'zip') {
      wCtx.lineTo(16, -16 + crouchY);
      wCtx.moveTo(-5, -5 + crouchY);
      wCtx.lineTo(-14, 4 + crouchY);
    } else if (pose === 'crawl') {
      wCtx.lineTo(15, -13 - stride * 0.65);
      wCtx.lineTo(19, -18 - stride * 0.55);
      wCtx.moveTo(-5, -5 + crouchY);
      wCtx.lineTo(-15, -12 + stride * 0.65);
      wCtx.lineTo(-19, -17 + stride * 0.55);
    } else if (pose === 'perch') {
      wCtx.lineTo(11, 8);
      wCtx.moveTo(-5, -3 + crouchY);
      wCtx.lineTo(-12, 8);
    } else {
      wCtx.lineTo(13 - stride * 0.6, -2 + crouchY);
      wCtx.moveTo(-5, -5 + crouchY);
      wCtx.lineTo(-13 + stride * 0.6, 3 + crouchY);
    }
    wCtx.stroke();

    // Mask Head
    wCtx.fillStyle = '#dc2626';
    wCtx.beginPath();
    wCtx.arc(0, -17 + crouchY, 11.5, 0, Math.PI * 2);
    wCtx.fill();
    wCtx.strokeStyle = '#0f172a';
    wCtx.lineWidth = 1.8;
    wCtx.stroke();

    // White Eye Lenses
    wCtx.fillStyle = '#ffffff';
    wCtx.beginPath();
    wCtx.moveTo(-4, -18 + crouchY);
    wCtx.quadraticCurveTo(-1, -22 + crouchY, 2, -16 + crouchY);
    wCtx.quadraticCurveTo(-1, -14 + crouchY, -4, -18 + crouchY);
    wCtx.fill();

    wCtx.beginPath();
    wCtx.moveTo(3, -16 + crouchY);
    wCtx.quadraticCurveTo(7, -23 + crouchY, 10, -17 + crouchY);
    wCtx.quadraticCurveTo(7, -13 + crouchY, 3, -16 + crouchY);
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
      if (sh.connected) {
        listHtml.push(
          '<button type="button" class="sws-webmap-card" data-node-id="' + escapeHtml(sh.id) + '" style="text-align:inherit;cursor:pointer;color:inherit;">' +
            '<strong>T' + sh.tier + ' \u00B7 ' + escapeHtml(sh.parentRef ? (sh.parentRef + ' \u21C4 ' + sh.ref) : sh.ref) + '</strong>' +
            '<div>' + escapeHtml(sh.text) + '</div><div style="opacity:0.8;margin-top:3px;font-size:11.5px;">' + escapeHtml(sh.linkInsight) + '</div>' +
          '</button>'
        );
      } else {
        listHtml.push(
          '<div class="sws-webmap-card locked">' +
            '<strong>T' + sh.tier + ' \u00B7 ' + escapeHtml(sh.parentRef ? (sh.parentRef + ' \u21C4 ' + sh.ref) : sh.ref) + '</strong>' +
            '<div>' + (sh.unlocked ? 'Unlocked on the street — tap or swing to connect!' : escapeHtml(t('lockedTierMsg', { parentRef: sh.parentRef || currentStage.rootRef }))) + '</div>' +
          '</div>'
        );
      }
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
    if (stageStartOpen) showStageStartSpotlight();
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

  function closeEmbedTheater() {
    var posted = false;
    try {
      if (global.parent && global.parent !== global) {
        global.parent.postMessage({ type: 'BDA_CLOSE_THEATER', app: 'scripture-web-swinger' }, '*');
        posted = true;
      }
    } catch (e) {}
    if (!posted) {
      try {
        if (global.history && global.history.length > 1) {
          global.history.back();
        }
      } catch (e) {}
    }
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
    if (els.closeEmbedBtn) {
      els.closeEmbedBtn.addEventListener('click', closeEmbedTheater);
    }
    if (els.stageStartBtn) {
      els.stageStartBtn.addEventListener('click', function () {
        ensureAudio();
        dismissStageStart();
      });
    }

    // Direct Tap-on-Canvas to Shoot Web Bullets!
    worldCanvas.addEventListener('pointerdown', function (e) {
      if (introActive || paused || levelComplete) return;
      ensureAudio();
      dismissStageStart();
      var pt = screenToWorld(e.clientX, e.clientY);
      fireWebBullet(pt.x, pt.y);
    });

    if (els.webmapList) {
      els.webmapList.addEventListener('click', function (e) {
        var card = e.target.closest ? e.target.closest('[data-node-id]') : null;
        if (!card) return;
        var nodeId = card.getAttribute('data-node-id');
        for (var i = 0; i < chainShards.length; i++) {
          if (chainShards[i].id === nodeId && chainShards[i].connected) {
            openVersePopup(chainShards[i]);
            break;
          }
        }
      });
    }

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
      dismissStageStart();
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

    // Shoot Web Bullet Button (J / X / Shift)
    if (els.shootBtn) {
      els.shootBtn.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        input.shootPointerId = e.pointerId;
        input.shootHeld = true;
        els.shootBtn.classList.add('active');
        try { els.shootBtn.setPointerCapture(e.pointerId); } catch (err) {}
        fireWebBullet();
      });
      var endShoot = function (e) {
        if (input.shootPointerId !== null && e.pointerId !== input.shootPointerId) return;
        input.shootPointerId = null;
        input.shootHeld = false;
        els.shootBtn.classList.remove('active');
      };
      els.shootBtn.addEventListener('pointerup', endShoot);
      els.shootBtn.addEventListener('pointercancel', endShoot);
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
      if (e.repeat && (e.code === 'Space' || e.code === 'KeyK' || e.code === 'Enter' || e.code === 'KeyW' || e.code === 'ArrowUp')) return;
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
        else if (stageStartOpen) dismissStageStart();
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
        if (e.code === 'Space' || e.code === 'KeyK' || e.code === 'Enter') {
          e.preventDefault();
          beginWebAction();
        } else if (e.code === 'KeyJ' || e.code === 'KeyX' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
          e.preventDefault();
          input.shootHeld = true;
          if (els.shootBtn) els.shootBtn.classList.add('active');
          fireWebBullet();
        } else if (e.code === 'KeyW' || e.code === 'ArrowUp') {
          if (!hero.wallClimb || Math.abs(input.joyX) > 0.45) {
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
      if (e.code === 'Space' || e.code === 'KeyK' || e.code === 'Enter') {
        releaseWebAction();
      } else if (e.code === 'KeyJ' || e.code === 'KeyX' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        input.shootHeld = false;
        if (els.shootBtn) els.shootBtn.classList.remove('active');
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
    if (els.fsBtn) {
      var fsActive = document.documentElement.getAttribute('data-bda-fullscreen') === '1' || isNativeFs();
      els.fsBtn.setAttribute('aria-pressed', fsActive ? 'true' : 'false');
    }
    updateJoystickVisual(0.85, -0.4);
    bindEvents();
    loadLevel(state.level, true);
    requestAnimationFrame(frameLoop);
  }

  init();
})(window);
