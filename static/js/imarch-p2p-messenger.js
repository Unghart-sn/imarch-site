/* ==========================================================================
   IMARCH — P2P messenger client for the local bridge node (imarch-p2p-bridge)
   Transport: WebSocket, default ws://127.0.0.1:8889
   RPC:   {id, method, params}  ->  {id, ok, result} | {id, ok:false, error}
   Methods: ping, get_status, get_identity, join_room, leave_room,
            send_message, send_work_passport, get_log
   Events:  {type:'event', event, data} — status, new_message, peer_joined,
            peer_left, sync_complete, lot_artifact_received, room_writable,
            room_unwritable, room_indexer
   Vanilla JS (no dependencies). All UI strings are English.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__imarchP2PClientLoaded) return;
  window.__imarchP2PClientLoaded = true;

  var RECONNECT_MS = 3000;
  var MAX_EVENT_LINES = 40;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }

  function shortHex(value, head, tail) {
    var s = String(value || '');
    head = head || 10;
    tail = tail || 6;
    if (s.length <= head + tail + 1) return s;
    return s.slice(0, head) + '…' + s.slice(-tail);
  }

  function timeLabel(ts) {
    try {
      return new Date(Number(ts) || 0).toISOString().replace('T', ' ').slice(0, 19);
    } catch (e) {
      return '—';
    }
  }

  function bytesToBase64(buffer) {
    var bytes = new Uint8Array(buffer);
    var binary = '';
    var CHUNK = 0x8000;
    for (var i = 0; i < bytes.length; i += CHUNK) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    return window.btoa(binary);
  }

  function readFileBase64(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('cannot read ' + file.name)); };
      reader.onload = function () {
        var result = String(reader.result || '');
        var comma = result.indexOf(',');
        resolve(comma === -1 ? result : result.slice(comma + 1));
      };
      reader.readAsDataURL(file);
    });
  }

  function download(filename, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    } catch (e) { /* ignore */ }
  }

  function init() {
    var root = document.querySelector('[data-imarch-p2p]');
    if (!root) return;

    var nodeUrl = root.getAttribute('data-node') || 'ws://127.0.0.1:8889';
    var initialSeed = root.getAttribute('data-room') || '';

    function sel(name) { return root.querySelector('[data-p2p-' + name + ']'); }

    var ui = {
      dot: sel('dot'),
      statusText: sel('status-text'),
      hint: sel('node-hint'),
      endpoint: sel('endpoint'),
      version: sel('version'),
      fingerprint: sel('fingerprint'),
      peers: sel('peers'),
      vault: sel('vault'),
      seed: sel('seed'),
      roomTitle: sel('room-title'),
      baseKey: sel('basekey'),
      join: sel('join'),
      leave: sel('leave'),
      refresh: sel('refresh'),
      roomMsg: sel('room-msg'),
      rooms: sel('rooms'),
      events: sel('events'),
      curRoom: sel('cur-room'),
      curBase: sel('cur-base'),
      curMembers: sel('cur-members'),
      curPeers: sel('cur-peers'),
      curRecords: sel('cur-records'),
      curWritable: sel('cur-writable'),
      curIndexer: sel('cur-indexer'),
      curWriter: sel('cur-writer'),
      feed: sel('feed'),
      exportInfo: sel('export-info'),
      msgForm: sel('msg-form'),
      msgText: sel('msg-text'),
      msgMsg: sel('msg-msg'),
      send: sel('send'),
      logJson: sel('log-json'),
      logMd: sel('log-md'),
      clear: sel('clear'),
      ppForm: sel('pp-form'),
      ppLot: sel('pp-lot'),
      ppMarker: sel('pp-marker'),
      ppTitle: sel('pp-title'),
      ppFiles: sel('pp-files'),
      ppSend: sel('pp-send'),
      ppMsg: sel('pp-msg'),
      basket: sel('basket'),
      basketList: sel('basket-list')
    };

    if (ui.endpoint) ui.endpoint.textContent = nodeUrl;

    var ws = null;
    var seq = 0;
    var pending = {};
    var reconnectTimer = null;
    var state = { online: false, identity: '', rooms: [], roomKey: '', entries: {}, feedKeys: {} };

    function setDot(kind, text) {
      if (ui.dot) ui.dot.setAttribute('data-state', kind);
      if (ui.statusText) ui.statusText.textContent = text;
    }

    function note(node, text, kind) {
      if (!node) return;
      node.textContent = text || '';
      if (kind) node.setAttribute('data-kind', kind);
      else node.removeAttribute('data-kind');
    }

    function rpc(method, params, timeoutMs) {
      return new Promise(function (resolve, reject) {
        if (!ws || ws.readyState !== 1) {
          return reject(new Error('local node is offline'));
        }
        var id = ++seq;
        var timer = setTimeout(function () {
          delete pending[id];
          reject(new Error('timeout: ' + method));
        }, timeoutMs || 20000);
        pending[id] = {
          resolve: function (value) { clearTimeout(timer); resolve(value); },
          reject: function (err) { clearTimeout(timer); reject(err); }
        };
        ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
      });
    }

    // ── rendering ────────────────────────────────────────────────────────

    function renderStatus(status) {
      if (!status) return;
      var node = status.node || {};
      var identity = status.identity || {};
      if (ui.version) ui.version.textContent = node.version || '—';
      if (ui.fingerprint) ui.fingerprint.textContent = identity.fingerprint || '—';
      if (ui.peers) ui.peers.textContent = String((status.peers || {}).data || 0);
      if (ui.vault) ui.vault.textContent = status.vaultDir || '—';
      state.identity = identity.publicKey || '';
      state.rooms = status.rooms || [];
      renderRooms();
      renderRoomStats();
    }

    function renderRooms() {
      if (!ui.rooms) return;
      ui.rooms.textContent = '';
      if (!state.rooms.length) {
        ui.rooms.appendChild(el('li', 'imarch-p2p__empty', 'No rooms joined yet.'));
        return;
      }
      state.rooms.forEach(function (room) {
        var li = el('li');
        var btn = el('button', 'imarch-p2p__room-btn');
        btn.type = 'button';
        btn.setAttribute('data-active', room.roomKey === state.roomKey ? '1' : '0');
        btn.appendChild(el('span', null, room.title || 'untitled room'));
        btn.appendChild(el('small', null,
          shortHex(room.roomKey, 12, 6) + ' · members ' + room.members +
          ' · records ' + room.records + (room.writable ? ' · writable' : ' · read-only')));
        btn.addEventListener('click', function () {
          selectRoom(room.roomKey);
        });
        li.appendChild(btn);
        ui.rooms.appendChild(li);
      });
    }

    function currentRoom() {
      for (var i = 0; i < state.rooms.length; i++) {
        if (state.rooms[i].roomKey === state.roomKey) return state.rooms[i];
      }
      return null;
    }

    function renderRoomStats() {
      var room = currentRoom();
      if (ui.curRoom) ui.curRoom.textContent = room ? String(room.roomKey) : '—';
      if (ui.curBase) ui.curBase.textContent = room ? shortHex(room.baseKey, 12, 6) : '—';
      if (ui.curMembers) ui.curMembers.textContent = room ? String(room.members) : '—';
      if (ui.curPeers) ui.curPeers.textContent = room ? String(room.peers) : '—';
      if (ui.curRecords) ui.curRecords.textContent = room ? String(room.records) : '—';
      if (ui.curWritable) ui.curWritable.textContent = room ? (room.writable ? 'yes' : 'no') : '—';
      if (ui.curIndexer) ui.curIndexer.textContent = room ? (room.isIndexer ? 'yes' : 'no') : '—';
      if (ui.curWriter) ui.curWriter.textContent = room ? shortHex(room.localWriter, 10, 6) : '—';
    }

    function pushEvent(text) {
      if (!ui.events) return;
      var empty = ui.events.querySelector('.imarch-p2p__empty');
      if (empty) empty.remove();
      var li = el('li', 'imarch-p2p__events-item', timeLabel(Date.now()) + ' · ' + text);
      ui.events.insertBefore(li, ui.events.firstChild);
      while (ui.events.children.length > MAX_EVENT_LINES) {
        ui.events.removeChild(ui.events.lastChild);
      }
    }

    function entryKey(entry, index) {
      if (entry && entry.hash) return 'h:' + entry.hash;
      return 't:' + (entry && entry.timestamp) + ':' + index;
    }

    function buildEntry(entry) {
      var li = el('li', 'imarch-p2p__entry');
      var head = el('div', 'imarch-p2p__entry-head');
      var when = timeLabel(entry.timestamp);

      if (entry.type === 'work-passport') {
        li.classList.add('imarch-p2p__entry--passport');
        var payload = entry.payload || {};
        head.appendChild(el('span', null, 'work-passport'));
        head.appendChild(el('span', null, when));
        li.appendChild(head);

        var body = el('div', 'imarch-p2p__entry-body');
        body.appendChild(el('strong', null, (payload.lot_id || '') + ' · ' + (payload.node_marker || '')));
        if (payload.title) {
          var titleLine = el('div', null, payload.title);
          body.appendChild(titleLine);
        }
        li.appendChild(body);

        var files = el('ul', 'imarch-p2p__entry-files');
        (payload.files || []).forEach(function (file) {
          files.appendChild(el('li', null,
            file.name + ' · ' + file.size + ' B · sha256 ' + shortHex(file.sha256, 16, 0)));
        });
        li.appendChild(files);
        return li;
      }

      var kind = (entry.body && entry.body.kind) || 'text';
      if (state.identity && entry.authorKey === state.identity) {
        li.classList.add('imarch-p2p__entry--own');
      }
      head.appendChild(el('span', null, kind));
      head.appendChild(el('span', null, when + (entry.authorKey ? ' · ' + shortHex(entry.authorKey, 8, 4) : '')));
      li.appendChild(head);
      li.appendChild(el('div', 'imarch-p2p__entry-body', (entry.body && entry.body.text) || ''));
      return li;
    }

    function renderFeed(entries) {
      if (!ui.feed) return;
      ui.feed.textContent = '';
      state.feedKeys = {};
      if (!entries.length) {
        ui.feed.appendChild(el('li', 'imarch-p2p__empty', 'Room is empty — send the first message.'));
        return;
      }
      entries.forEach(function (entry, index) {
        state.feedKeys[entryKey(entry, index)] = true;
      });
      entries.slice().reverse().forEach(function (entry) {
        ui.feed.appendChild(buildEntry(entry));
      });
    }

    function appendLiveEntry(entry) {
      if (!ui.feed) return;
      var key = entryKey(entry, (entry && entry.timestamp) || 0);
      if (state.feedKeys[key]) return;
      state.feedKeys[key] = true;
      var empty = ui.feed.querySelector('.imarch-p2p__empty');
      if (empty) empty.remove();
      ui.feed.insertBefore(buildEntry(entry), ui.feed.firstChild);
    }

    // ── log ──────────────────────────────────────────────────────────────

    function refreshLog() {
      if (!state.roomKey) {
        if (ui.feed) {
          ui.feed.textContent = '';
          ui.feed.appendChild(el('li', 'imarch-p2p__empty', 'Join a room to see its chronicle.'));
        }
        return Promise.resolve();
      }
      return rpc('get_log', { roomKey: state.roomKey, format: 'json' }).then(function (res) {
        var doc = res && res.document ? res.document : '{}';
        var parsed = {};
        try { parsed = JSON.parse(doc); } catch (e) { parsed = {}; }
        var entries = parsed.entries || [];
        renderFeed(entries);
        if (ui.exportInfo) {
          ui.exportInfo.hidden = true;
        }
        return entries;
      }).catch(function (err) {
        note(ui.roomMsg, String(err.message || err), 'error');
      });
    }

    function selectRoom(roomKey) {
      state.roomKey = roomKey || '';
      renderRooms();
      renderRoomStats();
      return refreshLog();
    }

    // ── events ───────────────────────────────────────────────────────────

    function handleEvent(name, data) {
      if (name === 'status') {
        renderStatus(data);
        return;
      }
      if (name === 'new_message') {
        if (!data || data.room !== state.roomKey) return;
        appendLiveEntry({ timestamp: data.timestamp, type: data.type || 'text', body: data.body, payload: data.payload, authorKey: data.authorKey, hash: data.hash });
        softRefresh();
        return;
      }
      if (name === 'lot_artifact_received') {
        pushEvent('artifact received: ' + (data && (data.file || data.name) || '?') + (data && data.verified ? ' (verified)' : ' (unverified)'));
        return;
      }
      if (name === 'peer_joined' || name === 'peer_left') {
        pushEvent(name + ': ' + shortHex(data && data.peer, 10, 6) + (data && data.plane ? ' [' + data.plane + ']' : ''));
        return;
      }
      if (name === 'sync_complete' || name === 'room_writable' || name === 'room_unwritable' || name === 'room_indexer') {
        pushEvent(name);
        softRefresh();
        return;
      }
    }

    var softTimer = null;
    function softRefresh() {
      if (softTimer) clearTimeout(softTimer);
      softTimer = setTimeout(function () {
        softTimer = null;
        syncStatus().catch(function () {});
      }, 350);
    }

    function syncStatus() {
      return rpc('get_status').then(function (status) {
        renderStatus(status);
        if (!state.roomKey && state.rooms.length) {
          state.roomKey = state.rooms[0].roomKey;
          renderRooms();
          renderRoomStats();
          return refreshLog();
        }
        renderRoomStats();
        return null;
      });
    }

    // ── transport ────────────────────────────────────────────────────────

    function connect() {
      setDot('connecting', 'Connecting…');
      try {
        ws = new WebSocket(nodeUrl);
      } catch (e) {
        setDot('offline', 'Offline');
        return;
      }

      ws.onopen = function () {
        state.online = true;
        setDot('online', 'Node online');
        if (ui.hint) ui.hint.hidden = true;
        rpc('get_identity').then(function (id) {
          state.identity = id.publicKey || '';
          if (ui.fingerprint) ui.fingerprint.textContent = id.fingerprint || '—';
        }).catch(function () {});
        syncStatus().then(function () {
          if (initialSeed && !state.rooms.length) {
            if (ui.seed) ui.seed.value = initialSeed;
          }
        }).catch(function () {});
      };

      ws.onmessage = function (event) {
        var msg = null;
        try { msg = JSON.parse(event.data); } catch (e) { return; }
        if (!msg) return;
        if (msg.type === 'event') {
          handleEvent(msg.event, msg.data);
          return;
        }
        if (msg.type === 'error') {
          pushEvent('node error: ' + ((msg.error && msg.error.message) || 'unknown'));
          return;
        }
        if (msg.id !== undefined && msg.id !== null) {
          var waiter = pending[msg.id];
          if (!waiter) return;
          delete pending[msg.id];
          if (msg.ok) waiter.resolve(msg.result);
          else waiter.reject(new Error((msg.error && msg.error.message) || 'rpc failed'));
        }
      };

      ws.onclose = function () {
        state.online = false;
        setDot('offline', 'Node offline');
        if (ui.hint) ui.hint.hidden = false;
        Object.keys(pending).forEach(function (id) {
          pending[id].reject(new Error('connection closed'));
          delete pending[id];
        });
        if (reconnectTimer) clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(connect, RECONNECT_MS);
      };

      ws.onerror = function () {
        setDot('offline', 'Node offline');
        if (ui.hint) ui.hint.hidden = false;
      };
    }

    // ── actions ──────────────────────────────────────────────────────────

    if (ui.join) {
      ui.join.addEventListener('click', function () {
        var seed = (ui.seed && ui.seed.value || '').trim();
        if (!seed) return note(ui.roomMsg, 'topic seed is required', 'error');
        note(ui.roomMsg, 'joining…');
        rpc('join_room', {
          topicSeed: seed,
          title: (ui.roomTitle && ui.roomTitle.value || '').trim() || undefined,
          baseKey: (ui.baseKey && ui.baseKey.value || '').trim() || undefined
        }).then(function (room) {
          note(ui.roomMsg, 'joined ' + shortHex(room.roomKey, 12, 6) + ' · writable: ' + (room.writable ? 'yes' : 'no'), 'ok');
          pushEvent('joined room ' + shortHex(room.roomKey, 12, 6));
          return syncStatus().then(function () { return selectRoom(room.roomKey); });
        }).catch(function (err) {
          note(ui.roomMsg, String(err.message || err), 'error');
        });
      });
    }

    if (ui.leave) {
      ui.leave.addEventListener('click', function () {
        if (!state.roomKey) return note(ui.roomMsg, 'no room selected', 'error');
        rpc('leave_room', { roomKey: state.roomKey }).then(function (res) {
          note(ui.roomMsg, res.left ? 'left the room' : 'room was not joined', 'ok');
          pushEvent('left room ' + shortHex(state.roomKey, 12, 6));
          state.roomKey = '';
          state.feedKeys = {};
          return syncStatus();
        }).catch(function (err) {
          note(ui.roomMsg, String(err.message || err), 'error');
        });
      });
    }

    if (ui.refresh) {
      ui.refresh.addEventListener('click', function () {
        note(ui.roomMsg, 'refreshing…');
        syncStatus().then(function () {
          return refreshLog();
        }).then(function () {
          note(ui.roomMsg, 'status refreshed', 'ok');
        }).catch(function (err) {
          note(ui.roomMsg, String(err.message || err), 'error');
        });
      });
    }

    if (ui.msgForm) {
      ui.msgForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!state.roomKey) return note(ui.msgMsg, 'join a room first', 'error');
        var text = (ui.msgText && ui.msgText.value || '').trim();
        if (!text) return note(ui.msgMsg, 'message is empty', 'error');
        if (ui.send) ui.send.disabled = true;
        note(ui.msgMsg, 'sending…');
        rpc('send_message', { roomKey: state.roomKey, text: text }).then(function () {
          if (ui.msgText) ui.msgText.value = '';
          note(ui.msgMsg, 'queued for replication', 'ok');
          return new Promise(function (resolve) { setTimeout(resolve, 500); });
        }).then(function () {
          return refreshLog();
        }).catch(function (err) {
          note(ui.msgMsg, String(err.message || err), 'error');
        }).then(function () {
          if (ui.send) ui.send.disabled = false;
        });
      });
    }

    function exportLog(format) {
      if (!state.roomKey) return note(ui.roomMsg, 'join a room first', 'error');
      rpc('get_log', { roomKey: state.roomKey, format: format }).then(function (res) {
        var ext = format === 'markdown' ? 'md' : 'json';
        var name = 'imarch-p2p-log-' + shortHex(state.roomKey, 12, 0).replace(/[^a-z0-9]/gi, '') + '.' + ext;
        download(name, res.document || '', format === 'markdown' ? 'text/markdown;charset=utf-8' : 'application/json;charset=utf-8');
        if (ui.exportInfo) {
          ui.exportInfo.hidden = false;
          ui.exportInfo.textContent = 'exported ' + res.count + ' entries · sha256 ' + (res.sha256 || '—') + ' · ' + name;
        }
      }).catch(function (err) {
        note(ui.roomMsg, String(err.message || err), 'error');
      });
    }

    if (ui.logJson) ui.logJson.addEventListener('click', function () { exportLog('json'); });
    if (ui.logMd) ui.logMd.addEventListener('click', function () { exportLog('markdown'); });
    if (ui.clear) {
      ui.clear.addEventListener('click', function () {
        state.feedKeys = {};
        if (ui.feed) {
          ui.feed.textContent = '';
          ui.feed.appendChild(el('li', 'imarch-p2p__empty', 'View cleared — press Refresh to reload the chronicle.'));
        }
        if (ui.exportInfo) ui.exportInfo.hidden = true;
      });
    }

    if (ui.ppForm) {
      ui.ppForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!state.roomKey) return note(ui.ppMsg, 'join a room first', 'error');
        var lotId = (ui.ppLot && ui.ppLot.value || '').trim();
        var marker = (ui.ppMarker && ui.ppMarker.value || '').trim();
        var title = (ui.ppTitle && ui.ppTitle.value || '').trim();
        var files = Array.prototype.slice.call((ui.ppFiles && ui.ppFiles.files) || []);
        if (!lotId) return note(ui.ppMsg, 'lot_id is required', 'error');
        if (!marker) return note(ui.ppMsg, 'node_marker is required', 'error');
        if (!files.length) return note(ui.ppMsg, 'pick at least one file', 'error');

        if (ui.ppSend) ui.ppSend.disabled = true;
        note(ui.ppMsg, 'sealing ' + files.length + ' file(s)…');

        Promise.all(files.map(function (file) {
          return readFileBase64(file).then(function (dataBase64) {
            return { name: file.name, dataBase64: dataBase64 };
          });
        })).then(function (payloadFiles) {
          return rpc('send_work_passport', {
            roomKey: state.roomKey,
            lot_id: lotId,
            node_marker: marker,
            title: title || lotId,
            files: payloadFiles
          }, 40000);
        }).then(function (res) {
          var list = (res.files || []).map(function (f) {
            return f.name + ' ' + f.size + 'B sha256 ' + shortHex(f.sha256, 16, 0);
          }).join(' | ');
          note(ui.ppMsg, 'work-passport queued · ' + list, 'ok');
          pushEvent('work-passport sent for ' + lotId);
          if (ui.ppFiles) ui.ppFiles.value = '';
          return new Promise(function (resolve) { setTimeout(resolve, 500); });
        }).then(function () {
          return refreshLog();
        }).catch(function (err) {
          note(ui.ppMsg, String(err.message || err), 'error');
        }).then(function () {
          if (ui.ppSend) ui.ppSend.disabled = false;
        });
      });
    }

    // ── vault basket integration ─────────────────────────────────────────

    function renderBasket() {
      if (!ui.basket || !ui.basketList) return;
      var basket = window.ImarchBasket;
      var items = basket && typeof basket.all === 'function' ? basket.all() : [];
      ui.basket.hidden = items.length === 0;
      ui.basketList.textContent = '';
      items.forEach(function (item) {
        var li = el('li');
        var btn = el('button', 'imarch-p2p__room-btn');
        btn.type = 'button';
        btn.appendChild(el('span', null, item.name || '(artifact)'));
        btn.appendChild(el('small', null, (item.lot_id || '') + ' · ' + (item.type || 'file') + ' · sha256 ' + shortHex(item.sha256, 12, 0)));
        btn.addEventListener('click', function () {
          if (ui.ppLot) ui.ppLot.value = item.lot_id || '';
          if (ui.ppTitle && !ui.ppTitle.value) ui.ppTitle.value = item.lot_id || '';
          note(ui.ppMsg, 'prefilled lot_id ' + (item.lot_id || '') + ' — now pick "' + (item.name || '') + '" above', 'ok');
        });
        li.appendChild(btn);
        ui.basketList.appendChild(li);
      });
    }

    renderBasket();
    window.addEventListener('imarch:basket-changed', renderBasket);

    // ── boot ─────────────────────────────────────────────────────────────

    if (ui.seed && initialSeed) ui.seed.value = initialSeed;
    connect();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
