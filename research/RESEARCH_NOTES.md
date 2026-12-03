# RESEARCH NOTES — методология, проверки, противоречия, статус утверждений

> Статус на 04.12.2026. Русский. Источники и URL — в `SOURCES.md`. Ограничения — в `DATA_LIMITATIONS.md`.
> Теги: **[факт]** из API/официального источника; **[расчёт]** производная; **[гипотеза]** интерпретация без прямого доказательства; **[рекомендация]** план. Требование `TEAM_BRIEF.md` §5.
> Никаких выдуманных цифр/демок/цитат; **API key не печатается**.

---

## 1. Цель и объект

Дать команде (5 друзей, FACEIT CS2 EU, lvl 2–4, Elo 746–911 на 03.12.2026) проверяемую фактическую базу для построения управляемой команды и роста Elo через качество игры, не через «гринд». Этот файл документирует **как** данные собраны и проверены, **что подтверждено**, **где гипотезы**, **какие противоречия найдены и как разрешены**, **что открыто**, **как обновлять**.

---

## 2. Источники (кратко; полно — `SOURCES.md`)

1. **FACEIT Data API v4** (`https://open.faceit.com/data/v4`, `Authorization: Bearer`, 429→backoff) [факт]. Срез **03.12.2026**.
2. **CLI `C:\faceit`** (faceit-export, Bun/TS) — сбор + **120 метрик** + экспорт MD + `summary.json`; исходный код для определений; **ключ не печатать**.
3. **Сырьё `research/raw/*`**: `summary.json`, 5×`{nick}.md`, `PLAYER_METRICS.md`, `COMPACT_SUMMARY.md`, `current_profiles.csv`, `analyze_players.js`, `parse_exports.js`.
4. **Внутренние `research/*`**: `TEAM_BRIEF.md`, `DERIVED_STATS.md` (+ перекрёстная сверка, не противоречить).
5. **Официальные FACEIT S10** (доступ 04.12.2026): FACEIT News 25.11.2026 «FACEIT Season 10: everything announced so far»; FACEIT Support «Season 10 Soft Elo Reset FAQ»; «Season 10 Map Vote FAQ»; «Season 10 Scrims FAQ»; «Season 10 Automatic Server Matching FAQ»; «Season 10 Servers FAQ».
6. **CS2 active duty** (7): HLTV 22.06.2026 «Cache replaces Overpass in Active Duty pool»; Liquipedia; Valve; `TEAM_BRIEF` §3.
7. **Демки**: FACEIT `.dem.zst` (Backblaze CDN) + `C:\faceit\notes.md` + **demoparser2**; рабочий рецепт; факт провала `EntityNotFound` на одной общей демке (см. `DATA_LIMITATIONS`).

---

## 3. Методология сбора

### 3.1 Конвейер (как собирали) [факт по коду + выводы]

1. **CLI `C:\faceit`** (`faceit-export`): `FACEIT_API_KEY` (env) → `FaceitClient(BASE=https://open.faceit.com/data/v4, Bearer)`.
2. Команда (форма; **ключ не показан**): `FACEIT_API_KEY=<secret> bun run src/cli.ts <nick> --game cs2 --limit 100 --concurrency 4 --out <path>` (`--mock` без сети; `--limit 1..100`, default 20; `index.ts` alias). Значение ключа **не логируется**.
3. На игрока: `GET /players?nickname=` (+`game=cs2`; fallback `/search/players`) → `GET /players/{id}` → `GET /players/{id}/stats/cs2` (lifetime + `segments`) → `GET /players/{id}/history?game=cs2&limit=100&offset=…` (`getAllHistory`, page≤100, `offset>1000` break) → по каждому матчу `GET /matches/{uuid}` + `GET /matches/{uuid}/stats` (concurrency, default 4–5).
4. **120 метрик** (`metrics_count=120`): классы-наследники `Metric`, `MetricRegistry.calcAll` topo-sort + memoize; категории profile(12)/lifetime(18)/history(20)/extras(26)/more(17)/map(9)/team(5)/meta(13)=120; per-match `myStats` + `Rounds`. Сырые per-match поля сохраняются; `—`/`n/a*`/`null` = нет данных.
5. **Экспорт MD** на игрока (`single source of truth`): YAML-frontmatter + TL;DR + TOC + Profile/Lifetime/Aggregates/Per-Map/Team/Streaks + сводка матчей + детали каждого + scoreboard + **Demo** + **All Metrics (120)** + Raw Links; `**Demo:**`, `ELO after`/`ELO Δ=n/a*`, `Rating (proxy)`.
6. **`parse_exports.js`** (`bun research/raw/parse_exports.js`): MD → `summary.json`; `matchIndex` по `uuid`; `shared = players.length>=2`; `derived` last20/last50/all. (В этом research сохранён `summary.json`, но не исходные raw API-ответы.)
7. **`analyze_players.js`** (`summary.json → PLAYER_METRICS.md`): средние, SD (n-1), CV, `Carry rating≥1.2`, `Bad rating<0.8`, clutch=1v1+1v2, last10/prev10, last20/50, per-map; **per-map пересчитывается из per-match**, `winRate` берётся из per-map таблицы, остальное из матчей.
8. **`DERIVED_STATS.md`** генерируется из `summary.json` (скрипт не сохранён в `research/raw`, воспроизводимо из `summary.json`); **z-score** внутри пятёрки; `COMPACT_SUMMARY.md`.
9. **Человеческий анализ** поверх таблиц (см. §4 multi-agent), сверка с `TEAM_BRIEF`.
10. Часовые пояса/интервалы: per-match `date`; `Avg Interval Hours`, `Date Range Days`. Срез per-player разной длины (см. `DATA_LIMITATIONS`).

### 3.2 Командный состав и роли (не пересчитывать; `TEAM_BRIEF` §3, зафиксировано координатором) [факт-решение]

| Игрок | Elo/Lvl | Роль | Зона |
|-------|---------|------|------|
| alecsov_ | 862 / 3 | Entry Fragger | первый контакт, вскрытие, инфо |
| -Death- | 892 / 3 | Main AWPer + IGL + **капитан** (30 дней, пересмотр) | AWP, mid-round, экономика, колл |
| kiron11 | 911 / 4 | Lurker/Closer + co-IGL | поздняя игра, post-plant, utility, trade-окно |
| O7Ritex | 845 / 3 | Anchor (B)/Support T | соло-холд, пистолетные, ретейк, клатчи |
| bejiihiu | 746 / 2 | Support (flash/smoke) + аналитик | флешки под entry, смоки, разбор демок, отчёты |

Обоснование капитана — **не Elo**: 753 матча, лучшая текущая форма, max utility (8.7 flash/match), +0.05 team-delta, 66.7% WR с командой, 18% провальных игр [расчёт+решение]. Заместитель — O7Ritex. Эти роли **не менять самостоятельно**.

---

## 4. Multi-agent процесс: кто/что сделал, перекрёстная проверка, противоречия

### 4.1 Роли (честно)

- **Сборка инструмента** `C:\faceit` ранее велась отдельно: **ToT** (`5d87c720`, 5 веток all-of: источник / CLI DX / 120 метрик / формат MD / надёжность) + **Firecrawl** скрап `docs.faceit.com/data/v4` для подтверждения эндпоинтов (`README` `C:\faceit`). [факт]
- **Пайплайн данных** ранее выполнен агентами/скриптами: выгрузка 5×100 → `parse_exports.js` → `summary.json` → `analyze_players.js` → `PLAYER_METRICS.md`; `DERIVED_STATS.md`, `COMPACT_SUMMARY.md`, `TEAM_BRIEF.md`. Скрипты и артефакты в `research/raw`. [факт]
- **Координатор** зафиксировал решения (состав/роли/карты/Season10) в `TEAM_BRIEF`. [факт]
- **Этот ресёрчер (текущая сессия)**: перечитал `TEAM_BRIEF`, `DERIVED_STATS`, всё `research/raw/*` (заголовки/метаданные + пайплайн), `C:\faceit\README.md`, `C:\faceit\notes.md` (**кодировка проверена: UTF-8 no BOM, нет U+FFFD**), исходники `C:\faceit\src\faceit\client.ts`, `src\metrics\aggregate\extras.ts`, `src\md\render.ts`; проверил уже существующие `research/` файлы; **независимо пересчитал совместные матчи** из `summary.json` (свой Node-скрипт); проверил формулу `rating`; сверил **Season 10** и **map pool** по официальным источникам (FACEIT Support получен и прочитан; FACEIT News 403 + web-search; HLTV получен и прочитан; Liquipedia 403); создаёт три файла `SOURCES.md`, `RESEARCH_NOTES.md`, `DATA_LIMITATIONS.md`. [факт про действия]
- Никаких выдуманных данных; где не проверить — **«нет данных / не подтверждено»**.

### 4.2 Перекрёстная проверка (что и чем сверено)

- **Per-player 100-match цифры**: `TEAM_BRIEF` §2 ↔ `DERIVED_STATS` §1 ↔ `PLAYER_METRICS` ↔ raw `{nick}.md` ↔ `summary.json.aggregates` — совпадают (округление). Lifetime vs 100-match отделены.
- **Shared matches**: `COMPACT_SUMMARY` (`shared=47`, 5/4/3=3/8/20, пары, shared-map) ↔ `DERIVED_STATS` §4–§7 ↔ `parse_exports.js` (`matchIndex`, `players>=2`) ↔ **моя независимая пересчётка** из `summary.json` (`uuid` join). **47**, splits, пары совпадают. См. ниже про разные знаменатели.
- **Shared-map** двумя способами: `DERIVED` §7 (shared n≥3, n=31; без pairs-only-16) vs `COMPACT` (все shared, n=47).
- **Map pool**: HLTV pool list ↔ FACEIT S10 Map Vote FAQ ↔ `TEAM_BRIEF` §3 ↔ мои проверки.
- **Season 10**: исходный бриф ↔ `TEAM_BRIEF` §4 ↔ **официальные FACEIT Support** (дословно перечитаны) ↔ FACEIT News (snippet). Совпадает; «нельзя утверждать сверх».
- **Rating proxy**: `TEAM_BRIEF`/`DERIVED`/`PLAYER_METRICS` («Rating proxy») ↔ **`client.ts` формула** ↔ `extras.ts` (`agg.rating_proxy`) ↔ пометки «не HLTV Rating 2.0». 
- **KAST/CT-T/trade/peak-Elo**: проверено **отсутствие** в полях `summary.json` + `DERIVED` §5 note + код; «нет данных».
- **Определения** (clutch/entry/AWP/utility/flash/carry/bad/SD/CV/форма): `analyze_players.js` + `parse_exports.js` + `PLAYER_METRICS` header; совпадают.
- **Кодировка** `notes.md`: программная проверка UTF-8/no BOM/no U+FFFD + read-tool. 
- **Секреты**: API key не присутствует в research-файлах; не выводить; Steam ID в `summary.json`/CSV — не выводить.

### 4.3 Найденные противоречия и как разрешены [честно]

Противоречий **в моих новых файлах нет**; ниже — расхождения внутри уже существующих источников, не выдумки.

1. **4-stack WR.** `TEAM_BRIEF` §1: «4-stack: 3–5 (37,5%)». `DERIVED_STATS` §4: «4-stack 8, **4W-4L (50.0%)**». `COMPACT_SUMMARY` не указывает WR. **Моя независимая пересчётка из `summary.json`: 4W-4L = 50.0%.** Разрешение: доверять `DERIVED` + пересчётке; `TEAM_BRIEF` §1 помечен как ошибочный; **рекомендация** исправить `TEAM_BRIEF` §1 на 4W-4L (50%); у самого `TEAM_BRIEF` требование «не перечислять» не отменяет внутренней нестыковки. Этот файл число не цитирует как «официальное»; факт нестыковки фиксируется. [расчёт+рекомендация]
2. **5-stack.** Совпадает: n=3, **2W-1L** (`TEAM_BRIEF` «2–1», `DERIVED` «2W-1L 66.7%», `COMPACT` W/L/W, моя пересчётка). **Ничего не доказывает.** [расчёт]
3. **Знаменатели shared-map.** `DERIVED` §7 shared n≥3 (n=31; 3+4+5-stack; без pairs-only-16); `COMPACT` shared-map все shared (n=47); разные числа **не** противоречие. При цитировании указывать базу. [методология]
4. **Together vs solo.** `TEAM_BRIEF` §1 кратко vs `DERIVED` §5 (в пределах 100, «2+ тиммейтов») vs §1 «team-delta»; базы разные. Числа согласованы по значениям; указывать базу. Отдельно: `COMPACT` lifetime WR/KD/ADR vs 100-match. [методология]
5. **Rounding/source nulls.** Мелкие различия округления; `—`/`n/a*`/`null`. Не противоречие. 
6. **COMPACT `clutch` vs PLAYER_METRICS `clutchKills`.** `clutchAttempts=1v1+1v2`, `clutchWins`, `clutchKills` (отдельное поле `Clutch Kills`) — разные величины; `Clutch%` = wins/attempts. Не противоречие, но не путать. [методология]
7. **Active duty vs FACEIT optional 8th.** Overpass/Train убраны из **CS2 active duty** (Valve/HLTV), но FACEIT S10 предлагает **optional 8-ю** по голосованию, кандидатами официально названы **Overpass** и **Train** (+Cobblestone, Vertigo). Семёрка active duty не меняется. `TEAM_BRIEF` формулирует про active duty. Не противоречие при точной формулировке. [факт]
8. **Cobblestone (`cbble`).** Не active duty; S9 FACEIT-8-я; S10 кандидат; у нас n≈1; `TEAM_BRIEF` «тактики только на 7; Cobblestone — приложение». Не противоречие. 
9. **Season 9 Elo в данных + S10 reset.** Срез 03.12.2026 = Elo S9 до конца 8.12.2026; S10 soft reset 9.12.2026; наши 100-матчевые окна — S9-сезон (и частично прошлые); после 9.12.2026 данные устареют. Не противоречие. [факт+ограничение]
10. **Peak Elo.** `TEAM_BRIEF` §1: «FACEIT Data API v4 его не отдаёт… нет данных»; `client.ts` `eloAfter=null`; per-match `elo="n/a*"`. Совпадает. 
11. **Rating.** Везде «Rating proxy»/«HLTV-like упрощённый», **не HLTV Rating 2.0**; не путать. 
12. **Soft reset «неизвестная величина».** Официально механика описана словесно, **числа не публикуются**; `TEAM_BRIEF` то же. 
13. **8-я карта S10 «подтвердить».** `TEAM_BRIEF` просит подтвердить; официально подтверждено **механику** и кандидатов; **победитель не раскрыт** к 04.12.2026. Не утверждать конкретную карту. 
14. **Висячие ссылки в проекте.** `TEAM_MAP_POOL.md` ссылается на `training/PROFESSIONAL_STUDY.md` и `training/TEAM_PRACTICE.md`; **файлы существуют** (`team-management/training/`). [факт+рекомендация]
15. **Map `segments`.** Из `/players/{id}/stats/cs2` API отдаёт `segments`, CLI их получает, но в research-артефакты **segments не сохранены**; per-map пересчитано из per-match. Утверждение «segments взяты» — только на уровне API; в наших таблицах per-map = пересчёт. [честно]

### 4.4 Что подтверждено [факт] vs гипотеза [гипотеза]

**Подтверждено [факт]:** состав/роли; цифры §2 `TEAM_BRIEF`/`DERIVED` (100-матчевые + lifetime); shared=47 и сплиты + пары; карта-приоритеты (решение); active duty 7; `cbble` в данных; Season 10 пакет; soft reset wording; Scrims; auto server matching; 8th-map mechanics+candidates; ESEA 7.01.2027; rating proxy формула; отсутствие peak Elo/CT-T/KAST/trade/комм/availability; `EntityNotFound` на одной общей демке; рецепт парсинга демок; 120 метрик; `—`/`n/a*`; FACEIT endpoints + Bearer + 429; `notes.md` UTF-8 no BOM.

**Гипотезы [гипотеза] (не доказано):** главная проблема «в команде хуже, чем соло» → система ролей это решит; анти-синергия alecsov_↔kiron11; лучшая связка -Death-↔O7Ritex; «team-delta» как причинность; спад last10 = форма vs шум; роли назначают проблемы → роль решает; влияние S10 reset/авто-серверов/новой 8-й карты; «Cache учить с нуля»; «Cobblestone приложение»; KAST/CT-T улучшат выводы. Малые выборки (см. `DATA_LIMITATIONS`). 

**[рекомендация]** — только план (Scrims, разбор демок, пересчёт после S10, правка `TEAM_BRIEF`, создать/убрать `PROFESSIONAL_STUDY.md`, интервью игроков…); в этих файлах не подменяет факты.

---

## 5. Определения производных (чтобы не путать) [по коду]

- **Rating proxy.** Per-match `rating` (`client.ts`): пробует API `Rating`/`Match Rating`/`CPL Rating`; иначе упрощённый **HLTV-like**: `(kpr - dpr + adr/80 + (kd-1)*0.3 + 1) / 2`, `kpr=K/R`, `dpr=deaths/rounds`, `rounds` из `myStats["Rounds"]` иначе **24**; округление 2. **Не официальный FACEIT rating; не HLTV Rating 2.0.** Агрегат `agg.rating_proxy` (отдельная из 120) = среднее API `Rating`, если оно есть. Мы **не можем** из сохранённых артефактов отличить API-`Rating` от fallback-формулы (raw API не сохранён). [честно]
- **K/D** = kills/deaths (API `K/D Ratio` или посчитано); **K/R** = kills/rounds; **ADR**; **HS%**. `deaths=0` → kd по правилам/`null`.
- **Clutch.** `oneVoneCount/Wins`, `oneVtwoCount/Wins`; attempts=1v1+1v2; `Clutch%`=wins/attempts; `clutchKills` — отдельное поле; малые n; last20 + 100-match.
- **Entry.** `entryCount`, `entryWins`, `entryRate`, `entrySuccess`, `1st kills`, entry-win%; **proxy**, не HLTV. alecsov_ z=1.09 по entry-win% и т.д. [расчёт]
- **AWP.** `sniperKills`/match; `sniperRate`; `sniperKillsPerMatch`; **proxy**, не HLTV; вторичный AWP -Death-→O7Ritex 2.91.
- **Utility.** `utilityDamage`, `utilityCount`, `utilityPerRound`, `enemiesFlashed`, `flashCount`, `flashSuccesses`, `flashAssists`, `assists`; **proxy**, не HLTV-определения; util dmg + trade-окно.
- **Carry/Bad.** `rating≥1.2` carry; `rating<0.8` bad; `Rating in wins/losses`; `Rating SD/CV`; `last10 vs prev10`.
- **Form.** last20/last50/last10/prev10; WR last5/10/20; streaks; `form`-строка; `Avg Interval Hours`, `Date Range Days`.
- **Survival proxy** = `1 - deaths/rounds`; **K/R**; не KAST.
- **z-score** внутри пятёрки (`DERIVED` §8).
- **Shared.** match `uuid` join; `sharedMatches` (players.length>=2); splits; пары; pairs overlap; парные WR **не** «чистая синергия».
- **Per-map.** `de_*`→имя; `winRate` per-map; пересчёт из матчей; **малые n**; `4+ матчей` в `DERIVED` §3.
- **Pistol kills**, **MVP**, `damage`, `kd/kr`... [расчёт]
- **Lifetime** vs **window(100)**; **S9-Elo snapshot**; **`—`=нет данных**.

---

## 6. Подтверждённые ключевые выводы данных [расчёт на основе фактов; не переоценивать]

Числа — из `TEAM_BRIEF`/`DERIVED`, не пересчитывать, формулировать осторожно; **корреляция ≠ причинность**; малые n.

- В совместных матчах команда **хуже, чем соло**; но разница **не равномерна** (см. ниже). 5-stack n=3.
- **Совместные 47**: 5-stack 3 (2W-1L), 4-stack 8 (4W-4L), 3-stack 20 (9W-11L), pairs-only 16 (6W-10L); **pairs** overlap.
- **Pairs** (WR in shared): alecsov_+kiron11 31.6% n19 **анти-синергия**; -Death-+O7Ritex 66.7% n9 **лучшая по объёму**; alecsov_+bejiihiu 44.4% n27; bejiihiu+kiron11 43.3% n30; bejiihiu+O7Ritex 61.5% n13; -Death-+kiron11 58.3% n12; bejiihiu+-Death- 57.9% n19; O7Ritex+kiron11 53.8% n13; alecsov_+-Death- 71.4% n7; alecsov_+O7Ritex 40% n5.
- **Within-100 together vs solo:** alecsov_ 1.06/1.24 (WR 40.9/53.8); bejiihiu 0.92/0.99 (50.0/45.7); -Death- 1.16/1.11 (66.7/48.2); O7Ritex 1.10/0.96 (58.3/51.1); kiron11 1.04/1.12 (42.9/47.2). `TEAM_BRIEF` §1 база — **совместные матчи**; числа согласованы.
- **Ключевой игрок:** -Death- единственный положительный team-delta +0.05 + WR↑ + 18% bad + max utility; kiron11 max Elo + util + assists; alecsov_/kiron11 анти-синергия; O7Ritex положительный delta соло-vs-team. 
- **Карты (совместные):** Anubis 62.5% n8; Mirage 50% n14; Dust2 50% n2; Ancient 20% n5; Inferno 0% n1; cbble 100% n1; **Cache совместных нет**; **малые n**. Индивидуально Anubis/Mirage сильнее; Ancient слабее; Nuke деприоритет; Cache новая; Inferno малая выборка.
- **Форма:** спад last10 vs prev10 у всех (rating), особенно alecsov_/O7Ritex (-0.14); O7Ritex 6 поражений подряд + WR last20 50%; kiron11 WR last20 35%; alecsov_ WR last20 35%. **Гипотеза «сейчас слабее» — не доказана** (см. `DATA_LIMITATIONS`). 
- **Play rate:** solo 100%; avg teammate Elo ~1297–1308 (vs own 746–911); avg enemy lvl ~3; intervals 3.85/4.32/20.6/8.46/7.19 ч; date ranges 15.9/17.8/85.1/34.9/29.6 дней. **Matchmaking noise.**

---

## 7. Открытые вопросы (что не знаем / надо проверить) 

1. Какая **8-я карта** победила в S10? (официально не раскрыто к 04.12.2026; vote page 403).
2. **Точная величина soft reset** и механики FACEIT rating/S10-placement party-scaling сверх словесного описания? (не публикуется).
3. Реальный **CT/T-сплит** каждого игрока; **KAST**; **trade kills**; **opening-duel CT/T**; **clutch по сайдам**; **экономика** (force/full/eco) — нет в API; нужны демки. (hypothesis-flagged; см. `DATA_LIMITATIONS`.)
4. **KAST-прокси** реально ли улучшит выводы vs FACEIT-поля? (не проверено; нужен парсер).
5. **Peak Elo** команды; история Elo по сезонам; **Elo after match** — нет; нужен внешний трекер (не использовался, не выдумывать).
6. **Коммуникация/лидерство**, `tempo`, `calling`, **availability/schedule**, **roles overlap**, **mental/emotional** — нет данных; **интервью игроков** (запланировано как отдельный источник, не проведено).
7. **Причинность** «в команде хуже»: состав пати vs подбор vs коммуникация vs карта/сервер vs форма; нужны чистые A/B (Scrims, controlled duos), больше n; текущие данные корреляционны. 
8. **Стабильность ролей** после S10; влияние **Scrims** на stats/Elo (официально no Elo; public scrims show stats; private нет; в нашем 100-матчевом срезе Scrims **не включены** — т.к. S10 ещё не начался на момент среза и в выборке нет scrim-матчей). 
9. **Новые серверы/auto server matching** → пинг/подбор/форма? (официально матчи/Elo как обычно; влияние на stats не измерено). 
10. **`EntityNotFound`** на общей демке — воспроизводимость, точный match, версия demoparser2, патч CS2, какие события/сущности падают; артефакты не сохранены. 
11. **Segments** FACEIT `/stats/cs2` сохранить и проанализировать отдельно; **raw API responses** сохранить для аудита; **rating raw vs fallback** отличить.
12. **`PROFESSIONAL_STUDY.md`/`TEAM_PRACTICE.md`** создать или убрать висячие ссылки; про-архетипы задокументировать отдельно без выдумок.

---

## 8. Чего НЕ проверили (честно)

- **Сырые API-ответы** (только производные MD + `summary.json`; не видно, какие поля были пустыми; raw `myStats`-ключи не аудировались поштучно; `Rating` raw vs fallback не различить).
- **segments** FACEIT stats endpoint не сохранены/не проанализированы в этом срезе.
- **Демки** почти не использовались: **одна** общая матч-демка, **парсинг упал `EntityNotFound`**; нет сохранённых `.dem`/`.dem.zst`, нет полного round-by-round; KAST/CT-T/trade/economy **не вычислялись**; CDN-капча не обходилась в автоматическом режиме.
- **Профессиональные источники** не разобраны; про-примеры — архетипы; `PROFESSIONAL_STUDY.md` отсутствует; HLTV-Rating-2.0-сравнение не проводилось.
- **Season 10 после 9.12.2026** не наблюдалось (срез до старта; reset/placements/8-я карта/новые серверы/Scrims — только официально заявлены, не измерены на наших игроках).
- **Коммуникация/лидерство/доступность**, psychology, `role discipline`, `trade rate`, `clutch context` — не измерены.
- **Peak Elo / Elo-after-match / per-season Elo history** — нет.
- **Live/connection** (ping/jitter/packet loss у игроков) — нет; авто-сервер FACEIT своя метрика, не наша.
- **Публичные трекеры** (HLTV stats, faceit.tracker и т.п.) — не использовались; peak Elo не вытягивался; не выдумывать.
- **FACEIT News 403 / Liquipedia 403 / vote page 403** — прямой fetch заблокирован; опираемся на официальные Support + web-search + внутренний бриф; не утверждаем непроверенное.
- **Полный список 8 новых серверов** поштучно; число «8» + названные EU×4/NA×4.
- **`docs.faceit.com`** vs `open.faceit.com` точные deep-paths не перепроверялись заново; база `https://open.faceit.com/data/v4` + обязательные 6 эндпоинтов + подтверждение проекта.

---

## 9. Как обновлять данные (воспроизводимо)

1. **Ключ** (secret store/env `FACEIT_API_KEY`, **не печатать**, не коммитить `.env`); `FACEIT_API_KEY=<secret>` (или `--api-key`), `--game cs2`, `--limit 100`, `--concurrency 4`; **429→backoff**; сохранять raw MD + raw API; читать UTF-8 **без PowerShell-текста** (проектное `windows-encoding`).
2. **Перезапуск выгрузки** per-player → пересоздать raw `{nick}.md`; **перезапустить `parse_exports.js`** → `summary.json`; **`analyze_players.js`** → `PLAYER_METRICS.md`; пересоздать `DERIVED_STATS.md` (script не в repo; из `summary.json`); `COMPACT_SUMMARY.md`.
3. **Пересчитать shared** (uuid join; ≥2; splits; pairs) — как в §4.2; не доверять только тексту.
4. **Проверить контракт API** по `docs.faceit.com/data/v4`/`open.faceit.com/data/v4` + `C:\faceit\src`; обработка `—`/`n/a*`/`null`.
5. **Season:** после **S10 9.12.2026** переснять Elo/level; учесть **soft reset + 10 placements + party adjustment + 8th map + new servers + auto matching + new client + Scrims**; **Scrims no Elo** но public scrims show stats; не переносить S9-выводы без перепроверки; перечитать официальные FACEIT Support (механики/числа могут уточняться).
6. **Карты:** проверить active duty + FACEIT optional 8th; малые выборки (Cache/Cobblestone); не писать тактику на не-active-duty без пометки.
7. **Демки:** включить `.dem.zst`+ZST+demoparser2; сохранять артефакты; **KAST/CT-T/trade/economy**; логировать ошибки парсинга (`EntityNotFound`…); knife round; side-anchors; OT MR3; `player_death`/`round_end`; patch 14193+ economy.
8. **Проверка качества:** сверить с `TEAM_BRIEF`, не противоречить; пометки тегов; **нет выдумок**; **нет API key**; `SOURCES.md`/`RESEARCH_NOTES.md`/`DATA_LIMITATIONS.md` обновить вместе; устранить висячие ссылки; фиксировать дату доступа.

---

## 10. Где лежат файлы (для навигации)

- Этот файл: `team-management/research/RESEARCH_NOTES.md`
- Источники: `team-management/research/SOURCES.md`
- Ограничения: `team-management/research/DATA_LIMITATIONS.md`
- Единая вводная/решения: `team-management/research/TEAM_BRIEF.md`
- Производные: `team-management/research/DERIVED_STATS.md`, `team-management/research/raw/*`
- Инструмент: `C:\faceit` (`README.md`, `notes.md`, `src/`)




