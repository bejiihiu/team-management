# DATA LIMITATIONS — честные ограничения

> Статус на 04.12.2026. Русский. Источники — `SOURCES.md`; методология — `RESEARCH_NOTES.md`.
> Теги: **[факт]** ограничение подтверждено данными/кодом/источником; **[расчёт]** следствие; **[гипотеза]** не доказано; **[рекомендация]** как подтянуть.
> **Не выдумывать**; если данных нет — «нет данных». **API key не печатается.**

Этот файл — не «что плохо», а **границы допустимых выводов**. Цифры точны в пределах источника, но источник **ограничен**; не превращать корреляцию в причинность; не обещать конкретный Elo; не выдавать proxy за официальные метрики.

---

## 1. Источник и охват [факт]

- Данные — **FACEIT Data API v4** (`https://open.faceit.com/data/v4`, `Authorization: Bearer`), **публичный API**, срез **03.12.2026**. **Не HLTV**, **не pro**, **не полная история**, **не «уровень HLTV»**. 
- Команда: **5 игроков**, FACEIT CS2 **EU**, **lvl 2–4**, **Elo 746–911** (S9-снимок до старта S10), `game=cs2`, **Solo Queue Rate 100%**, `membership` пусто, `verified=no`, `region=EU`.
- Это **matchmaking/amateur-срез**, не профессиональная выборка; средний соперник lvl ~3; **avg teammate Elo ~1297–1308** против own 746–911; соперники/тиммейты варьируются. 
- `game=cs2`; **не CSGO**; карты/механики могут отличаться от старых сезонов/CSGO; `cbble` из S9-FACEIT и `cache` малы.

## 2. Выборка и форма [факт+расчёт]

- **100 последних матчей на игрока**, **не** вся история; окно **~2–12 недель**, **разное per player**. Подтверждённые `Date Range Days`/`Avg Interval Hours` (`PLAYER_METRICS`, `TEAM_BRIEF` §1): **alecsov_ 15.9 д / 3.85 ч; bejiihiu 17.8 д / 4.32 ч; -Death- 85.1 д / 20.6 ч; O7Ritex 34.9 д / 8.46 ч; kiron11 29.6 д / 7.19 ч**. 
- **Разная активность:** alecsov_ (WR lifetime 46 vs window 51, 434), kiron11 (46 vs 46, 327), -Death- (48 vs 51, 753), O7Ritex (47 vs 52, 277), bejiihiu (46 vs 47, 708); `-Death-` играет реже (interval 20.6 ч); bejiihiu чаще; выводы сравнивать внутри 100-окна; **lifetime ≠ window**. 
- **Форма — не скилл.** last10/prev10, last20/50, WR last5/10/20, streaks, `Carry`/`Bad`, `Rating CV/SD`, **спад last10 vs prev10 у всех** (rating), O7Ritex **6 поражений подряд** + WR last20 50%, alecsov_/kiron11 WR last20 35%; **Elo matchmaking шум + регрессия к среднему**; **не доказано**, что команда «сейчас слабее»; **не обещать** прирост/спад Elo. [расчёт+гипотеза]
- **Per-player окна разной длины** в `PlayerMatchDate`; **ровно 100** per player в этом срезе, но даты различаются. 
- **Малые n** на карте (`4+ матчей` только в `DERIVED` §3; реально многие 1–4); по clutch; по shared. **Не строить стратегию на n=1.** 

## 3. Elo [факт]

- **Peak Elo — «нет данных».** FACEIT Data API v4 **не отдаёт**; публичные трекеры блокируют автоматический доступ; **внешний скрап не использовался**; **не выдумывать**. (`TEAM_BRIEF` §1; `client.ts`.)
- **Elo после матча — нет.** `eloAfter/eloDiff=null`; per-match `elo`/`eloDiff="n/a*"`; Data API v4 не отдаёт; (скрап faceit.com показывает, но JS-render, **не использован**). Нет per-match Elo-динамики. 
- **Elo-снимок** только `elo`/`level` в `/players/{id}` на момент запроса; **нет истории по сезонам**; **не обещать конкретный Elo**; только диапазоны + измеримые проверки. (`TEAM_BRIEF` §5.)
- **Elo matchmaking-шум**, не «чистый скилл»: подбор противников/тиммейтов, карта, сервер, сторона, форма, **party-состав**, **region/ping** (S10 auto matching), **economy**, **round-swing**; **soft reset S10**; avg teammate/enemy; **solo 100%**; **shared — не случайная выборка**. 
- **Season 9 Elo** в данных + **S10 reset** (см. §8): срез до 9.12.2026; **S9-выводы не переносить на S10 без перепроверки**.

## 4. Чего НЕТ в данных (явно) [факт «нет данных»]

- **Нет CT/T-сплита.** `DERIVED_STATS` §header: «CT/T-сплит в API отсутствует и здесь не вычисляется»; нет CT vs T kills/deaths/ADR/KAST/clutch/opening по сайдам; **не выводить** «силён на CT/T»; наши `strategies/*` по этому помечают «нет данных»; нужны демки. (`DUST2.md`: «CT/T-сплит в источнике отсутствует [факт: нет данных]».)
- **Нет KAST и KAST-прокси.** FACEIT per-match не даёт KAST; у нас **Survival proxy = 1 - deaths/rounds**, `assists`, `traded` нет; **KAST-прокси не считался**; «Survival proxy» — не KAST. 
- **Нет trade-kills / trade-deaths напрямую.** Нет поля; `assists`, `flash assists`, `clutch`, `first kills`, `survival` — **не замена**; trade-окно — **роль/гипотеза** kiron11, не метрика; нужен парсер демок. 
- **Нет лидерских метрик и коммуникации.** Нет calling/`IGL quality`, `comms`, `friendliness`, `rage`, `mid-round calls`, `role discipline`, `mental`, `teamwork score`, `voice`; капитан **-Death-** — **решение координатора**, **не вывод из статистики**; «анти-синергия» — **корреляция**, не доказанная причина. 
- **Нет информации о времени/доступности игроков.** Нет schedule, `availability`, `timezone`, `session length`, `fatigue`, `who plays when`, `who can show`; только **исторические** `date`, `Avg Interval Hours`, `Date Range Days` (**как часто играл раньше**, не когда сможет играть); **не планировать** состав по доступности из данных; **нужно спрашивать игроков**. [факт + рекомендация]
- **Нет метрик экономики.** force/full/eco buy, `save`, `money`, `buy success`, `pistol→eco` chain; `pistol kills`/`pistol rounds` есть, но **не полная экономика**; `DERIVED` §; `C:\faceit\notes.md`: **money props в свежих демках (patch 14193+) demoparser2 не отдаёт — экономику реконструировать по оружию**; нужен парсер. 
- **Нет внутрираундовой/round-by-round структуры** в summary (только итоги матча + scoreboard + `Rounds`); `damage`, `kd`, `kr`, `adr` агрегаты. 
- **Нет ролей FACEIT/амп** как поля; роли — **наши** архетипы/назначения. 
- **`segments`** FACEIT `/stats/cs2` отдаётся API, но **в этом research-срезе не сохранено**; per-map **пересчитано из per-match**. 
- **Нет профессиональных данных/демок** (см. §7). **Нет «HLTV Rating 2.0»** (см. §5). 
- см. `training/PROFESSIONAL_STUDY.md`, `training/TEAM_PRACTICE.md`. 

## 5. «Rating proxy» ≠ HLTV Rating 2.0 [факт + пометка обязательна]

- **`Rating` в наших таблицах = `Rating proxy`.** Официальный **HLTV Rating 2.0** — **другая** метрика; **не выдавать за официальный**; не сравнивать с HLTV-таблицами. (`TEAM_BRIEF`, `PLAYER_METRICS` header.)
- Формула (`C:\faceit\src\faceit\client.ts`): per-match `rating` = пробует API `Rating`/`Match Rating`/`CPL Rating`; иначе упрощённый **HLTV-like**: `(kpr - dpr + adr/80 + (kd-1)*0.3 + 1) / 2`, `kpr=K/R`, `dpr=deaths/rounds`, `rounds` из `myStats["Rounds"]` иначе **24**; округление 2. **FACEIT Data API v4 официально не отдаёт rating** (комментарий кода «FACEIT не отдает… прокси»); **мы не можем** из сохранённых артефактов отличить API-`Rating` от fallback. 
- Отдельный `agg.rating_proxy` (из 120 метрик) = среднее API `Rating`, если есть; **не** per-match fallback. 
- **`Carry`/`Bad`** опираются на proxy (`rating≥1.2` / `<0.8`); **не** официальные пороги. 
- `Rating in wins/losses`, `Rating SD/CV`, `z-score`, `Survival proxy` — **производные**, не официальные. 

## 6. «Entry / AWP / utility» proxies ≠ HLTV-определения [факт + пометка обязательна]

- `PLAYER_METRICS` header и `TEAM_BRIEF`: **«Entry/AWP/utility — proxies из FACEIT match stats, не HLTV-определения»**; `DERIVED` §8: **proxy**. Не смешивать с HLTV `Entry Kills`, `Opening Duels`, `AWP K/D`, `Utility Damage`, `Trade Kills`. 
- **Entry:** `entryCount`, `entryWins`, `entryRate`, `entrySuccess`, `1st kills`, entry-win%; FACEIT-определение «первый дуэльный контакт», **не** HLTV opening-duel; нет CT/T-opening. 
- **AWP/sniper:** `sniperKills`, `sniperRate`, `sniperKillsPerMatch`; FACEIT `Sniper Kills`; **не** HLTV `AWP Kills`/`AWP K/D`; `AWP share of kills`. 
- **Utility:** `utilityDamage`, `utilityCount`, `utilityPerRound`, `enemiesFlashed`, `flashCount`, `flashSuccesses`, `flashAssists`, `assists`; **не** HLTV `Utility Damage`/`Flash Assists`/`Effective Flash`; economy-нюансы. 
- **Clutch:** FACEIT `1v1/1v2` counts/wins + `clutchKills`; **не** все клатч-ситуации; нет context (eco, side, timing); `clutchKills` ≠ `clutchWins`. 
- **Pistol kills / pistol rounds**, `mvps`, `damage`, `hs`, `kd`, `kr`, `kr`, `survival proxy` — производные/API-поля, не HLTV-стандарты. 

## 7. Профессиональные источники / про-игроки [факт + рекомендация]

- **Про-матчи/про-демки не используются** в этом датасете; про-примеры — **архетипы**, **не гарантия Elo**, **не выдуманные демки**, **не цитаты**, **не турниры**. (`TEAM_BRIEF` §5; `TEAM_MAP_POOL`; `DUST2`.)
- `training/PROFESSIONAL_STUDY.md` заявлен, **отсутствует**; про-архетипы не задокументированы отдельным проверенным файлом. 
- **Игровые термины** (Entry/ADR/KAST/utility/default/execute/retake/anchor/lurker/CT/T…) — терминология, **не** статистика/цитаты про. 
- **Рекомендация:** отдельно собрать про-демки (FACEIT `.dem.zst`, HLTV match-demos с самой страницы, официальные архивы, Scrims public) + задокументировать архетипы **без** выдумок; проверять в Scrims. 

## 8. Ограничения анализа демок [факт]

- В API-срезе **есть** `demo` URLs `.dem.zst` (Backblaze CDN; region host; `payload.demoURLs` для не-Data-API `api.faceit.com/match/v2/match/1-<uuid>`; **`api.faceit.com/match/v2` не Data API v4**; CDN **DNS/Cloudflare captcha**; не выдумывать ссылки). 
- В этой работе **один общий матч-демка** был использован для попытки парсинга; **парсинг упал с `EntityNotFound`**; **нет сохранённого артефакта/лога**, **точный match не указан**, **не воспроизводилось повторно**; **нет CT/T/KAST/trade/economy/round-by-round** из демки; **не утверждать**, что демо-анализ сработал. 
- **demoparser2** (pip): `parse_event('player_death')` (не `'kills'`), `parse_event('round_end', other=['winner','reason'])`; **knife round = round 1 not scored**, regular from **round 2**; **side determination не 100%**: anchors (plant→T, defuse→CT, first-kill weapon glock/ak47/mac10→T; usp/m4a1*/aug/mp9→CT), propagation, inheritance; **OT sides blocks of 3 (MR3)**; **money props patch 14193+ not provided** → reconstruct economy by weapons; **round timing/`round` already set**; **`EntityNotFound`** возможен; **ZST**; **CDN**; не гарантировать полноту; не выдавать proxy за про-демо. (`C:\faceit\notes.md`.)
- **Scrims S10 public** scrims show stats+demo on profile; **private** hides; **Scrims no Elo**; **в нашем срезе scrim-матчи не включены** (S10 ещё не начался + не собирались). 

## 9. Совместные матчи / команда [факт+расчёт]

- **shared=47** не independent; **5-stack n=3**; **4-stack n=8**; **3-stack n=20**; **pairs-only n=16**; **пары** overlap с 3/4/5-stack; **small n**. 
- **5-stack 2W-1L — ничего не доказывает**; 4-stack 50% n8; 3-stack 45% n20; **не переоценивать**. 
- **Совместные ≠ случайная выборка**; состав пати, роль, карта, сервер, время, форма; **together vs solo** в пределах 100 — **не причинность**; `team-delta` **не контролирует состав/карту**. 
- **Парные WR** — **корреляция**, **не «химия»**; **анти-синергия alecsov_↔kiron11** и **-Death-↔O7Ritex** — **гипотезы**, проверить Scrims/A-B; `TEAM_BRIEF` фиксирует **решение**, не доказательство. 
- **Shared-map** малые n; `DERIVED` §7 vs `COMPACT` разные знаменатели; **Cobblestone n=1**, **Cache совместных нет**. 
- **S10 party-корректировка** (official): party counts; Elo adjusted for skill gap; L2+L10 gains less; **наши shared-числа — S9; не моделировать S10-Elo**. 

## 10. Малые выборки на картах [факт+расчёт]

- **Cache** (новая S10; active duty с июля 2026): per-player n=1–3 (`alecsov_` 2, `bejiihiu` 2, `-Death-` 1, `O7Ritex` 3, `kiron11` 1); **совместных на Cache нет**; **«учить с нуля»**; **не делать выводов**; наши map-WR Cache **не надёжны**. 
- **Cobblestone (`cbble`)**: **не active duty**; S9-FACEIT-8-я; S10 кандидат; per-player n≈1; совместный n=1 (W); `TEAM_BRIEF` «приложение, без полноценной тактики»; **малый sample**; S9-матчи не гарантируют S10-пул. 
- **Ancient** слабее у команды; **Inferno** малая выборка/слабая; **Nuke** деприоритет + малый n; **Dust2** n мал на командном уровне (n=2 shared); **per-map `4+`** фильтр `DERIVED` скрывает n=1–3; **совместные map-WR** малы. 

## 11. Season 10: что изменится / неизвестно [факт + «не подтверждено» + ограничение]

- **Наши данные — S9-снимок до 9.12.2026.** После старта S10 **переснять**; см. `RESEARCH_NOTES` §9. 
- **S9 ends 8.12.2026 17:00 CET; S10 starts 9.12.2026 13:00 CET.** [факт]
- **Soft Elo Reset** (official wording; **числа не публикуются**): adjustment at start; based on **current Elo at moment S9 ends + recent activity + performance S9**; **not peak**; **same approach as S9, lighter than S8**; **highest Elo more**; **active smaller**; **inactive more significant**; **Elo adjusted whether you play or not**; **level can go down/up/same**. **«soft reset — неизвестная величина».** 
- **10 placements**; Elo moves more; level hidden; can end higher; top reset below; **party counts; adjusted for skill gap; queue near own level**; **non-players still adjusted**. **Не моделировать точный S10-Elo.** 
- **8-я карта** optional Elo-enabled по community vote; **candidates Cobblestone/Vertigo/Overpass/Train**; from CS2 competitive queue; until Dec 03; winner Dec 09; optional; full Elo + FA; duration S10; **победитель не подтверждён**; не утверждать; active duty 7 не меняется. 
- **8 новых серверов; авто-подбор** (`connection score` ping+jitter+packet loss now+past; party-aware; match balance+queue; 1 free ban; priority; **матчи/Elo как обычно**; manual prefs stop; ESEA not affected); **новый клиент**; **FACEIT Scrims** free no-Elo; **ESEA 7.01.2027**. **Влияние на нашу статистику не измерено.** 
- **Нельзя утверждать сверх:** механики рейтинга, награды, точную величину сброса, парти-корректировку детали, конкретную 8-ю карту. (`TEAM_BRIEF` §4; официальные источники.)

## 12. Карты [факт+ограничение]

- **CS2 active duty (7): Ancient, Anubis, Cache, Dust II, Inferno, Mirage, Nuke.** HLTV 22.06.2026 + Valve + Liquipedia + `TEAM_BRIEF`. **Overpass removed (July 2026); Train removed; Cache added (July 2026).** 
- **FACEIT optional 8th (S10)** separate; **not active duty requirement**; candidates incl. Overpass/Train/Cobblestone/Vertigo; **not confirmed**. **Cobblestone not active duty.** 
- **Тактики писать только на 7 active duty;** Cobblestone/8th — приложение/примечание; **CT/T-сплит нет**; **per-map n малы**; **Ancient/Inferno/Nuke/Cache/Cobblestone/Dust2-shared** слабые/малые. 
- Карта в данных `de_*`; `Dust2`=Dust II; `cbble`=Cobblestone; `cache`=Cache; `map=...`. 

## 13. Чего НЕ доказывают статистики [расчёт+гипотеза]

- **Статистика ≠ скилл/коммуникация.** K/D/ADR/rating/entry/AWP/utility/flash/clutch — **частичные индикаторы**, не полный игрок; **role dependence**; **map/side/economy**; **matchmaking**; **form**; **luck**; **rounds won by teammates**; **KAST отсутствует**. 
- **Корреляция ≠ причинность.** team-delta/пары/together-vs-solo **не контролируют** состав/карту/сервер/форму; **n малы**; **S9→S10**; **не доказать** «система ролей поднимет Elo». 
- **«Rating proxy» не FACEIT-official, не HLTV.** **Entry/AWP/utility proxies** не HLTV. **Clutch%** малый n. **Carry/Bad** произвольные пороги. 
- **Роли/капитан** — **решение** координатора на основе данных + опыта, **не** доказанная «причина побед». **Не обещать Elo.** 
- **«нет данных»** честнее, чем выдумка. 

## 14. Что можно подтянуть (как расширить данные) [рекомендация]

- **Демки + парсер:** `.dem.zst` (ZST), **demoparser2**, рецепт `C:\faceit\notes.md`; сохранять raw + логи; обработка **`EntityNotFound`**, CDN-captcha; knife round; side anchors; OT MR3; **`player_death`/`round_end`**; **round-by-round**; **`Rounds`**; (handle patch 14193+). 
- **KAST** (реальный KAST + **KAST-прокси**); **CT/T-сплит** (kills/deaths/ADR/KAST/clutch/opening/pistol/economy по сайдам); **trade kills/deaths**; **opening duels CT/T**; **clutch context**. 
- **Economy:** force/full/eco/save/buy success; money reconstruction (patch 14193+); pistol→eco; **eco-adjusted** stats. 
- **Trade/coordination metrics** из демок + **leadership/communication** (интервью, voice review) — отдельный слой. 
- **Больше данных:** больше матчей/длиннее окна; **per-season**; **S10 после reset/placements**; **raw API + segments** сохранить; **live connection score**; **Scrims** (no-Elo, public stats); **controlled A/B duos/5-stack**; **schedule/availability** у игроков; **Elo-after-match** внешний трекер (с осторожностью; не выдумывать). 
- **Про-примеры:** отдельный проверенный архетип-файл + **реальные** про-демки (без выдумок); **`PROFESSIONAL_STUDY.md`**. 
- **Интервью игроков:** роли, коммуникация, доступность, экономика, IGL, дисциплина — **чего нет в API**. 
- **Проверка контракта API + 429**, **segments**, **rating raw vs proxy**, **качество `n/a*`**, **фикс висячих ссылок**, **S10-перепроверка**. 

---

## 15. Честный краткий вывод

Данные **надёжны как снимок FACEIT API v4 03.12.2026 по 100 матчам/игрока + официальные источники карт/S10**, но **ограничены**: публичный API; не HLTV; не pro; ~2–12 недель; малые n; малые shared; **нет peak/after-Elo**; **нет CT/T**; **нет KAST**; **нет trade**; **нет коммуникации/лидерства/доступности**; **нет полной экономики**; **`Rating proxy` ≠ HLTV 2.0**; **Entry/AWP/utility proxies**; **`EntityNotFound` демки**; **S10 reset/8-я карта/etc не измерены**; **«нет данных» честнее выдумки**; **не обещать Elo**; **корреляция ≠ причинность**; **не печатать API key**.

