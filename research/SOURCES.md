# SOURCES — источники данных (research/)

> Статус на 04.12.2026. Язык: русский. Никаких выдуманных URL, демок, цитат и статистики.
> Секреты: API key / токены **не публикуются** и не хранятся в этом файле. Ключ FACEIT передаётся только через env `FACEIT_API_KEY` или `--api-key`, никогда в репо/логи/чаты.
> Пометки качества: **[факт]** — из API/официального источника; **[расчёт]** — производная от данных; **[гипотеза]** — интерпретация; **[рекомендация]** — план (как в `TEAM_BRIEF.md` §5).

## 0. Краткая карта

Основной источник — **FACEIT Data API v4**, срез **03.12.2026**, 5 игроков (alecsov_, bejiihiu, -Death-, O7Ritex, kiron11), **по 100 последних матчей** на игрока (~2–12 недель истории), `game=cs2`, регион EU. Все производные (`DERIVED_STATS.md`, `PLAYER_METRICS.md`, `COMPACT_SUMMARY.md`, `summary.json`) посчитаны из одного `raw/summary.json`, `generatedAt = 2026-12-03T18:42:41.041Z`. Это **не** HLTV-выборка и **не** профессиональные матчи.

---

## 1. Основная таблица источников

| # | Источник | Тип | Что взято | Дата доступа | Надёжность |
|---|----------|-----|-----------|--------------|------------|
| 1 | **FACEIT Data API v4** (`https://open.faceit.com/data/v4`) | Официальный публичный API | Профиль (`nickname`, `player_id`, `country`, `region`, `game=cs2`, `elo`, `skill_level`, `steam_id_64`, `faceit_url`, `activated_at`, `membership`, `verified`), lifetime (`Total Matches/Wins`, `Win Rate Lifetime`, `Avg K/D Lifetime`, `HS % Lifetime`, `ADR Lifetime`, `Longest Win Streak`, `Current Win Streak`, …), `segments` (per-map), per-match stats 100 матчей/игрок, match `uuid`, `demo` URLs | 03.12.2026 (выгрузка), 04.12.2026 (проверка) | Высокая [факт]. Не HLTV; публичный API; поля с `—`/`n/a*` = «нет данных» |
| 2 | `research/raw/summary.json` | Производный машиночитаемый артефакт | `generatedAt`, `source`, `players[*]`: `frontmatter`, `profile`, `lifetime`, `aggregates`, `teamMisc`, `streaks`, `perMap`, `matches[]`, `derived`; `sharedMatches` (совместные матчи); per-match: `n/date/map/score/result/k/d/a/hs/kd/kr/adr/rating/elo/eloDiff/uuid/entryCount/entryWins/entryRate/entrySuccess/firstKills/sniperKills/sniperRate/clutchKills/oneVone*/oneVtwo*/flashCount/enemiesFlashed/flashSuccesses/utilityCount/utilityDamage/utilityPerRound/mvps/pistolKills/damage/demo` | 03.12.2026 | Высокая [факт] для собранных полей; `elo="n/a*"`, `eloDiff="n/a*"`, `kd/adr/...=null` там, где API не дал; Steam ID в файле есть — **не выводить** |
| 3 | `research/raw/{alecsov_,bejiihiu,-Death-,O7Ritex,kiron11}.md` | Сырой экспорт на игрока (CLI `C:\faceit`) | YAML-frontmatter (`metrics_count=120`, `elo`, `level`, `matches_analyzed=100`, `generated_at`, `source=FACEIT Data API v4`), Profile, Lifetime, Aggregates, Team&Misc, Streaks&Form, Per-Map Breakdown, Match Details (summary) + по каждому матчу scoreboard + `**Demo:**`, ELO after/Δ = `n/a*`, Rating (proxy) | 03.12.2026 | Высокая [факт]; формат MD для LLM; `—`=нет данных |
| 4 | `research/raw/PLAYER_METRICS.md` | Производная таблица | 100-матчевые метрики, last20/last50/all100, SD, форма, streaks, per-map, Team&Misc, `Rating proxy`; явно: «Entry/AWP/utility — proxies из FACEIT match stats, не HLTV-определения» | 03.12.2026 | Высокая [расчёт]; помечено как proxy |
| 5 | `research/raw/COMPACT_SUMMARY.md` | Производная компактная сводка | `shared=47`, 5-stack=3, 4-stack=8, 3-stack=20, пары (10), shared-match map breakdown, last20/last50 | 03.12.2026 | Высокая [расчёт]; **знаменатели отличаются** от `DERIVED_STATS` (см. RESEARCH_NOTES §противоречия) |
| 6 | `research/DERIVED_STATS.md` | Производная сводка | Сводная таблица, стабильность/форма, per-map (4+ матчей), совместные матчи (3+ игроков), together vs solo, пары, z-score ролей; явно: «CT/T-сплит в API отсутствует» | 03.12.2026 | Высокая [расчёт]; генерируется из `summary.json`; есть расхождение с `TEAM_BRIEF` §1 по 4-stack (см. ниже) |
| 7 | `research/TEAM_BRIEF.md` | Внутренний координационный документ | Единая вводная; проверенные цифры; зафиксированные решения (состав/роли/капитан/замены); карты; Season 10; требования к текстам; обязательные файлы | 04.12.2026 | Высокая, но «проверенные данные, не перечислять»; **§1 4-stack противоречит §4 `DERIVED_STATS`** (см. ниже); публично не раскрывать |
| 8 | `research/raw/current_profiles.csv` | Производный снимок | nickname, id, country, elo, level, region, steam, activated, membership | 03.12.2026 | Высокая [факт]; **steam/id не выводить** |
| 9 | `research/raw/analyze_players.js` | Код конвейера | Как считаются метрики `PLAYER_METRICS.md` (средние, SD n-1, CV, Carry `rating≥1.2`, Bad `rating<0.8`, clutch=1v1+1v2, last10/prev10, last20/last50, per-map) | 04.12.2026 | Высокая; первичный источник определений |
| 10 | `research/raw/parse_exports.js` | Код конвейера | MD → `summary.json`; `matchIndex` по `uuid`; `sharedMatches` (players.length>=2); `derived` last20/last50/all | 04.12.2026 | Высокая; первичный источник определений |
| 11 | `C:\faceit` (CLI **faceit-export**, Bun/TS, `src/faceit/client.ts`, `src/metrics/*`) | Инструмент сбора | `BASE=https://open.faceit.com/data/v4`; `Authorization: Bearer <key>`; 429→backoff; `--game cs2`, `--limit 1..100`, `--concurrency`, `--mock`, `FACEIT_API_KEY`; **120 метрик**; `rating` proxy; `eloAfter/eloDiff=null`; per-map; match parsing; ToT `5d87c720` | 04.12.2026 | Высокая; **ключ не печатать** |
| 12 | `C:\faceit\README.md` | Документация CLI | Установка, usage, архитектура 120 метрик, эндпоинты (подтверждены скрапом `docs.faceit.com/data/v4`: `GET /players?nickname=`, `/players/{id}`, `/players/{id}/stats/{game}`, `/players/{id}/history?game=&limit=`, `/matches/{id}`, `/matches/{id}/stats`, `Authorization: Bearer`, 429→backoff), формат MD, `--mock` | 04.12.2026 | Высокая; ключ создаётся на `https://developers.faceit.com` (Create App → API Keys → Server side), **значение не раскрывать** |
| 13 | `C:\faceit\notes.md` | Рабочие заметки (личный воркспейс) | Рецепт парсинга демок; `payload.demoURLs`; `.dem.zst`; ZST; **demoparser2**; `parse_event('player_death')`, `parse_event('round_end', other=['winner','reason'])`; knife round; side-anchors; OT MR3; money props patch 14193+; CDN captcha; разобранный пример матча | 04.12.2026 | Средняя; неофициально; **кодировка проверена** (см. ниже) |
| 14 | Уже существующие `research/*` | Перекрёстная проверка | Сверка, чтобы не противоречить; проверены `TEAM_BRIEF`, `DERIVED_STATS`, `raw/*`, `COMPACT_SUMMARY`, `PLAYER_METRICS`, `summary.json`; найдены расхождения (см. RESEARCH_NOTES) | 04.12.2026 | — |

### Про кодировку `C:\faceit\notes.md`

Предупреждение «возможна кодировка» проверено программно: файл **валидный UTF-8 без BOM**, нет UTF-16 BOM, нет символа `U+FFFD`, кириллица читается корректно. Читать только как UTF-8; **не** использовать PowerShell `Get-Content/Set-Content` без `-Encoding UTF8` (проектное правило `windows-encoding`: PowerShell 5.1 ломает UTF-8 → кракозябры). Читать/писать через read/write/edit или Node `fs` UTF-8.

---

## 2. FACEIT Data API v4 — эндпоинты

База: `https://open.faceit.com/data/v4`. **Auth:** `Authorization: Bearer <API_KEY>` (ключ — только env/secret store; **здесь не печатается**). Ключ создаётся на `https://developers.faceit.com`. **Rate limit:** `429 Too Many Requests` → backoff; реализация CLI читает `Retry-After`, `backoff=min(30, retryAfter || 2^attempt)`, до 6 повторов (`src/faceit/client.ts`); concurrency по умолчанию 4–5; history paging `limit≤100`, `offset`, `from`/`to`, `offset>1000` break. Ошибки non-2xx → исключение. Никаких выдуманных URL.

Обязательный набор (как зафиксировано) + фактически использованные CLI:

| Метод | Endpoint | Назначение | Используется CLI |
|-------|----------|-----------|------------------|
| GET | `https://open.faceit.com/data/v4/players?nickname=<nickname>` | Найти игрока по нику → `player_id`. Реально CLI передаёт также `game=cs2`; fallback `GET /search/players?nickname=&game=&limit=1`, затем `GET /players/{id}` (`getPlayerByNickname`, `client.ts`) | да |
| GET | `/players/{id}` | Профиль игрока | да |
| GET | `/players/{id}/stats/cs2` | lifetime + `segments` (per-map; `type/label/stats`) | да (`getPlayerStats`, `gameId=cs2`); **в research-артефакты segments не сохранены** — per-map пересчитывается из per-match (`parse_exports`, `analyze_players`) |
| GET | `/players/{id}/history?game=cs2` | История матчей; `limit`, `offset`, `from`, `to`; `items[]`, `start/end/from/to`; `limit≤100` | да (`getAllHistory`, `page=min(100,want)`) |
| GET | `/matches/{id}` | Детали матча: teams, results, `demoURLs`, … | да |
| GET | `/matches/{id}/stats` | Per-match stats по игрокам/раундам (`myStats`, `Rounds`; `Winner`; …) | да |

Не используется/не является источником в этом срезе: peak Elo, Elo после матча (`eloAfter/eloDiff=null`, per-match `elo/eloDiff="n/a*"`), CT/T-сплит, KAST, trade kills, коммуникация, доступность игроков. FACEIT **не отдаёт** Elo после матча в Data API v4 (комментарий в `client.ts`; скрап `faceit.com` показывает, но требует JS-рендер и **не используется**).

### Дополнительный, **не Data API v4** канал (из `C:\faceit\notes.md`, неофициальный)

- Метадата матча: `https://api.faceit.com/match/v2/match/1-<uuid>` с браузерным UA (анонимно; «graph-api не работает») — это **другой** API (`api.faceit.com/match/v2`), **не** `open.faceit.com/data/v4`, не в обязательном списке; демка в `payload.demoURLs`.
- **Демки:** URL в match data `demo` / `payload.demoURLs`; формат **`.dem.zst`**; наблюдаемый CDN-хост `demos-europe-central.backblaze.faceit-cdn.net` (region-specific; конкретный хост **не гарантирован**); пример формы `.../cs2/1-<uuid>-1-1.dem.zst` из данных; Backblaze CDN; ZST→`python zstandard stream_reader`; **DNS/Cloudflare captcha** на CDN-хосте — качать через agent-browser (`--headed`, кликнуть challenge) или юзером вручную. Никаких выдуманных ссылок на конкретные демки.

---

## 3. FACEIT Season 10 (официальные источники; дата доступа **04.12.2026**)

| Источник | Тип | Что взято | Дата | Надёжность |
|----------|-----|-----------|------|------------|
| FACEIT News «FACEIT Season 10: everything announced so far» (`https://www.faceit.com/en/news/faceit-season-10-everything-announced-so-far`; regional `/id/`, `/hr/`, `/uk/`…) | Официальный news | Запуск S10 9.12.2026; soft Elo reset; Scrims; 8 новых серверов; авто-подбор сервера; новый клиент; 8-я карта по голосованию | опублик. 25.11.2026; доступ 04.12.2026 | Высокая [факт]; **прямой fetch → 403** (faceit.com блокирует); содержимое сверено через web-search snippets + официальные FACEIT Support; в списке зафиксировано как заявленный источник |
| FACEIT Support «Season 10 Soft Elo Reset FAQ» (`https://support.faceit.com/hc/en-us/articles/31384244731676-Season-10-Soft-Elo-Reset-FAQ`) | Официальная справка | Дословные механики soft reset (см. ниже) | Raphael; 28.10.2026 (updated 15:14); доступ 04.12.2026 | Высокая [факт]; **страница получена и прочитана**; точные числа **не публикуются** |
| FACEIT Support «Season 10 Map Vote FAQ» (`https://support.faceit.com/hc/en-us/articles/31323923874716-Season-10-Map-Vote-FAQ`) | Официальная справка | 8-я карта по community vote; кандидаты; сроки; optional Elo-enabled; из CS2 competitive queue | Raphael; 26.10.2026 (updated 24.11.2026); доступ 04.12.2026 | Высокая [факт]; **кто победил — не раскрыто**; vote page `https://www.faceit.com/en/s10-map-vote` → 403 |
| FACEIT Support «Season 10 Scrims FAQ» (`https://support.faceit.com/hc/en-us/articles/32069981153052-Season-10-Scrims-FAQ`) | Официальная справка | Scrims с 9.12.2026, free, no Elo, 5+subs+coach, капитан, форматы, **public scrims: stats+demo на профиле; private — нет**; League Pass extras; ESEA Jan 2027 | Raphael; 24.11.2026; доступ 04.12.2026 | Высокая [факт]; страница получена |
| FACEIT Support «Season 10 Automatic Server Matching FAQ» (`https://support.faceit.com/hc/en-us/articles/31323790111004-Season-10-Automatic-Server-Matching-FAQ`) | Официальная справка | Авто-подбор сервера с 9.12.2026; connection score (ping+jitter+packet loss now+past); party-aware; 1 бесплатный ban; match balance+queue; priority servers; beta NA/EU Nov 2026; **матчи и Elo считаются как обычно**; ESEA не затронуто | Raphael; 26.10.2026 (updated 03.11.2026); доступ 04.12.2026 | Высокая [факт]; страница получена |
| FACEIT Support «Season 10 Servers FAQ» (Madrid / Warsaw / Bucharest / Istanbul / North America) | Официальная справка | 8 новых серверов; EU: Madrid, Warsaw, Bucharest, Istanbul; NA: Atlanta, Los Angeles, New York, Seattle; live 9.12.2026; priority servers | доступ 04.12.2026 | Высокая [факт]; отдельные страницы приведены в FACEIT Support; полный список/число не перепроверялось поштучно в этом файле |
| `TEAM_BRIEF.md` §4 | Внутренний документ | Та же Season 10 + пометка «нельзя утверждать сверх: механики рейтинга, награды, точную величину сброса FACEIT не публиковал»; ESEA League 7.01.2027; **8-я карта подтвердить** | 04.12.2026 | Высокая; согласовано с официальными источниками |

### Подтверждённое официально — Season 10 (дословный смысл, без добавок)

- **Даты:** Season 9 ends **Tuesday, December 08, 2026, 17:00 CET**; Season 10 starts **Wednesday, December 09, 2026, 13:00 CET**. (FACEIT Support; `TEAM_BRIEF`; исходный бриф: 8.12.2026 17:00 CET / 9.12.2026 13:00 CET.) [факт]
- **Soft Elo Reset:** adjustment at start; based on **current Elo at moment Season 9 ends + recent activity + performance in previous season**; **not peak Elo**; matches until end of S9 shape S10 start; **same approach as Season 9**, lighter than S8; **highest Elo reset more**; **active players smaller adjustment**; players who didn't play S9 → more significant reset; **Elo adjusted whether you play placements or not**; **level can go down/up/same**; exact amount **not published**. [факт]
- **Placements:** first **10 matches** of S10; **Elo moves more per match** than afterwards; level hidden during placements; previous Elo shown in matchmaking tab; no new level until all 10 played; can end higher; at very top reset takes you below finish and placements decide climb back. [факт]
- **Party matches count as placements;** Elo adjusted for **skill gap** (L2 with L10 gains less); queue near own level; per-match scale shown on hover. [факт] (связывается с нашей «анти-синергией» — см. DATA_LIMITATIONS; но наши 100-матчевые данные уже на S9-Elo до 9.12.2026.)
- **FACEIT Scrims:** free; no Elo; live for all players **Dec 09**; centralised practice on FACEIT servers + FA; need a FACEIT team; 5 + subs + coach; captain posts/accepts; up to 6 slots; no map veto (challenger picks host map); up to 10 requests (free); share link; **public scrims show stats + demo on profile; private only with ESEA League Pass**; ESEA extended settings. [факт]
- **Map pool FACEIT S10:** 7 active duty (см. §4) + **optional Elo-enabled 8th** chosen by **community vote**; candidates **Cobblestone, Vertigo, Overpass, Train**; **from CS2 competitive queue** (already installed, no workshop); voting **until December 03**; winner joins matchmaking **December 09**; optional not requirement; no effect on other picks; full Elo + FA; stays duration S10 unless significant update. **Winner not disclosed in read sources.** [факт + «не подтверждено»]
- **8 new servers**; automatic server matching; new client; ESEA League starts **7 January 2027**. [факт]

### Чего официально НЕ подтверждено (не выдумывать)

- Точная величина soft reset (формула/числа); механики рейтинга; награды; «пати-корректировка» сверх сказанного («adjusted for skill gap»).
- **Какая именно 8-я карта победила в S10-голосовании** (к дате 04.12.2026 не раскрыто в прочитанных источниках; vote page 403). Не утверждать. Конкретная 8-я — **«нет данных / подтвердить»**.
- Точный полный список новых серверов (заявлено «8», официально названы EU×4 + NA×4; поштучно не перепроверялось здесь).

---

## 4. CS2 Active Duty map pool

**CS2 Active Duty (7): `Ancient`, `Anubis`, `Cache`, `Dust II`, `Inferno`, `Mirage`, `Nuke`.** (В данных: `de_ancient`, `de_anubis`, `de_cache`, `de_dust2`, `de_inferno`, `de_mirage`, `de_nuke`; `Dust2`=Dust II; `cbble`=Cobblestone.)

| Источник | Тип | Что взято | Дата | Надёжность |
|----------|-----|-----------|------|------------|
| HLTV «Cache replaces Overpass in Active Duty pool» (`https://www.hltv.org/news/44984/cache-replaces-overpass-in-active-duty-pool`) | Спортивный медиа | Cache заменяет Overpass **с July 6** (end of Premier season); pool listed: Dust2, Mirage, Inferno, Nuke, Ancient, Anubis, Cache; Cache returns after 7-year hiatus; removed 2019 (Vertigo); remake 2025; Valve bought Cache; released CS2 April 2026; Overpass only lasted a year; Train removed recently (в комментариях) | Sumljiv; 22-6-2026 20:47; доступ 04.12.2026 | Высокая [факт]; **страница получена**; подтверждено Valve |
| Liquipedia (CS2 map pages / Active Duty) | Вики | Подтверждение состава пула; Overpass/Train out; Cache in | доступ 04.12.2026 | Средняя [факт]; URL не фиксирую (**fetch → 403**); сверено с HLTV + Valve; заявлено в исходном брифе |
| Valve (официальное объявление CS2) | Официальный | Подтверждение изменения пула (Cache↔Overpass; Train out) | июль 2026 | Высокая [факт]; заявлено в исходном брифе + HLTV «подтверждено Valve»; отдельная прямая ссылка не фиксирую |
| `TEAM_BRIEF.md` §3 | Внутренний | «Overpass из active duty удалён (июль 2026), Train тоже; Cache вернулся. FACEIT держит 8-ю карту по голосованию; S9 Cobblestone; S10 голосование; тактики только на 7 active duty; Cobblestone — приложение»; приоритет карт; малая выборка Cache/Cobblestone | 04.12.2026 | Высокая; согласовано |

**Нюансы, не противоречия:** Overpass/Train удалены из **CS2 active duty** (Valve), но FACEIT S10 отдельно предлагает **optional 8-ю карту** по голосованию, и кандидатами официально названы **Overpass** и **Train** (из CS2 competitive queue). Семёрка active duty от этого не меняется. Cobblestone не в active duty; в S9 была FACEIT-8-й; в S10 кандидат. **Cobblestone/Cache — малые выборки.**

---

## 5. Про-игроки: источники демок

- В **этом** датасете **профессиональные матчи и про-демки не используются**; про-примеры в проекте — **архетипы**, **без выдуманных демок**, **без цитат про-игроков**, **без выдуманных турниров** (`TEAM_BRIEF` §5; `team-management/TEAM_MAP_POOL.md`: «Примеры про-команд — архетипы, без выдуманных демок … `training/PROFESSIONAL_STUDY.md`»; `strategies/DUST2.md`). [факт про ограничение]
- Где брать **реальные** про-демки для будущего (категории, **не выдуманные URL**): (a) FACEIT match data `demoURLs`/`demo` `.dem.zst` + рецепт `C:\faceit\notes.md`; (b) демо-загрузки на страницах матчей HLTV для турнирных матчей (конкретные ссылки — только с самой страницы матча, не выдумывать); (c) официальные VOD/архивы лиг/Major; (d) FACEIT Scrims public demos (S10, на профиле) для своих. [рекомендация]
- **Заявлено, но отсутствует:** `training/PROFESSIONAL_STUDY.md` (ссылка из `TEAM_MAP_POOL.md`) и `training/TEAM_PRACTICE.md` (ссылка из `TEAM_MAP_POOL.md`) — **файлы не существуют** (`team-management/training/` пуста; собственные про-материалы команды в `research/` не подтверждены). Не считать их источником. [факт]
- Игровые термины (Entry, ADR, KAST, utility, default, execute, retake, anchor, lurker, CT/T, …) — терминология, не цитаты/статистика про-игроков.

---

## 6. Что НЕ является источником (явно)

- Никаких **выдуманных URL**, **выдуманных демок**, **выдуманных турниров**, **выдуманных цитат** про-игроков, **выдуманной статистики**; «если данных нет — писать „нет данных“» (`TEAM_BRIEF` §5).
- **HLTV Rating 2.0** и официальная per-map segments FACEIT как источник для наших производных — **нет**; у нас «Rating proxy» (см. `RESEARCH_NOTES.md`).
- **API key** — не источник данных для цитирования; не печатать; не коммитить `.env`.
- Public FACEIT profile scraping `faceit.com` (JS-render, ELO Δ) — **не использовалось**; per-match `elo/eloDiff="n/a*"`.
- `training/PROFESSIONAL_STUDY.md`, `training/TEAM_PRACTICE.md` — существуют.

