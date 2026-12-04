/* global window, document */
/**
 * Bible Doctrine Academy — Automated 10-Season Liturgical & Calendar Theme Engine (JS)
 * Mirrors wordpress-upgrade/bda-interactive-academy/includes/seasonal-theme-engine.php
 * Supports Computus (2026-2099), ?bda_season=<slug>|off, ?season=<slug>|off, and Season Preview.
 * Release: 2026.12.05
 */
(function (global) {
  'use strict';

  var SEASONS = {
    christmas: {
      slug: 'christmas',
      label: 'Advent & Christmas — Star of Bethlehem',
      badge: 'Advent & Christmas',
      accent: '#14532D',
      gold: '#D4AF37',
      ribbon: '#991B1B',
      verse_ref: 'Luke 2:11',
      verse_text: 'Today in the city of David a Savior has been born to you. He is Christ the Lord!',
      spotlight_tool_slug: 'scripture-web-swinger',
      dates: 'Nov 28 – Jan 5'
    },
    epiphany: {
      slug: 'epiphany',
      label: 'Epiphany — Light to the Nations',
      badge: 'Epiphany',
      accent: '#1E3A8A',
      gold: '#D4AF37',
      ribbon: '#0F766E',
      verse_ref: 'Isaiah 60:1',
      verse_text: 'Arise, shine, for your light has come, and the glory of the LORD rises upon you.',
      spotlight_tool_slug: 'biblemaps',
      dates: 'Jan 6 – Jan 20'
    },
    winter: {
      slug: 'winter',
      label: 'Winter Study — Word in Season',
      badge: 'Winter Study',
      accent: '#1E293B',
      gold: '#C5A059',
      ribbon: '#0284C7',
      verse_ref: 'Psalm 119:105',
      verse_text: 'Your word is a lamp to my feet and a light to my path.',
      spotlight_tool_slug: 'hebrew-alphabet',
      dates: 'Jan 21 – Ash Wed Eve'
    },
    lent: {
      slug: 'lent',
      label: 'Lent — Contemplation & Repentance',
      badge: 'Season of Lent',
      accent: '#4C1D95',
      gold: '#C5A059',
      ribbon: '#6D28D9',
      verse_ref: 'Psalm 51:10',
      verse_text: 'Create in me a clean heart, O God, and renew a right spirit within me.',
      spotlight_tool_slug: 'ten-commandments',
      dates: 'Ash Wednesday – Holy Saturday'
    },
    easter: {
      slug: 'easter',
      label: 'Eastertide — The Risen Christ',
      badge: 'Resurrection Season',
      accent: '#92400E',
      gold: '#F59E0B',
      ribbon: '#B45309',
      verse_ref: 'Matthew 28:6',
      verse_text: 'He is not here; He has risen, just as He said! Come, see the place where He lay.',
      spotlight_tool_slug: 'prophecy-viewer',
      dates: 'Easter Sunday – Pentecost Eve'
    },
    pentecost: {
      slug: 'pentecost',
      label: 'Pentecost — Fire of the Spirit',
      badge: 'Pentecost',
      accent: '#991B1B',
      gold: '#F59E0B',
      ribbon: '#DC2626',
      verse_ref: 'Acts 1:8',
      verse_text: 'But you will receive power when the Holy Spirit comes upon you, and you will be My witnesses.',
      spotlight_tool_slug: 'nt-apostolic-studio',
      dates: 'Pentecost Sunday – Jun 14'
    },
    summer: {
      slug: 'summer',
      label: 'Summer Outreach — Harvest Fields',
      badge: 'Summer Mission',
      accent: '#065F46',
      gold: '#D4AF37',
      ribbon: '#0D9488',
      verse_ref: 'Matthew 28:19',
      verse_text: 'Therefore go and make disciples of all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit.',
      spotlight_tool_slug: 'global-peacemaking',
      dates: 'Jun 15 – Aug 14'
    },
    fall: {
      slug: 'fall',
      label: 'Autumn Term — Semper Reformanda Study',
      badge: 'Autumn Term',
      accent: '#7C2D12',
      gold: '#D97706',
      ribbon: '#9A3412',
      verse_ref: '2 Timothy 2:15',
      verse_text: 'Make every effort to present yourself approved to God, an unashamed workman who accurately handles the word of truth.',
      spotlight_tool_slug: 'concept-mapper',
      dates: 'Aug 15 – Oct 24 & Nov 6 – Nov 17'
    },
    reformation: {
      slug: 'reformation',
      label: 'Reformation Heritage — Sola Scriptura',
      badge: 'Reformation',
      accent: '#7F1D1D',
      gold: '#C5A059',
      ribbon: '#B91C1C',
      verse_ref: 'Romans 1:17',
      verse_text: 'For the gospel reveals the righteousness of God that comes by faith from start to finish, just as it is written: “The righteous will live by faith.”',
      spotlight_tool_slug: 'comparative-theology',
      dates: 'Oct 25 – Nov 5'
    },
    thanksgiving: {
      slug: 'thanksgiving',
      label: 'Thanksgiving — Grateful Praise',
      badge: 'Thanksgiving',
      accent: '#78350F',
      gold: '#D97706',
      ribbon: '#B45309',
      verse_ref: 'Psalm 100:4',
      verse_text: 'Enter His gates with thanksgiving and His courts with praise; give thanks to Him and bless His name.',
      spotlight_tool_slug: 'daily-scripture-quest',
      dates: 'Nov 18 – Nov 27'
    }
  };

  function getEasterSundayUTC(year) {
    var a = year % 19;
    var b = Math.floor(year / 100);
    var c = year % 100;
    var d = Math.floor(b / 4);
    var e = b % 4;
    var f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4);
    var k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(year, month - 1, day);
  }

  function parseUtcDayMs(dateInput) {
    if (dateInput instanceof Date && !isNaN(dateInput.getTime())) {
      return Date.UTC(dateInput.getUTCFullYear(), dateInput.getUTCMonth(), dateInput.getUTCDate());
    }
    if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateInput.trim())) {
      var parts = dateInput.trim().slice(0, 10).split('-');
      return Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    }
    var now = new Date();
    return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  }

  function computeSeasonByDate(dateInput) {
    var dayMs = parseUtcDayMs(dateInput);
    var dt = new Date(dayMs);
    var y = dt.getUTCFullYear();
    var m = dt.getUTCMonth() + 1;
    var d = dt.getUTCDate();

    if ((m === 11 && d >= 28) || m === 12 || (m === 1 && d <= 5)) {
      return SEASONS.christmas;
    }
    if (m === 1 && d >= 6 && d <= 20) {
      return SEASONS.epiphany;
    }
    if ((m === 10 && d >= 25) || (m === 11 && d <= 5)) {
      return SEASONS.reformation;
    }
    if (m === 11 && d >= 18 && d <= 27) {
      return SEASONS.thanksgiving;
    }

    var DAY_MS = 86400000;
    var easterMs = getEasterSundayUTC(y);
    var ashWedMs = easterMs - 46 * DAY_MS;
    var pentecostMs = easterMs + 49 * DAY_MS;
    var jun15Ms = Date.UTC(y, 5, 15);
    var pentecostEndMs = Math.max(jun15Ms - DAY_MS, pentecostMs + 6 * DAY_MS);

    if (dayMs >= ashWedMs && dayMs < easterMs) {
      return SEASONS.lent;
    }
    if (dayMs >= easterMs && dayMs < pentecostMs) {
      return SEASONS.easter;
    }
    if (dayMs >= pentecostMs && dayMs <= pentecostEndMs) {
      return SEASONS.pentecost;
    }
    if (m === 1 || dayMs < ashWedMs) {
      return SEASONS.winter;
    }
    if (dayMs > pentecostEndMs && ((m === 6) || (m === 7) || (m === 8 && d <= 14))) {
      return SEASONS.summer;
    }
    return SEASONS.fall;
  }

  function readQuerySeasonOverride() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = params.get('bda_season') || params.get('season');
      if (!raw) return '';
      var clean = String(raw).trim().toLowerCase();
      if (clean === 'off' || clean === 'auto' || SEASONS[clean]) return clean;
    } catch (e) {}
    return '';
  }

  function getActiveSeason(dateOverride) {
    if (dateOverride) {
      return computeSeasonByDate(dateOverride);
    }
    var qOverride = readQuerySeasonOverride();
    if (qOverride === 'off') return null;
    if (qOverride && qOverride !== 'auto' && SEASONS[qOverride]) return SEASONS[qOverride];

    try {
      var saved = sessionStorage.getItem('bda_season_preview') || localStorage.getItem('bda_season_preview');
      if (saved === 'off') return null;
      if (saved && saved !== 'auto' && SEASONS[saved]) return SEASONS[saved];
    } catch (e) {}

    return computeSeasonByDate(null);
  }

  function applySeason(modeOrSlug) {
    var root = document.documentElement;
    if (modeOrSlug !== undefined) {
      var clean = String(modeOrSlug || 'auto').trim().toLowerCase();
      try {
        if (clean === 'auto') {
          localStorage.removeItem('bda_season_preview');
          sessionStorage.removeItem('bda_season_preview');
        } else {
          localStorage.setItem('bda_season_preview', clean);
          sessionStorage.setItem('bda_season_preview', clean);
        }
      } catch (e) {}
    }

    var active = getActiveSeason(null);
    if (!active) {
      root.removeAttribute('data-bda-season');
      root.style.removeProperty('--bda-season-accent');
      root.style.removeProperty('--bda-season-gold');
      root.style.removeProperty('--bda-season-ribbon');
      return null;
    }

    root.setAttribute('data-bda-season', active.slug);
    root.style.setProperty('--bda-season-accent', active.accent);
    root.style.setProperty('--bda-season-gold', active.gold);
    root.style.setProperty('--bda-season-ribbon', active.ribbon);
    return active;
  }

  applySeason();

  global.BDA_SEASON_ENGINE = {
    SEASONS: SEASONS,
    getEasterSundayUTC: getEasterSundayUTC,
    getActiveSeason: getActiveSeason,
    applySeason: applySeason,
    getAllSeasons: function () {
      return Object.keys(SEASONS).map(function (k) { return SEASONS[k]; });
    }
  };
})(window);
