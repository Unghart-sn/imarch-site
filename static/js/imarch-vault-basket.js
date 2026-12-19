/* ==========================================================================
   IMARCH — vault basket ("лукошко")
   Collects lot artifacts (.md / .pdf / .tsr) into a client-side basket
   (localStorage) so the P2P messenger can attach them to a work-passport.

   Idempotent: safe to include several times on one page.
   Public API: window.ImarchBasket
     all() / add(item) / remove(id) / clear() / count() / onChange(cb)
   Event: window CustomEvent("imarch:basket-changed", {detail: {items, count}})
   ========================================================================== */
(function () {
  'use strict';
  if (window.__imarchVaultBasketLoaded) return;
  window.__imarchVaultBasketLoaded = true;

  var STORAGE_KEY = 'imarch.vault.basket.v1';
  var listeners = [];

  function read() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function write(items) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      /* private mode / quota — basket stays in memory only */
    }
  }

  function itemId(item) {
    return String(item.lot_id || '') + '::' + String(item.name || item.artifact || '');
  }

  function emit() {
    var items = read();
    var detail = { items: items, count: items.length };
    listeners.forEach(function (cb) { try { cb(detail); } catch (e) {} });
    try {
      window.dispatchEvent(new CustomEvent('imarch:basket-changed', { detail: detail }));
    } catch (e) {}
  }

  var api = {
    all: function () { return read(); },
    count: function () { return read().length; },
    has: function (item) {
      var id = itemId(item);
      return read().some(function (it) { return itemId(it) === id; });
    },
    add: function (item) {
      var items = read();
      var id = itemId(item);
      if (!items.some(function (it) { return itemId(it) === id; })) {
        items.push({
          lot_id: item.lot_id || '',
          name: item.name || '',
          type: item.type || '',
          role: item.role || '',
          size: Number(item.size) || 0,
          sha256: item.sha256 || '',
          landing: item.landing || '',
          addedAt: new Date().toISOString()
        });
        write(items);
        emit();
      }
      return api.all();
    },
    remove: function (item) {
      var id = itemId(item);
      write(read().filter(function (it) { return itemId(it) !== id; }));
      emit();
      return api.all();
    },
    clear: function () { write([]); emit(); return []; },
    onChange: function (cb) { if (typeof cb === 'function') listeners.push(cb); }
  };

  window.ImarchBasket = api;

  function paint(button) {
    var item = {
      lot_id: button.getAttribute('data-lot-id'),
      name: button.getAttribute('data-artifact')
    };
    var inBasket = api.has(item);
    button.setAttribute('data-in-basket', inBasket ? '1' : '0');
    button.textContent = inBasket ? 'In basket ✓' : 'Add to basket';
  }

  function bind(root) {
    var buttons = (root || document).querySelectorAll('[data-basket-add]');
    Array.prototype.forEach.call(buttons, function (button) {
      if (button.__imarchBasketBound) { paint(button); return; }
      button.__imarchBasketBound = true;
      paint(button);
      button.addEventListener('click', function (event) {
        event.preventDefault();
        var item = {
          lot_id: button.getAttribute('data-lot-id'),
          name: button.getAttribute('data-artifact'),
          type: button.getAttribute('data-type'),
          role: button.getAttribute('data-role'),
          size: button.getAttribute('data-size'),
          sha256: button.getAttribute('data-sha256'),
          landing: button.getAttribute('data-landing')
        };
        if (api.has(item)) api.remove(item); else api.add(item);
        paint(button);
      });
    });
  }

  api.onChange(function () { bind(document); });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { bind(document); });
  } else {
    bind(document);
  }
})();
