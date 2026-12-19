// IMARCH App - Bonus Boutique (EN), account contour section
(function () {
  'use strict';

  var ORDER_EMAIL = 'info@imarch.ltd';
  var NODE_URL = 'ws://127.0.0.1:8889';
  var LAB_URL = '/en/docs/collegium/imarch-p2p-laboratory/';

  var LOTS = [
    {
      key: 'cbb-01',
      no: '01',
      ref: 'RN-8888-2026-12-04-22-46-CBB',
      title: 'Chronicle Capital',
      subtitle: 'Architecture of sovereign value',
      image: '/images/butick/0001-1-1.webp',
      url: '/en/docs/consilium/rn-8888-2026-12-04-22-46-cbb-card/',
      price: 'Individual terms',
      priceNote: 'Institutional memorandum, terms fixed per participation contour',
      teaser: 'Corporate memorandum of IMARCH LTD: ten contours of value generation, contribution accounting via Participation Units and a scenario valuation of the ecosystem.',
      details: [
        'Corporate memorandum for CEOs, institutional partners and family offices.',
        'Describes the ten autonomous contours of value generation inside the IMARCH LTD ecosystem.',
        'Explains how contributions are recorded through Participation Units and how the sovereign core is formed.',
        'Includes a scenario-based analytical valuation of the ecosystem.'
      ],
      deliverables: [
        'Corporate memorandum Chronicle Capital (digital edition)',
        'Map of the ten contours of value generation',
        'Participation Units contribution model',
        'Scenario valuation of the ecosystem'
      ],
      payment: {
        method: 'Invoice (bank transfer) or settlement by agreement',
        terms: 'Invoice is issued after the order is confirmed by e-mail',
        note: 'Institutional lot: the scope and price are fixed in writing before payment.'
      }
    },
    {
      key: 'cbb-02',
      no: '02',
      ref: 'RN-8888-2026-12-18-43-26-CBB',
      title: 'Timestamp Certificate',
      subtitle: 'Verifiable moment of existence',
      image: '/images/butick/0002-1.webp',
      url: '/en/docs/consilium/rn-8888-2026-12-18-43-26-cbb-card/',
      price: '£20',
      priceNote: 'Single certificate £20 - gift edition £20 - professional pack of 5 certificates £90 (save £10)',
      teaser: 'Verifiable registration of the existence of a digital object at a given point in time in the IMARCH LTD / Chronicle OS infrastructure.',
      details: [
        'Fixes the moment of existence of a file, draft, research note or contract.',
        'Registration data set and the verification procedure are published in the lot card.',
        'Usable by authors, researchers, developers, experts, founders and project teams.',
        'Verification of the issued certificate is available after registration.'
      ],
      deliverables: [
        'Timestamp certificate (1 registration)',
        'Registration record with SHA-256 digest of your object',
        'Activation code',
        'Verification procedure description',
        'Professional pack option: 5 certificates for £90'
      ],
      payment: {
        method: 'Card or invoice - settlement in GBP',
        terms: 'Payment after the order is confirmed by e-mail; the activation code follows payment',
        note: 'Single certificate £20; pack of 5 certificates £90 (economy £10).'
      }
    },
    {
      key: 'cbb-03',
      no: '03',
      ref: 'RN-8888-2026-12-18-43-37-CBB',
      title: 'Digital Vault',
      subtitle: 'Managed storage contour',
      image: '/images/butick/0003-1.webp',
      url: '/en/docs/consilium/rn-8888-2026-12-18-43-37-cbb-card/',
      price: '100 MB included',
      priceNote: 'Expansion +100 MB for £5 by subscription - on lapse, read and download mode',
      teaser: 'Managed storage contour for key artefacts, certificates, digital copies and documents inside IMARCH LTD / Chronicle OS.',
      details: [
        'Separate space for important files, documents, certificates and registered objects.',
        'Controlled expansion in transparent steps of 100 MB for £5 by subscription.',
        'If the expansion is not renewed, read and download access to stored files is kept.',
        'The vault does not replace a full backup system - it is a dedicated managed contour.'
      ],
      deliverables: [
        'Base storage contour: 100 MB',
        'Organised structure for documents, certificates and copies',
        'Access regime with read / download fallback',
        'Expansion steps: +100 MB for £5 by subscription'
      ],
      payment: {
        method: 'Subscription (GBP) or invoice',
        terms: 'Base contour is activated after confirmation; expansion is billed per 100 MB step',
        note: '+100 MB is £5 by subscription; on non-renewal the read / download mode stays available.'
      }
    },
    {
      key: 'cbb-04',
      no: '04',
      ref: 'RN-8888-2026-12-18-43-48-CBB',
      title: 'CHRONICLE OS NAVIGATOR',
      subtitle: 'Navigation and knowledge gateway',
      image: '/images/butick/0004-1.webp',
      url: '/en/docs/consilium/en-8888-2026-12-18-43-48-cbb-card/',
      price: 'Deployment $0',
      priceNote: 'Unlimited scaling - rollout from a few hours',
      teaser: 'Infrastructure gateway for navigation and knowledge management for business and institutional contours.',
      details: [
        'Single entry point for answers instead of searching through fragmented documents.',
        'Removes up to 80% of routine questions to staff and support.',
        'Deployment takes from a few hours to a few days without inflating administrative staff.',
        'Unlimited scaling inside the contour.'
      ],
      deliverables: [
        'Navigator gateway deployment (deployment $0)',
        'Knowledge base structure and answer routing',
        'Rollout plan from a few hours',
        'Operational handover notes'
      ],
      payment: {
        method: 'Deployment at $0, settlement by agreement',
        terms: 'Order is confirmed by e-mail; the deployment window is agreed in the reply',
        note: 'No licence fee for deployment; scaling is not metered.'
      }
    },
    {
      key: 'cbb-05',
      no: '05',
      ref: 'RN-8888-2026-12-18-43-59-CBB',
      title: 'PASSPORT-PACK',
      subtitle: 'Presentation and pitch packaging',
      image: '/images/butick/0005-1.webp',
      url: '/en/docs/consilium/rn-8888-2026-12-18-43-59-cbb-card/',
      price: 'Quoted per project',
      priceNote: 'Scope is fixed against the PASSPORT-PACK technical passport',
      teaser: 'Engineering and institutional packaging of a talk, grant pitch, video abstract and audiovisual presentation set.',
      details: [
        'Assembly follows the PASSPORT-PACK technical passport, not ad-hoc slides.',
        'Covers a report, a grant pitch, a video abstract and a presentation package.',
        'Single scenario and structure across all deliverables of the pack.',
        'The audiovisual passport is part of the contour logic.'
      ],
      deliverables: [
        'Presentation set assembled to the PASSPORT-PACK standard',
        'Grant pitch structure',
        'Video abstract script and structure',
        'Audiovisual package outline'
      ],
      payment: {
        method: 'Invoice or settlement by agreement',
        terms: 'Quote is issued after the brief is confirmed by e-mail',
        note: 'Price depends on the volume of the pack; fixed in writing before start.'
      }
    },
    {
      key: 'cbb-06',
      no: '06',
      ref: 'RN-8888-2026-12-18-43-10-CBB',
      title: 'Monograph Typesetting',
      subtitle: 'Premium typesetting, Typst-Flavored Markdown',
      image: '/images/butick/0006-1.webp',
      url: '/en/docs/consilium/rn-8888-2026-12-18-44-10-cbb-card/',
      price: 'from £25',
      priceNote: 'Structuring from £25 - from £30 - typesetting grant £50 - premium from £50',
      teaser: 'Premium typesetting of your monograph for electronic publication and print, following the IMARCH TFM standard.',
      details: [
        'Typesetting standard: Typst-Flavored Markdown (TFM) with zero-error compilation.',
        'Support with structuring the manuscript, layout and format choice.',
        'Electronic publication and print-ready output.',
        'Targeted typesetting grant of £50 is available for selected manuscripts.'
      ],
      deliverables: [
        'Typeset monograph (electronic edition)',
        'Print-ready layout',
        'Manuscript structuring support (from £25)',
        'Format selection and compilation check',
        'Typesetting grant application (up to £50)'
      ],
      payment: {
        method: 'Invoice or settlement by agreement',
        terms: 'Price is confirmed after the manuscript volume is reviewed',
        note: 'Indicative: from £25 / from £30 / grant £50 / premium from £50.'
      }
    }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function byKey(key) {
    for (var i = 0; i < LOTS.length; i++) { if (LOTS[i].key === key) return LOTS[i]; }
    return null;
  }

  function orderText(lot) {
    var nl = String.fromCharCode(10);
    return [
      'Order request - IMARCH Bonus Boutique',
      'Lot: ' + lot.no + ' - ' + lot.title,
      'Lot ID: ' + lot.ref,
      'Deliverable: ' + lot.subtitle,
      'Price basis: ' + lot.price,
      '',
      'Name / company: ',
      'Country: ',
      'Preferred payment: invoice / crypto',
      'Delivery e-mail: ',
      '',
      'Lot card: ' + location.origin + lot.url,
      ''
    ].join(nl);
  }

  function mailtoHref(lot) {
    var subject = 'Order - ' + lot.ref + ' - ' + lot.title;
    return 'mailto:' + ORDER_EMAIL
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(orderText(lot));
  }

  function selectNode(node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      return true;
    } catch (e) { return false; }
  }

  function fallbackCopy(text, node) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', 'readonly');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) return true;
    } catch (e) {}
    return node ? selectNode(node) : false;
  }

  function copyText(text, btn, node) {
    var back = function () {
      setTimeout(function () {
        btn.textContent = 'Copy order text';
        btn.classList.remove('bt-copy-done');
      }, 2600);
    };
    var done = function (ok) {
      if (ok) {
        btn.textContent = 'Copied to clipboard';
      } else {
        btn.textContent = 'Order text selected - press Copy';
      }
      btn.classList.add('bt-copy-done');
      back();
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text, node)); });
      return;
    }
    done(fallbackCopy(text, node));
  }

  // ---------- list view ----------

  function cardHtml(lot) {
    return '<article class="bt-card" data-bt-lot="' + esc(lot.key) + '">'
      + '<a class="bt-card-link" href="#/boutique/' + esc(lot.key) + '">'
      + '<div class="bt-thumb"><img src="' + esc(lot.image) + '" alt="' + esc(lot.title) + ' - IMARCH Bonus Boutique lot ' + esc(lot.no) + '" loading="lazy" width="480" height="480"></div>'
      + '</a>'
      + '<div class="bt-card-body">'
      + '<div class="bt-card-top"><span class="bt-no">LOT ' + esc(lot.no) + '</span>'
      + '<span class="bt-price">' + esc(lot.price) + '</span></div>'
      + '<h4 class="bt-card-title"><a href="#/boutique/' + esc(lot.key) + '">' + esc(lot.title) + '</a></h4>'
      + '<p class="bt-card-teaser">' + esc(lot.teaser) + '</p>'
      + '<div class="bt-card-actions">'
      + '<a class="btn-primary bt-btn" href="#/boutique/' + esc(lot.key) + '">Open lot</a>'
      + '<a class="btn-secondary bt-btn" href="' + esc(lot.url) + '" target="_blank" rel="noopener">Lot card</a>'
      + '</div>'
      + '</div>'
      + '</article>';
  }

  function listHtml() {
    var cards = '';
    for (var i = 0; i < LOTS.length; i++) cards += cardHtml(LOTS[i]);
    return '<div class="bt-wrap">'
      + '<header class="bt-head">'
      + '<h2>Bonus Boutique</h2>'
      + '<p class="bt-lead">Six lots of the IMARCH LTD ecosystem: memorandum, timestamp certificates, digital vault, navigator, passport-pack and monograph typesetting. Order by e-mail - the P2P contour is optional and never required.</p>'
      + '</header>'
      + '<div class="bt-grid">' + cards + '</div>'
      + '<p class="bt-foot">Orders: <a href="mailto:' + esc(ORDER_EMAIL) + '">' + esc(ORDER_EMAIL) + '</a>. Prices and terms are fixed in writing before payment.</p>'
      + '</div>';
  }

  // ---------- detail view: blocks in strict order ----------
  // 1 details & deliverables, 2 payment, 3 e-mail order card, 4 collapsed P2P drawer

  function detailsBlock(lot) {
    var d = '', k;
    for (k = 0; k < lot.details.length; k++) d += '<li>' + esc(lot.details[k]) + '</li>';
    var g = '';
    for (k = 0; k < lot.deliverables.length; k++) g += '<li>' + esc(lot.deliverables[k]) + '</li>';
    return '<section class="bt-block" data-bt-block="details">'
      + '<div class="bt-block-head"><span class="bt-step">1</span><h3>Details &amp; deliverables</h3></div>'
      + '<p class="bt-sub">' + esc(lot.subtitle) + '</p>'
      + '<div class="bt-cols">'
      + '<div><h4 class="bt-mini">What it is</h4><ul class="bt-list">' + d + '</ul></div>'
      + '<div><h4 class="bt-mini">What you receive</h4><ul class="bt-list bt-list-ok">' + g + '</ul></div>'
      + '</div>'
      + '<p class="bt-note">Lot ID: <span class="bt-mono">' + esc(lot.ref) + '</span> - '
      + '<a href="' + esc(lot.url) + '" target="_blank" rel="noopener">open the full lot card</a></p>'
      + '</section>';
  }

  function paymentBlock(lot) {
    return '<section class="bt-block" data-bt-block="payment">'
      + '<div class="bt-block-head"><span class="bt-step">2</span><h3>Payment</h3></div>'
      + '<div class="bt-pay">'
      + '<div class="bt-pay-price"><span class="bt-pay-amount">' + esc(lot.price) + '</span>'
      + '<span class="bt-pay-note">' + esc(lot.priceNote) + '</span></div>'
      + '<dl class="bt-pay-dl">'
      + '<dt>Method</dt><dd>' + esc(lot.payment.method) + '</dd>'
      + '<dt>Terms</dt><dd>' + esc(lot.payment.terms) + '</dd>'
      + '<dt>Note</dt><dd>' + esc(lot.payment.note) + '</dd>'
      + '</dl>'
      + '</div>'
      + '</section>';
  }

  function orderBlock(lot) {
    return '<section class="bt-block bt-order" data-bt-block="order">'
      + '<div class="bt-block-head"><span class="bt-step">3</span><h3>Order by e-mail</h3></div>'
      + '<p class="bt-sub">One tap opens your mail app with the lot ID and a ready order text.</p>'
      + '<a class="bt-order-btn" data-bt-order href="' + esc(mailtoHref(lot)) + '">'
      + '<span class="bt-order-btn-main">Order ' + esc(lot.title) + '</span>'
      + '<span class="bt-order-btn-sub">' + esc(ORDER_EMAIL) + ' - subject with lot ID</span>'
      + '</a>'
      + '<div class="bt-order-actions">'
      + '<button type="button" class="btn-secondary bt-btn" data-bt-copy>Copy order text</button>'
      + '<a class="btn-secondary bt-btn" href="mailto:' + esc(ORDER_EMAIL) + '">Write without a template</a>'
      + '</div>'
      + '<pre class="bt-order-preview" data-bt-order-text>' + esc(orderText(lot)) + '</pre>'
      + '</section>';
  }

  function p2pBlock(lot) {
    var room = 'imarch:boutique:' + lot.key + ':v1';
    return '<details class="bt-block bt-p2p" data-bt-block="p2p">'
      + '<summary><span class="bt-step bt-step-quiet">4</span>'
      + '<span class="bt-p2p-title">P2P Messenger / Lab</span>'
      + '<span class="bt-p2p-flag">optional</span></summary>'
      + '<div class="bt-p2p-body">'
      + '<p class="bt-sub">Optional channel: a local node on this device exchanges lot artefacts with your peer. Ordering by e-mail works without it.</p>'
      + '<dl class="bt-pay-dl">'
      + '<dt>Room</dt><dd><span class="bt-mono">' + esc(room) + '</span></dd>'
      + '<dt>Node</dt><dd><span class="bt-mono">' + esc(NODE_URL) + '</span></dd>'
      + '</dl>'
      + '<div class="bt-order-actions">'
      + '<button type="button" class="btn-secondary bt-btn" data-bt-p2p-check>Check local node</button>'
      + '<a class="btn-secondary bt-btn" href="' + esc(LAB_URL) + '" target="_blank" rel="noopener">Open P2P Lab</a>'
      + '</div>'
      + '<p class="bt-p2p-status" data-bt-p2p-status>Not connected. Nothing is sent until you press the button.</p>'
      + '</div>'
      + '</details>';
  }

  function detailHtml(lot) {
    return '<div class="bt-wrap">'
      + '<p class="bt-back"><a href="#/boutique">&larr; Bonus Boutique</a></p>'
      + '<header class="bt-lot-head">'
      + '<div class="bt-lot-thumb"><img src="' + esc(lot.image) + '" alt="' + esc(lot.title) + ' - IMARCH Bonus Boutique lot ' + esc(lot.no) + '" width="480" height="480"></div>'
      + '<div class="bt-lot-meta">'
      + '<span class="bt-no">LOT ' + esc(lot.no) + '</span>'
      + '<h2>' + esc(lot.title) + '</h2>'
      + '<p class="bt-lead">' + esc(lot.teaser) + '</p>'
      + '</div>'
      + '</header>'
      + detailsBlock(lot)
      + paymentBlock(lot)
      + orderBlock(lot)
      + p2pBlock(lot)
      + '</div>';
  }

  // ---------- P2P check (runs only on demand) ----------

  function checkNode(btn, statusEl, lot) {
    var room = 'imarch:boutique:' + lot.key + ':v1';
    statusEl.className = 'bt-p2p-status';
    statusEl.textContent = 'Checking local node...';
    btn.disabled = true;
    var finished = false;
    var finish = function (text, cls) {
      if (finished) return;
      finished = true;
      btn.disabled = false;
      statusEl.className = 'bt-p2p-status' + (cls ? ' ' + cls : '');
      statusEl.textContent = text;
    };
    var ws;
    try {
      ws = new WebSocket(NODE_URL);
    } catch (e) {
      finish('Local P2P node is not available on this device. Ordering by e-mail works as usual.', 'bt-quiet');
      return;
    }
    var timer = setTimeout(function () {
      try { ws.close(); } catch (e) {}
      finish('Local P2P node did not answer. This is optional - ordering by e-mail works as usual.', 'bt-quiet');
    }, 2500);
    ws.onopen = function () {
      try { ws.send(JSON.stringify({ id: 'bt-status', method: 'get_status', params: {} })); } catch (e) {}
    };
    ws.onmessage = function (ev) {
      clearTimeout(timer);
      var msg = null;
      try { msg = JSON.parse(ev.data); } catch (e) {}
      if (msg && msg.ok) {
        var rooms = msg.result && msg.result.rooms ? msg.result.rooms.length : 0;
        finish('Local node is online. Room ' + room + ' is available (' + rooms + ' open rooms on this node).', 'bt-ok');
      } else {
        finish('Local node answered with a warning. Ordering by e-mail is unaffected.', 'bt-quiet');
      }
      try { ws.close(); } catch (e) {}
    };
    ws.onerror = function () {
      clearTimeout(timer);
      finish('Local P2P node is not running on this device. This is optional - ordering by e-mail works as usual.', 'bt-quiet');
    };
  }

  // ---------- entry ----------

  function currentKey() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (h.indexOf('boutique/') === 0) return h.slice('boutique/'.length).replace(/\/.*$/, '');
    return '';
  }

  function init() {
    var root = document.getElementById('bt-root');
    if (!root) return;
    var lot = byKey(currentKey());
    root.innerHTML = lot ? detailHtml(lot) : listHtml();

    if (lot) {
      var copyBtn = root.querySelector('[data-bt-copy]');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var pre = root.querySelector('[data-bt-order-text]');
          copyText(pre ? pre.textContent : orderText(lot), copyBtn, pre);
        });
      }
      var p2p = root.querySelector('details[data-bt-block="p2p"]');
      if (p2p) {
        var checkBtn = root.querySelector('[data-bt-p2p-check]');
        var statusEl = root.querySelector('[data-bt-p2p-status]');
        if (checkBtn && statusEl) {
          checkBtn.addEventListener('click', function () { checkNode(checkBtn, statusEl, lot); });
        }
        p2p.open = false;
      }
    }
  }

  window.imarchBoutique = { init: init, lots: LOTS, orderText: orderText, mailtoHref: mailtoHref };
})();
