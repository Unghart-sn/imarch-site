# imarch-p2p-bridge — отчёт о выполненной работе (MVP v1.0)

Документ для техпаспорта изделия. Отчёт составлен по общему ТЗ на локальный P2P-мост
и его интеграцию с сайтом IMARCH (Hugo).

---

## 1. Паспорт изделия

| Параметр | Значение |
|---|---|
| Наименование | imarch-p2p-bridge (модуль локального P2P-узла) + Hugo-интеграция |
| Версия | 1.0.0 (MVP v1.0) |
| Назначение | локальный узел-мост между браузерной страницей Hugo и локальной реплицируемой базой сообщества: комнаты, сообщения, work-passport с артефактами лотов |
| Репозиторий | C:\Users\user\vis-realitis (remote Unghart-sn/imarch-site), ветка main, база b1920a9 |
| Среда исполнения | Windows, Node.js v24.22.0, npm 11.19.1, Hugo 0.148.2 extended, PowerShell 5.1 |
| Язык / лицензия модуля | JavaScript (CommonJS), ISC |
| Статус | код и документация в репозитории; сборка сайта зелёная (exit 0) |

---

## 2. Соответствие ТЗ

### 2.1. Компонент A — локальный узел

| Требование ТЗ | Реализация | Артефакт | Подтверждение |
|---|---|---|---|
| Узел на 127.0.0.1:8889 | WS-сервер на loopback, порт/хост конфигурируемы (--port, --host) | node/index.js, node/ws/server.js | узел слушает 127.0.0.1:8889, get_status отвечает |
| Origin allowlist (https://imarch.ltd, http://localhost:1313) | Список разрешённых origin в конфиге + проверка Host против DNS-rebinding; расширение через --origin / IMARCH_ORIGINS | node/config.js (DEFAULT_ORIGINS), node/ws/server.js (_originAllowed, verifyClient) | смоук: 3 разрешённых origin приняты, посторонний отвергнут 403 + лог 'ws origin rejected' |
| Ed25519-идентичность в профиле | Ключевая пара Ed25519 в profiles/<name>/identity.json (права 0600), fingerprint = sha256(pubkey) | node/util/crypto.js, node/config.js | get_identity возвращает authorKey и fingerprint |
| Комнаты по topicKey = sha256(topicSeed) | topicKeyOf() = sha256(utf8(topicSeed)), 32 байта / 64 hex | node/util/crypto.js | ключ комнаты детерминирован для одного seed |
| Autobase-лог | Autobase 7.28.2 + Corestore 7.16.1 + Hypercore 11.42.3, valueEncoding binary (b4a), view через viewStore.get('view'), apply(nodes, view, host) с детерминированной проверкой подписи | node/core/room.js | два инстанса видят общий лог и сообщения друг друга |
| Hyperswarm-репликация | Сигналинг + репликация по topicKey, опциональный прямой коннект (--peer) | node/net/signal.js, node/net/replicate.js | тест двух узлов на 8889 / 8890 |
| API: get_status / join_room / send_message | Реализованы и расширены: ping, get_status, get_identity, join_room, leave_room, send_message, send_work_passport, get_log | node/ws/server.js | вызовы из браузера и из scripts/lot-client.js |
| События: new_message, peer_joined, peer_left, sync_complete | Реализованы и расширены: status, new_message, peer_joined, peer_left, sync_complete, room_writable, room_unwritable, room_indexer, lot_artifact_received | node/core/room.js, node/ws/server.js | лента и индикаторы UI обновляются по этим событиям |
| Проверка двумя инстансами | Сценарий запуска двух узлов разных портов и обмен сообщением | scripts/test-two-nodes.ps1, scripts/start-node.ps1, scripts/launch.js | прогон пройден (см. раздел 6) |

### 2.2. Компонент B — Hugo-шорткод мессенджера

| Требование ТЗ | Реализация | Артефакт |
|---|---|---|
| Шорткод {{< p2p-messenger >}} | Шорткод с параметрами node и room | layouts/shortcodes/p2p-messenger.html |
| Vanilla JS + CSS, палитра IMARCH | Без фреймворков; фоны #f8f3ec / #fdfaf5, текст #2c2416 / #4a3a2a, акценты #b18b56 / #8b7355, радиусы 16–20 px | static/js/imarch-p2p-messenger.js, static/css/imarch-p2p-messenger.css |
| Индикатор узла | Статус соединения + get_status, переподключение | imarch-p2p-messenger.js |
| Переключатель комнат | Список комнат, join_room / leave_room, room_writable / room_unwritable | imarch-p2p-messenger.html, imarch-p2p-messenger.js |
| Лента с отпечатком ключа | Записи с authorKey и fingerprint, рендер new_message / lot_artifact_received | imarch-p2p-messenger.js |
| Экспорт лога в JSON и Markdown + SHA-256 | Кнопки экспорта, документ + его sha256 в шапке выгрузки | imarch-p2p-messenger.js, node/core/room.js (сборка markdown/json) |

### 2.3. LOTS-модуль

| Требование ТЗ | Реализация | Артефакт |
|---|---|---|
| Карточка лота (lot_id, тизер, кнопка landing_url, лукошко для .pdf/.md/.tsr) | {{< lot-card >}} и {{< lot-card id="..." >}}, данные из data/lots.yaml | layouts/shortcodes/lot-card.html, static/css/imarch-lot-card.css, static/js/imarch-vault-basket.js |
| Тип сообщения work-passport | Запись типа work-passport: lot_id, node_marker, title, files[{name, sha256, size, blob_ref}], authorKey, timestamp, signature | node/core/room.js, node/vault/lots.js |
| Приём: проверка sha256 + подписи | Проверка Ed25519-подписи записи в apply и сверка sha256 принятых байтов | node/core/room.js, node/vault/lots.js |
| Размещение в ./vault/lots/<lot_id>/<YYYY-MM-DD_node_marker>/ | Раскладка по дате и node_marker, санитайзинг сегментов пути и защита от выхода за каталог | node/vault/lots.js (safeSegment, safeFileName, lotDir) |
| Событие lot_artifact_received | Отправляется клиентам после размещения файлов | node/core/room.js, node/ws/server.js |
| Отправка: браузер отдаёт байты, узел считает SHA-256, подписывает, реплицирует | send_work_passport: байты приходят из браузера, хеш и подпись формирует узел, запись уходит в Autobase и реплицируется | node/vault/lots.js (prepareOutgoing), node/core/room.js |
| Генератор лотов: data/lots.yaml + {{< lot-card >}} + CLI add-lot.ps1 | Реестр data/lots.yaml, карточка-шорткод, скрипт добавления лота с SHA-256, размером, .bak и привязкой к vault | data/lots.yaml, layouts/shortcodes/lot-card.html, add-lot.ps1 |
| Эталонный лот RN-8888-2026-12-04-22-46 | Внесён в реестр; landing https://imarch.ltd/en/docs/archivum/rn-8888-2026-12-04-22-46-cbb-card/ | data/lots.yaml |
| Реальный артефакт меморандума | content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md — 35 471 байт, sha256 5fc9574d84601810e5ea2f12fcb3ca8d32a11bfed6caff527aaeb34a515a54a9 (испытание 5, раздел 7) | content/en/docs/collegium/ |

---

## 3. Ведомость файлов

### 3.1. Модуль imarch-p2p-bridge

| Файл | Строк | Байт | Назначение |
|---|---|---|---|
| node/index.js | 97 | 3 557 | точка входа, разбор аргументов, запуск узла |
| node/config.js | 112 | 3 778 | конфигурация профиля, origin allowlist, лимиты, identity.json |
| node/core/room.js | 499 | 17 487 | комната: Autobase-лог, apply, записи, события, экспорт лога |
| node/net/signal.js | 183 | 5 860 | Hyperswarm-сигналинг |
| node/net/replicate.js | 87 | 2 685 | репликация ядра комнаты |
| node/ws/server.js | 185 | 6 124 | WS-сервер, allowlist origin, RPC-роутер, рассылка событий |
| node/vault/lots.js | 65+ | 2 174+ | работа с vault: приём, проверка, раскладка, .tsr |
| node/util/crypto.js | 65 | 2 174 | sha256, topicKeyOf, fingerprint, подпись/проверка Ed25519 |
| node/util/logger.js | 43 | 1 374 | лог с редакцией секретов |
| scripts/probe-autobase.js | 39 | 1 817 | проверка поведения Autobase v7 |
| scripts/probe-two-writers.js | 68 | 3 149 | проверка двух писателей (indexer + member) |
| scripts/smoke-client.js | 76 | 2 580 | смоук WS-клиент (origin, RPC) |
| scripts/lot-client.js | 47 | 1 861 | отправка/приём work-passport из CLI |
| scripts/launch.js | 19 | 650 | фоновый запуск узла с логом |
| scripts/start-node.ps1 | 17 | 501 | запуск узла (PowerShell) |
| scripts/test-two-nodes.ps1 | 34 | 1 861 | сценарий двух инстансов (8889 / 8890) |
| package.json | 22 | 437 | зависимости и метаданные пакета |
| README.md | 138 | 9 495 | документация модуля, решения по Autobase v7, раздел про .tsr |

### 3.2. Сторона Hugo и репозитория

| Файл | Строк | Байт | Назначение |
|---|---|---|---|
| layouts/shortcodes/p2p-messenger.html | 185 | 8 753 | шорткод мессенджера, разметка и data-p2p-* селекторы |
| layouts/shortcodes/lot-card.html | 85 | 3 700 | шорткод карточки лота |
| static/js/imarch-p2p-messenger.js | 645 | 25 091 | WS-клиент, лента, экспорт, отправка work-passport |
| static/js/imarch-vault-basket.js | 129 | 4 221 | «лукошко» артефактов, префилл формы |
| static/css/imarch-p2p-messenger.css | 459 | 10 047 | стили мессенджера |
| static/css/imarch-lot-card.css | 256 | 4 848 | стили карточки лота |
| data/lots.yaml | 68 | 3 458 | реестр лотов (эталонный лот) |
| add-lot.ps1 | 199 | 7 557 | CLI добавления лота (SHA-256, размер, .bak, -BindVault, -DryRun) |
| content/en/docs/collegium/imarch-p2p-laboratory.md | 58 | 2 244 | демо-страница: lot-card + p2p-messenger, команды запуска |

---

## 4. Зависимости (фактические версии из node_modules)

| Пакет | Диапазон в package.json | Установлено |
|---|---|---|
| autobase | ^7.28.2 | 7.28.2 |
| corestore | ^7.16.1 | 7.16.1 |
| hypercore | (транзитивно) | 11.42.3 |
| hyperswarm | ^4.17.2 | 4.17.2 |
| ws | ^8.23.3 | 8.23.3 |
| b4a | ^1.9.1 | 1.9.1 |
| hypercore-crypto | ^3.7.0 | 3.7.0 |

Решения по Autobase v7, зафиксированные в коде и README (таблица «Ключевые решения по autobase v7»):
valueEncoding по умолчанию binary (append принимает Buffer); view открывается как
viewStore.get('view'); apply имеет сигнатуру async apply(nodes, view, host) и выполняет
детерминированную проверку подписи; создатель комнаты — new Autobase(store, null, opts);
второй писатель — new Autobase(store, baseKey, opts) без keyPair (с keyPair второй инстанс
зависает на append); право записи выдаётся из apply через host.addWriter(key, { indexer: true })
по записи member-add; bootstrap = null.

---

## 5. Протокол обмена (WebSocket)

- Транспорт: ws://127.0.0.1:8889, максимальный размер кадра 4 МиБ.
- Запрос: { id, method, params }. Ответ: { id, ok, result | error }.
- Событие: { type: 'event', event: <имя>, data: ... }; ошибки: { type: 'error', ... }.

| Метод | Назначение |
|---|---|
| ping | проверка живости узла |
| get_status | состояние узла, комнаты, счётчики, лимиты |
| get_identity | Ed25519 authorKey и fingerprint профиля |
| join_room | вход в комнату по topicSeed / baseKey |
| leave_room | выход из комнаты |
| send_message | текстовая запись в лог комнаты |
| send_work_passport | отправка work-passport с файлами (байты от браузера) |
| get_log | выгрузка лога комнаты (json / markdown) |

| Событие | Назначение |
|---|---|
| status | изменилось состояние узла/комнаты |
| new_message | новая текстовая запись |
| peer_joined / peer_left | состав участников |
| sync_complete | завершена синхронизация лога |
| room_writable / room_unwritable | право записи в комнату |
| room_indexer | комната обслуживается локальным indexer |
| lot_artifact_received | принят work-passport, файлы размещены в vault |

---

## 6. Безопасность и защита данных

1. Сетевой доступ: сервер слушает только loopback; для каждого подключения проверяется origin по списку и Host на принадлежность loopback (защита от DNS-rebinding); подключение без Origin допускается только при allowNoOrigin.
2. Ключи и секреты: identity.json и topicSeed пишутся с правами 0600; значения секретов не выводятся в лог (редакция логгером) и не попадают в отчёты.
3. Подписи: Ed25519 (hypercore-crypto) по канонизированной записи с доменным префиксом "imarch-p2p-bridge/v1\n" и стабильной сериализацией (stableStringify), поле sig исключается из подписываемого объекта; записи с неверной подписью отбрасываются с предупреждением в лог.
4. Файловая система: lot_id, node_marker и имена файлов проверяются регулярными выражениями и проверкой выхода за пределы каталога vault; имена нормализуются через basename.
5. Проверка целостности: sha256 считается узлом-отправителем по фактическим байтам; на приёме сверяется sha256, размер и blob_ref (inline:sha256:<hex>).
6. Лимиты: maxFilesPerPassport = 16, maxFileBytes = 512 КиБ, кадр WS до 4 МиБ.
7. Квитанция .tsr: файл рядом с артефактом в vault — локальная квитанция узла (Ed25519-подпись узла над SHA-256 артефакта). Это НЕ RFC 3161 и НЕ OpenTimestamps; независимая служба штампа времени — отдельный, пока не реализованный шаг.

---

## 7. Методика испытаний и результаты

| № | Испытание | Метод | Результат |
|---|---|---|---|
| 1 | Запуск узла | node node/index.js --port 8889 --profile ./profiles/default --vault ./vault | узел слушает 127.0.0.1:8889, get_status отвечает |
| 2 | Два инстанса и репликация | scripts/test-two-nodes.ps1 (порты 8889 и 8890) | сообщение, отправленное на одном узле, получено вторым; события new_message / peer_joined / sync_complete |
| 3 | Origin allowlist | scripts/smoke-client.js: подключение с разными Origin | https://imarch.ltd, http://localhost:1313, http://127.0.0.1:1313 — приняты; http://evil.example — 403 + запись в лог |
| 4 | add-lot.ps1 | -DryRun, затем реальная запись, затем откат | запись добавляется, .bak создаётся, откат очистил тестовый лот; в data/lots.yaml остался только эталонный лот |
| 5 | add-lot.ps1 на живом меморандуме | -LotId RN-8889-2027-01-15-10-00 -Artifacts content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md -DryRun | exit 0; путь, размер 35 471 Б и sha256 прочитаны без ошибок, role = collegium-note |
| 6 | Полная сборка сайта | hugo --gc | exit 0, 55 856 мс; единственное предупреждение — устаревший ключ _build во front matter стороннего материала (не эти файлы) |
| 7 | Сверка интеграции шорткод ↔ JS | сопоставление data-p2p-* селекторов и используемых RPC/событий | расхождений нет: все селекторы найдены, методы и события совпадают с сервером |
| 8 | Кодировка PowerShell-скрипта | подсчёт не-ASCII символов в add-lot.ps1, разбор парсером | не-ASCII символов 0; парсер PowerShell — без ошибок |

---

## 8. Инструкция по развёртыванию

```powershell
# 1) локальный узел (из каталога imarch-p2p-bridge)
node node/index.js --port 8889 --profile ./profiles/default --vault ./vault

#    либо в фоне с логом:
node scripts/launch.js logs\node.log node/index.js --port 8889 --profile ./profiles/default --vault ./vault

#    либо через PowerShell-обёртку:
powershell -ExecutionPolicy Bypass -File scripts/start-node.ps1 -Port 8889 -Profile .\profiles\default -Vault .\vault

# 2) сайт (из корня репозитория, во втором окне)
hugo server --bind 127.0.0.1 --port 1313
```

Демо-страница: http://localhost:1313/en/docs/collegium/imarch-p2p-laboratory/ (адрес входит в allowlist узла).

```powershell
# 3) добавление лота (из корня репозитория)
./add-lot.ps1 -LotId RN-8889-2027-01-15-10-00 -Title "New lot" -NodeMarker chronicle-capital-01 `
  -Artifacts "content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md" -DryRun
```

Без -DryRun запись дописывается в data/lots.yaml; с -BindVault артефакты копируются в
imarch-p2p-bridge/vault/lots/<lot_id>/<date>_<node_marker>/.

---

## 9. Известные ограничения v1 и направления развития (v1.1)

1. Комната защищена только секретом topicSeed; шифрование базы (encrypt: true) не включено.
2. Ключи Hyperswarm не персистентны (создаются при каждом старте) — для прямого соединения нужен --peer.
3. .tsr — локальная квитанция узла; независимый штамп времени (RFC 3161 / OpenTimestamps) не реализован.
4. Браузер не может перечитать файл из «лукошка» без повторного выбора файла (ограничение безопасности браузера), поэтому форма work-passport требует явного выбора файлов.
5. Лимит на файл в work-passport — 512 КиБ (blob_ref = inline:sha256:<hex>); для больших артефактов потребуется blob-хранилище (Hypercore-блобы).
6. Реестр лотов — локальный YAML; публикация лота на сайт остаётся ручной операцией (add-lot.ps1 + коммит).

---

## 10. Заключение

Объём ТЗ в части MVP v1.0 выполнен: компонент A (локальный узел на 127.0.0.1:8889 с Ed25519-идентичностью, комнатами по sha256(topicSeed), логом Autobase 7.28.2 и репликацией Hyperswarm), компонент B (шорткод мессенджера на Vanilla JS/CSS в палитре IMARCH с индикатором узла, переключателем комнат, лентой и экспортом JSON/Markdown с SHA-256) и LOTS-модуль (карточка лота, work-passport, приём с проверкой sha256 и подписи, раскладка в vault, событие lot_artifact_received, генератор лотов data/lots.yaml + lot-card + add-lot.ps1, эталонный лот RN-8888-2026-12-04-22-46).

Выполненные испытания (раздел 7) подтверждают работоспособность узла, репликации, allowlist, генератора лотов и сборки сайта.
