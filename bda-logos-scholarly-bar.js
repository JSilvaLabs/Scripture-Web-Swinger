/* global window, document, navigator, setTimeout */
/* BDA Study Sources & Reference Page Modal for Scripture-Web-Swinger (APA / MLA / Turabian A-Z, Zero External Links) */
(function () {
  if (window.__bdaLogosBarLoaded) return;
  window.__bdaLogosBarLoaded = true;

  var ITEMS = [
    {
      title: 'Commentary on the New Testament Use of the Old Testament',
      authors: 'G. K. Beale & D. A. Carson, eds.',
      publisher: 'Baker Academic',
      year: '2007',
      category: 'Intertextuality',
      alphaKey: 'beale, g k | 2007 | commentary on the new testament use of the old testament',
      note: 'Shows how New Testament authors weave Old Testament promises into unified Christ-centered cross-reference chains.',
      apaPlain: 'Beale, G. K., & Carson, D. A. (Eds.). (2007). Commentary on the New Testament Use of the Old Testament. Baker Academic.',
      apaHtml: 'Beale, G. K., &amp; Carson, D. A. (Eds.). (2007). <em>Commentary on the New Testament Use of the Old Testament</em>. Baker Academic.',
      mlaPlain: 'Beale, G. K., and D. A. Carson, editors. Commentary on the New Testament Use of the Old Testament. Baker Academic, 2007.',
      mlaHtml: 'Beale, G. K., and D. A. Carson, editors. <em>Commentary on the New Testament Use of the Old Testament</em>. Baker Academic, 2007.',
      turPlain: 'Beale, G. K., and D. A. Carson, eds. Commentary on the New Testament Use of the Old Testament. Grand Rapids: Baker Academic, 2007.',
      turHtml: 'Beale, G. K., and D. A. Carson, eds. <em>Commentary on the New Testament Use of the Old Testament</em>. Grand Rapids: Baker Academic, 2007.'
    },
    {
      title: 'Berean Standard Bible (BSB)',
      authors: 'Berean Bible Translation Committee',
      publisher: 'Bible Hub & Discovery Bible',
      year: '2023',
      category: 'Bible Text',
      alphaKey: 'berean bible translation committee | 2023 | berean standard bible',
      note: 'Public-domain modern English Bible translation powering every cross-reference shard, insight pill, and circle chord.',
      apaPlain: 'Berean Bible Translation Committee. (2023). Berean Standard Bible (BSB). Bible Hub & Discovery Bible.',
      apaHtml: 'Berean Bible Translation Committee. (2023). <em>Berean Standard Bible (BSB)</em>. Bible Hub &amp; Discovery Bible.',
      mlaPlain: 'Berean Bible Translation Committee. Berean Standard Bible (BSB). Bible Hub and Discovery Bible, 2023.',
      mlaHtml: 'Berean Bible Translation Committee. <em>Berean Standard Bible (BSB)</em>. Bible Hub and Discovery Bible, 2023.',
      turPlain: 'Berean Bible Translation Committee. Berean Standard Bible (BSB). Bible Hub and Discovery Bible, 2023.',
      turHtml: 'Berean Bible Translation Committee. <em>Berean Standard Bible (BSB)</em>. Bible Hub and Discovery Bible, 2023.'
    },
    {
      title: 'According to Plan: The Unfolding Revelation of God in the Bible',
      authors: 'Graeme Goldsworthy',
      publisher: 'InterVarsity Press',
      year: '2002',
      category: 'Biblical Theology',
      alphaKey: 'goldsworthy, graeme | 2002 | according to plan',
      note: 'Traces the unified redemptive storyline linking Creation, Covenant, Kingdom, Cross, and New Creation across all 66 books.',
      apaPlain: 'Goldsworthy, G. (2002). According to Plan: The Unfolding Revelation of God in the Bible. InterVarsity Press.',
      apaHtml: 'Goldsworthy, G. (2002). <em>According to Plan: The Unfolding Revelation of God in the Bible</em>. InterVarsity Press.',
      mlaPlain: 'Goldsworthy, Graeme. According to Plan: The Unfolding Revelation of God in the Bible. InterVarsity Press, 2002.',
      mlaHtml: 'Goldsworthy, Graeme. <em>According to Plan: The Unfolding Revelation of God in the Bible</em>. InterVarsity Press, 2002.',
      turPlain: 'Goldsworthy, Graeme. According to Plan: The Unfolding Revelation of God in the Bible. Downers Grove, IL: InterVarsity Press, 2002.',
      turHtml: 'Goldsworthy, Graeme. <em>According to Plan: The Unfolding Revelation of God in the Bible</em>. Downers Grove, IL: InterVarsity Press, 2002.'
    },
    {
      title: 'Three Views on the New Testament Use of the Old Testament',
      authors: 'Walter C. Kaiser Jr., Darrell L. Bock & Peter Enns',
      publisher: 'Zondervan Academic',
      year: '2008',
      category: 'Hermeneutics',
      alphaKey: 'kaiser, walter c | 2008 | three views on the new testament use of the old testament',
      note: 'Clarifies typological, predictive, and canonical methods for reading Old-to-New Testament cross-references faithfully.',
      apaPlain: 'Kaiser, W. C., Jr., Bock, D. L., & Enns, P. (2008). Three Views on the New Testament Use of the Old Testament. Zondervan Academic.',
      apaHtml: 'Kaiser, W. C., Jr., Bock, D. L., &amp; Enns, P. (2008). <em>Three Views on the New Testament Use of the Old Testament</em>. Zondervan Academic.',
      mlaPlain: 'Kaiser, Walter C., Jr., Darrell L. Bock, and Peter Enns. Three Views on the New Testament Use of the Old Testament. Zondervan Academic, 2008.',
      mlaHtml: 'Kaiser, Walter C., Jr., Darrell L. Bock, and Peter Enns. <em>Three Views on the New Testament Use of the Old Testament</em>. Zondervan Academic, 2008.',
      turPlain: 'Kaiser, Walter C., Jr., Darrell L. Bock, and Peter Enns. Three Views on the New Testament Use of the Old Testament. Grand Rapids: Zondervan Academic, 2008.',
      turHtml: 'Kaiser, Walter C., Jr., Darrell L. Bock, and Peter Enns. <em>Three Views on the New Testament Use of the Old Testament</em>. Grand Rapids: Zondervan Academic, 2008.'
    },
    {
      title: 'The Treasury of Scripture Knowledge',
      authors: 'R. A. Torrey, ed.',
      publisher: 'Hendrickson Publishers',
      year: '1995',
      category: 'Cross-References',
      alphaKey: 'torrey, r a | 1995 | treasury of scripture knowledge',
      note: 'Classic 500,000+ Scripture cross-reference compendium underlying our 63,779-arc canonical web visualization.',
      apaPlain: 'Torrey, R. A. (Ed.). (1995). The Treasury of Scripture Knowledge. Hendrickson Publishers.',
      apaHtml: 'Torrey, R. A. (Ed.). (1995). <em>The Treasury of Scripture Knowledge</em>. Hendrickson Publishers.',
      mlaPlain: 'Torrey, R. A., editor. The Treasury of Scripture Knowledge. Hendrickson Publishers, 1995.',
      mlaHtml: 'Torrey, R. A., editor. <em>The Treasury of Scripture Knowledge</em>. Hendrickson Publishers, 1995.',
      turPlain: 'Torrey, R. A., ed. The Treasury of Scripture Knowledge. Peabody, MA: Hendrickson Publishers, 1995.',
      turHtml: 'Torrey, R. A., ed. <em>The Treasury of Scripture Knowledge</em>. Peabody, MA: Hendrickson Publishers, 1995.'
    }
  ];

  ITEMS.sort(function (a, b) {
    return a.alphaKey.localeCompare(b.alphaKey);
  });

  var isInApp = false;
  try {
    var p = new URLSearchParams(window.location.search);
    isInApp = p.get('in_app') === '1' || /BuddyBoss-?App|LearnDash-?App|com\.bibledoc\.academy/i.test(navigator.userAgent || '');
  } catch (e) {}

  var citeMode = isInApp ? 'tur' : 'apa';
  var activeCat = 'ALL';
  var searchQuery = '';
  var CATEGORIES = ['ALL', 'Bible Text', 'Biblical Theology', 'Cross-References', 'Hermeneutics', 'Intertextuality'];
  var HAS_FILTERS = !isInApp;

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function copyText(txt, btn) {
    if (!txt) return;
    var mark = function () {
      var orig = btn.textContent;
      btn.textContent = 'Copied \u2713';
      setTimeout(function () { btn.textContent = orig; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(mark).catch(mark);
    } else {
      mark();
    }
  }

  function getPlainCite(it) {
    return citeMode === 'apa' ? it.apaPlain : citeMode === 'mla' ? it.mlaPlain : it.turPlain;
  }

  function getHtmlCite(it) {
    return citeMode === 'apa' ? it.apaHtml : citeMode === 'mla' ? it.mlaHtml : it.turHtml;
  }

  function getVisibleItems() {
    var q = searchQuery.trim().toLowerCase();
    return ITEMS.filter(function (it) {
      if (HAS_FILTERS && activeCat !== 'ALL' && it.category !== activeCat) return false;
      if (!q) return true;
      var hay = (it.title + ' ' + it.authors + ' ' + it.publisher + ' ' + it.category + ' ' + it.note + ' ' + it.year).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function mount() {
    if (!document.body) return;
    var style = document.createElement('style');
    style.id = 'bda-logos-bar-styles';
    style.textContent = [
      '#bda-logos-wrap{display:none !important;}',
      '#bda-logos-backdrop{position:fixed;inset:0;z-index:2147482999;background:rgba(0,0,0,0.68);display:none;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);}',
      '#bda-logos-backdrop.open{display:block;}',
      '#bda-logos-panel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(540px,calc(100vw - 24px));max-height:min(82dvh,650px);display:none;flex-direction:column;border-radius:16px;padding:16px 18px;z-index:2147483000;background:#141414;color:#f8fafc;border:1px solid #334155;box-shadow:0 24px 60px rgba(0,0,0,0.68);direction:ltr;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      'html[data-theme="light"] #bda-logos-panel{background:#f7f4eb;color:#0B192C;border-color:#cbd5e1;box-shadow:0 20px 46px rgba(15,23,42,0.28);}',
      '#bda-logos-panel.open{display:flex;}',
      '.bda-lp-hdr{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding-bottom:10px;border-bottom:1px solid rgba(148,163,184,0.28);margin-bottom:10px;flex-shrink:0;}',
      '.bda-lp-kicker{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#D4AF37;margin-bottom:2px;}',
      'html[data-theme="light"] .bda-lp-kicker{color:#92400E;}',
      '.bda-lp-hdr strong{font-family:Georgia,"Times New Roman",serif;font-size:15.5px;display:block;}',
      '.bda-lp-sub{font-size:11.5px;opacity:0.85;margin:3px 0 0;line-height:1.35;}',
      '.bda-lp-close{background:none;border:1px solid rgba(148,163,184,0.35);border-radius:8px;min-width:44px;min-height:44px;font-size:18px;cursor:pointer;color:inherit;}',
      '.bda-lp-search-row{margin-bottom:8px;flex-shrink:0;}',
      '.bda-lp-search{width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.45);background:rgba(30,41,59,0.65);color:inherit;font-size:14px;}',
      'html[data-theme="light"] .bda-lp-search{background:#ffffff;border-color:#94a3b8;color:#0f172a;}',
      '.bda-lp-cats{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px;flex-shrink:0;}',
      '.bda-lp-chip{font-size:11.5px;font-weight:700;min-height:36px;padding:6px 11px;border-radius:999px;border:1px solid rgba(148,163,184,0.4);background:transparent;color:inherit;cursor:pointer;white-space:nowrap;}',
      '.bda-lp-chip.active{background:#C5A059;border-color:#C5A059;color:#0d0d0d;}',
      'html[data-theme="light"] .bda-lp-chip.active{background:#0B192C;border-color:#0B192C;color:#ffffff;}',
      '.bda-lp-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;flex-shrink:0;}',
      '.bda-lp-group{display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;}',
      '.bda-lp-lbl{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;opacity:0.78;}',
      '.bda-lp-style,.bda-lp-copy-all{font-size:11.5px;font-weight:700;min-height:36px;padding:5px 11px;border-radius:7px;border:1px solid rgba(148,163,184,0.4);background:transparent;color:inherit;cursor:pointer;}',
      '.bda-lp-style.active{background:#C5A059;border-color:#C5A059;color:#0d0d0d;}',
      'html[data-theme="light"] .bda-lp-style.active{background:#0B192C;border-color:#0B192C;color:#ffffff;}',
      '.bda-lp-copy-all{border-color:#C5A059;color:#FDE68A;}',
      'html[data-theme="light"] .bda-lp-copy-all{color:#78350F;border-color:#92400E;background:#FFFBEB;}',
      '.bda-lp-list{overflow-y:auto;flex:1 1 auto;padding-right:4px;}',
      '.bda-lp-card{border:1px solid rgba(148,163,184,0.28);border-radius:11px;padding:11px 13px;margin-bottom:9px;background:rgba(30,41,59,0.45);}',
      'html[data-theme="light"] .bda-lp-card{background:#ffffff;border-color:#cbd5e1;}',
      '.bda-lp-cite{font-family:Georgia,"Times New Roman",serif;font-size:12.5px;line-height:1.55;padding:7px 10px 7px 26px;text-indent:-16px;border-left:2px solid #C5A059;background:rgba(15,23,42,0.5);border-radius:6px;margin-bottom:7px;}',
      'html[data-theme="light"] .bda-lp-cite{background:#f8fafc;border-left-color:#0B192C;color:#0f172a;}',
      '.bda-lp-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;}',
      '.bda-lp-cat{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(37,99,235,0.28);color:#DBEAFE;}',
      'html[data-theme="light"] .bda-lp-cat{background:#EFF6FF;color:#1E40AF;}',
      '.bda-lp-yr{font-size:10.5px;font-weight:700;opacity:0.8;margin-left:auto;}',
      '.bda-lp-note{font-size:12px;opacity:0.9;margin:0 0 8px;line-height:1.45;}',
      '.bda-lp-actions{display:flex;justify-content:flex-end;}',
      '.bda-lp-btn{font-size:11.5px;font-weight:700;min-height:36px;padding:6px 12px;border-radius:6px;border:1px solid rgba(148,163,184,0.4);background:transparent;color:inherit;cursor:pointer;}',
      '.bda-lp-close:focus-visible,.bda-lp-style:focus-visible,.bda-lp-chip:focus-visible,.bda-lp-copy-all:focus-visible,.bda-lp-btn:focus-visible{outline:2px solid #D4AF37;outline-offset:2px;}',
      '@media print{#bda-logos-wrap,#bda-logos-backdrop,#bda-logos-panel{display:none !important;}}'
    ].join('');
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.id = 'bda-logos-wrap';
    wrap.className = 'no-print';
    wrap.setAttribute('aria-hidden', 'true');

    var pill = document.createElement('button');
    pill.id = 'bda-logos-pill';
    pill.type = 'button';
    pill.tabIndex = -1;
    pill.setAttribute('aria-expanded', 'false');
    pill.innerHTML = '<span aria-hidden="true">&#128218;</span><span>Sources (' + ITEMS.length + ')</span>';

    var backdrop = document.createElement('div');
    backdrop.id = 'bda-logos-backdrop';

    var panel = document.createElement('aside');
    panel.id = 'bda-logos-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', 'Sources and Reference Page');

    panel.innerHTML =
      '<div class="bda-lp-hdr">' +
        '<div>' +
          '<div class="bda-lp-kicker">Reference Page &amp; Study Library</div>' +
          '<strong>Trusted Sources (' + ITEMS.length + ')</strong>' +
          '<p class="bda-lp-sub">' + (isInApp ? 'Turabian 9th Edition bibliographic citations (A\u2013Z).' : 'Alphabetical A\u2013Z by author last name \u2014 switch between APA, MLA, and Turabian.') + '</p>' +
        '</div>' +
        '<button type="button" class="bda-lp-close" aria-label="Close sources">\u2715</button>' +
      '</div>' +
      (HAS_FILTERS
        ? '<div class="bda-lp-search-row"><input type="search" class="bda-lp-search" placeholder="Search sources by author or topic..." aria-label="Search sources" /></div>' +
          '<div class="bda-lp-cats" role="tablist" aria-label="Source categories"></div>'
        : '') +
      '<div class="bda-lp-toolbar">' +
        '<div class="bda-lp-group" role="group" aria-label="Citation style">' +
          '<span class="bda-lp-lbl">Style:</span>' +
          '<span class="bda-lp-styles-slot"></span>' +
        '</div>' +
        '<button type="button" class="bda-lp-copy-all">Copy All</button>' +
      '</div>' +
      '<div class="bda-lp-list"></div>';

    var searchInput = panel.querySelector('.bda-lp-search');
    var catsBox = panel.querySelector('.bda-lp-cats');
    var stylesSlot = panel.querySelector('.bda-lp-styles-slot');
    var copyAllBtn = panel.querySelector('.bda-lp-copy-all');
    var listBox = panel.querySelector('.bda-lp-list');
    var closeBtn = panel.querySelector('.bda-lp-close');
    var lastTrigger = null;

    function renderControls() {
      if (HAS_FILTERS && catsBox) {
        catsBox.innerHTML = CATEGORIES.map(function (cat) {
          var count = cat === 'ALL' ? ITEMS.length : ITEMS.filter(function (x) { return x.category === cat; }).length;
          var label = cat === 'ALL' ? ('All (' + count + ')') : (cat + ' (' + count + ')');
          return '<button type="button" role="tab" aria-selected="' + (activeCat === cat ? 'true' : 'false') + '" class="bda-lp-chip' + (activeCat === cat ? ' active' : '') + '" data-cat="' + esc(cat) + '">' + esc(label) + '</button>';
        }).join('');
      }
      if (isInApp) {
        stylesSlot.innerHTML = '<button type="button" aria-pressed="true" class="bda-lp-style active" data-mode="tur">Turabian</button>';
      } else {
        stylesSlot.innerHTML =
          '<button type="button" aria-pressed="' + (citeMode === 'apa' ? 'true' : 'false') + '" class="bda-lp-style' + (citeMode === 'apa' ? ' active' : '') + '" data-mode="apa">APA</button> ' +
          '<button type="button" aria-pressed="' + (citeMode === 'mla' ? 'true' : 'false') + '" class="bda-lp-style' + (citeMode === 'mla' ? ' active' : '') + '" data-mode="mla">MLA</button> ' +
          '<button type="button" aria-pressed="' + (citeMode === 'tur' ? 'true' : 'false') + '" class="bda-lp-style' + (citeMode === 'tur' ? ' active' : '') + '" data-mode="tur">Turabian</button>';
      }
    }

    function renderList() {
      var shown = getVisibleItems();
      copyAllBtn.textContent = 'Copy All (' + shown.length + ')';
      if (!shown.length) {
        listBox.innerHTML = '<div class="bda-lp-empty">No sources match that search.</div>';
        return;
      }
      listBox.innerHTML = shown.map(function (it) {
        var origIdx = ITEMS.indexOf(it);
        return '<div class="bda-lp-card">' +
          '<div class="bda-lp-meta">' +
            '<span class="bda-lp-cat">' + esc(it.category) + '</span>' +
            '<span class="bda-lp-yr">' + esc(it.year) + '</span>' +
          '</div>' +
          '<div class="bda-lp-cite">' + getHtmlCite(it) + '</div>' +
          '<p class="bda-lp-note"><strong>Why this helps:</strong> ' + esc(it.note) + '</p>' +
          '<div class="bda-lp-actions">' +
            '<button type="button" class="bda-lp-btn bda-lp-copy" data-idx="' + origIdx + '">Copy Citation</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function openSourcesPanel(triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      backdrop.classList.add('open');
      panel.classList.add('open');
      pill.setAttribute('aria-expanded', 'true');
      renderControls();
      renderList();
      if (closeBtn) closeBtn.focus();
    }

    function closeSourcesPanel() {
      backdrop.classList.remove('open');
      panel.classList.remove('open');
      pill.setAttribute('aria-expanded', 'false');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        try { lastTrigger.focus(); } catch (e) {}
      }
    }

    window.bdaOpenSourcesPanel = openSourcesPanel;
    window.bdaCloseSourcesPanel = closeSourcesPanel;

    closeBtn.addEventListener('click', closeSourcesPanel);
    backdrop.addEventListener('click', closeSourcesPanel);

    if (searchInput) {
      searchInput.addEventListener('input', function (ev) {
        searchQuery = ev.target.value || '';
        renderList();
      });
    }
    if (catsBox) {
      catsBox.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.bda-lp-chip');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat') || 'ALL';
        renderControls();
        renderList();
      });
    }
    stylesSlot.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.bda-lp-style');
      if (!btn) return;
      citeMode = btn.getAttribute('data-mode') || 'apa';
      renderControls();
      renderList();
    });
    copyAllBtn.addEventListener('click', function () {
      var all = getVisibleItems().map(getPlainCite).join('\n\n');
      copyText(all, copyAllBtn);
    });
    listBox.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.bda-lp-copy');
      if (!btn) return;
      var it = ITEMS[Number(btn.getAttribute('data-idx'))];
      if (it) copyText(getPlainCite(it), btn);
    });
    pill.addEventListener('click', function () {
      if (panel.classList.contains('open')) closeSourcesPanel();
      else openSourcesPanel(pill);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) {
        closeSourcesPanel();
      }
    });

    wrap.appendChild(pill);
    document.body.appendChild(wrap);
    document.body.appendChild(backdrop);
    document.body.appendChild(panel);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
