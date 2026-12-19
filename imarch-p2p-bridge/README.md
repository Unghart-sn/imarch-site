# imarch-p2p-bridge — локальный P2P-узел (MVP v1.0)

Локальный узел на 127.0.0.1:8889: Autobase-лог + Hyperswarm-репликация + WS-мост для браузера.
Весь код написан под **autobase 7.28.2** (проверено на этом стенде: corestore 7.16.1, hypercore 11.42.3, hyperswarm 4.17.2, ws 8.23.3).

## Запуск

```powershell
node scripts/probe-autobase.js                      # проверка API autobase v7
powershell -ExecutionPolicy Bypass -File scripts/start-node.ps1 -Port 8889 -Profile .\profiles\a -Vault .\vault
powershell -ExecutionPolicy Bypass -File scripts/start-node.ps1 -Port 8890 -Profile .\profiles\b -Vault .\vault-b
```

Полный сценарий двух узлов (комната + сообщения + work-passport + vault):

```powershell
powershell -ExecutionPolicy Bypass -File scripts/test-two-nodes.ps1   # создаёт ./tmp — удалить после прогона
```

Вместе с сайтом (Hugo) порядок такой:

```powershell
# 1. узел
cd imarch-p2p-bridge
node node/index.js --port 8889 --profile ./profiles/default --vault ./vault

# или фоном (лог в logs\node.log):
node scripts/launch.js logs\node.log node/index.js --port 8889 --profile ./profiles/default --vault ./vault

# 2. сайт (в другом окне, из корня репозитория)
hugo server --bind 127.0.0.1 --port 1313
```

## Ключевые решения по autobase v7 (проверены эмпирически)

| Вопрос | Как в 7.28.2 |
|---|---|
| valueEncoding | по умолчанию `binary` → в `append()` идут Buffer (`b4a.from(JSON)`) |
| view | `open: (viewStore) => viewStore.get('view')` — обычный Hypercore |
| apply | `async apply(nodes, view, host)`; проверка подписи Ed25519 детерминирована и делается прямо в apply |
| создатель комнаты | `new Autobase(store, null, opts)` → `base.key === base.local.key` |
| второй писатель | `new Autobase(store, baseKey, opts)` — **без** `keyPair`; локальный core создаётся сам |
| права на запись | `await host.addWriter(key, { indexer: true })` из apply (по записи `member-add`) |
| `keyPair` в опциях | НЕ используется: с ним второй инстанс зависает на `append()` (проверено) |
| переоткрытие | `bootstrap = null`: ключ берётся из user-data `referrer` локального кора |

## Структура

```
node/index.js            точка входа (WS + комнаты + сигналинг + репликация)
node/config.js           профиль, identity.json (Ed25519, 0600), config.json (0600), origins
node/core/room.js        Room (Autobase), RoomManager, apply, ingest, export
node/net/signal.js       комнатный topic: hello/welcome, обмен baseKey и writer-ключом
node/net/replicate.js    data-plane: corestore.replicate(conn) на hyperswarm@4
node/ws/server.js        WS-мост: Origin allowlist + host-проверка (анти-DNS-rebinding)
node/vault/lots.js       ./vault/lots/<lot_id>/<YYYY-MM-DD_node_marker>/, .tsr, manifest
node/util/crypto.js      sha256, topicKey=sha256(topicSeed), stableStringify, sign/verify
scripts/                 probe, smoke-client, lot-client, launch, *.ps1
```

## WS API (ws://127.0.0.1:8889)

Методы: `get_status`, `get_identity`, `join_room {topicSeed,title,baseKey?}`, `leave_room`, `send_message`,
`send_work_passport {lot_id,node_marker,title,files[{name,dataBase64}]}`, `get_log {format: json|markdown}`, `ping`.

События: `status` (при подключении), `room_writable`, `room_indexer`, `peer_joined`, `peer_left`,
`new_message`, `sync_complete`, `lot_artifact_received`.

Ответ на запрос: `{ id, ok, result }` либо `{ id, ok:false, error:{ code, message } }`.

## Квитанция `.tsr` — что это на самом деле

Файл `<artifact>.tsr` рядом с артефактом в vault — это **локальная узловая квитанция**:

* Ed25519-подпись узла-отправителя (его ключ из `profiles/<profile>/identity.json`) над SHA-256 артефакта;
* SHA-256 самого артефакта, размер, `lot_id`, `node_marker`, время, `blob_ref`.

Это **НЕ** внешний штамп времени и **НЕ** RFC 3161 (TSA) и **НЕ** OpenTimestamps.
Доказательной силы «независимого времени» квитанция не даёт: она подтверждает только то,
что конкретный узел (с конкретным публичным ключом) получил конкретные байты в конкретный момент
по своим локальным часам. Для независимого штампа времени нужен внешний TSA (RFC 3161) или OTS —
это отдельный, пока не реализованный шаг.

Такая же формулировка продублирована в UI: шорткод `{{< lot-card >}}` и форма work-passport
в `{{< p2p-messenger >}}` прямо пишут, что `.tsr` — локальная квитанция.

## Безопасность

- Origin allowlist: `https://imarch.ltd`, `http://localhost:1313`, `http://127.0.0.1:1313`
  плюс проверка `Host` = 127.0.0.1 / localhost / [::1] (анти-DNS-rebinding).
  Переопределение: `--origin http://localhost:1313` или `IMARCH_ORIGINS=...`;
  сохранённые в `config.json` origins добавляются к дефолтным.
- Каждая запись лога подписана Ed25519 и проверяется в `apply` до попадания во view.
- `topicSeed` и `identity.json` — 0600, в логи не выводятся (redact по ключам secret/seed/token/...).
- Пути vault валидируются (`lot_id`, `node_marker`, имена файлов) + проверка выхода за пределы каталога.
- Байты лота проверяются по SHA-256, который считает узел-отправитель; `blob_ref` = `inline:sha256:<hex>` (до 512 КБ на файл).

## Сторона Hugo (готово)

| Файл | Назначение |
|---|---|
| `layouts/shortcodes/p2p-messenger.html` | `{{< p2p-messenger >}}` / `{{< p2p-messenger node="ws://127.0.0.1:8889" room="imarch:lobby:v1" >}}` — подключение к локальному узлу, комнаты, участники, сообщения, work-passport, экспорт лога |
| `static/js/imarch-p2p-messenger.js` | клиент WS: RPC + события, переподключение, лайв-лента |
| `static/css/imarch-p2p-messenger.css` | стили (палитра #f8f3ec/#fdfaf5/#2c2416/#4a3a2a/#b18b56/#8b7355, радиусы 16–20px) |
| `layouts/shortcodes/lot-card.html` | `{{< lot-card >}}` / `{{< lot-card id="RN-8888-2026-12-04-22-46" >}}` — карточка лота из `data/lots.yaml` |
| `static/css/imarch-lot-card.css` | стили карточки лота |
| `static/js/imarch-vault-basket.js` | «лукошко» артефактов (`.md`/`.pdf`/`.tsr`) в localStorage, префилл формы work-passport |
| `data/lots.yaml` | реестр лотов (эталонный лот `RN-8888-2026-12-04-22-46`) |
| `add-lot.ps1` | добавление лота в `data/lots.yaml` + SHA-256/размер + опциональная привязка в `vault/lots/...` |

Пример страницы: `content/en/docs/collegium/imarch-p2p-laboratory.md`.

## Добавление лота (add-lot.ps1)

Эталонный лот `RN-8888-2026-12-04-22-46` уже в `data/lots.yaml`; его меморандум лежит здесь:

```
content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md
```

`-LotId` должен быть новым (отсутствующим в `data/lots.yaml`) - иначе скрипт откажется
дописывать запись. Проверка без записи (`-DryRun`) на живом файле меморандума:

```powershell
./add-lot.ps1 -LotId RN-8889-2027-01-15-10-00 -Title "New lot" -NodeMarker chronicle-capital-01 `
  -Artifacts "content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md" -DryRun
```

Убрать `-DryRun` - запись допишется в `data/lots.yaml`; добавить `-BindVault` - артефакты
скопируются в `imarch-p2p-bridge/vault/lots/<lot_id>/<date>_<node_marker>/`.

## Известные ограничения v1

- Комната защищена секретом `topicSeed`; шифрование базы (`encrypt: true`) не включено.
- Ключи Hyperswarm не персистентны (новые при каждом старте) — для прямого коннекта нужен `--peer`/`--data-peer`.
- `.tsr` — локальная квитанция узла, не RFC 3161 (см. раздел выше).
- Браузер не может прочитать файл из «лукошка» без явного выбора файла (ограничение безопасности браузера).
