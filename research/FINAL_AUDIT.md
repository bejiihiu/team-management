# FINAL AUDIT — финальный аудит документации `team-management/`

> Аудитор: независимый аудит. Дата аудита: **04.12.2026** (по окружению; внутри доков статус-даты 03.12.2026 / 04.12.2026).
> Объект: **вся документация** `C:\some ego\team-management\` **кроме `research/raw/`** (первоисточники в `research/raw/` использованы только как сверка).
> Язык отчёта: русский. Ники/термины/названия карт/метрик — в оригинале.
> Итог по каждой находке: **файл**, **серьёзность** (`blocker` / `major` / `minor`), **что не так**, **что исправить**.

---

## 0. Метод и охват

### Что прочитано (полностью)
- Корень: `README.md`, `TEAM_OVERVIEW.md`, `TEAM_ROLES.md`, `TEAM_CAPTAIN.md`, `TEAM_COMPATIBILITY.md`, `TEAM_STRATEGY.md`, `TEAM_TRAINING.md`, `TEAM_SCHEDULE.md`, `TEAM_MAP_POOL.md`, `TEAM_RULES.md`, `TEAM_ANALYTICS.md`, `SEASON_2026_2027.md`.
- `players/`: `alecsov_.md`, `bejiihiu.md`, `-Death-.md`, `O7Ritex.md`, `kiron11.md`.
- `training/`: `AIM_TRAINING.md`, `TEAM_PRACTICE.md`, `DEMO_REVIEW.md`, `PROFESSIONAL_STUDY.md`, `WEEKLY_PLAN.md`.
- `strategies/`: `ANCIENT.md`, `ANUBIS.md`, `CACHE.md`, `DUST2.md`, `INFERNO.md`, `MIRAGE.md`, `NUKE.md`.
- `reports/`: `README.md`, `REPORT_TEMPLATE.md`, `MATCH_REPORT.md`, `WEEKLY_REPORT.md`, `MONTHLY_REPORT.md`, `PLAYER_PERFORMANCE.md`, `TEAM_PERFORMANCE.md`, `DEMO_REVIEW.md`, `TRAINING_SESSION.md`.
- `research/` (кроме `research/raw/`): `TEAM_BRIEF.md`, `DERIVED_STATS.md`, `RESEARCH_NOTES.md`, `SOURCES.md`, `DATA_LIMITATIONS.md`.

### Сверка с первоисточниками (`research/raw/`, `research/DERIVED_STATS.md`, `research/TEAM_BRIEF.md`, `SEASON_2026_2027.md`, `research/SOURCES.md`)
- `research/raw/summary.json` (`generatedAt 2026-12-03T18:42:41.041Z`, FACEIT Data API v4, 5×100 матчей), `PLAYER_METRICS.md`, `COMPACT_SUMMARY.md`, `current_profiles.csv`, сырые `research/raw/<nick>.md`, пайплайн `analyze_players.js`, `parse_exports.js`, `research/DERIVED_STATS.md`, `research/TEAM_BRIEF.md`, официальные факты сезона/карт в `SEASON_2026_2027.md` + `research/SOURCES.md`.
- **Независимая перепроверка.** Написаны и прогоны **свои Node-скрипты** (Node v24) поверх `summary.json` (не доверяя сгенерированным таблицам): пересчёт per-player (WR/K-D/ADR/HS/rating/assists/clutch/entry/flash/utility/AWP/pistol/stability/z-score, per-map, multi-kill), **uuid-join для совместных матчей** (shared=47; 5/4/3-stack; пары; shared-map), средний Elo, Σ-показатели, сравнение с `p.aggregates`. Дополнительно **перезапуск `analyze_players.js`** в изолированной временной папке (Node) и сканирование **висячих ссылок** (md-ссылки + `\`.md\``-упоминания) по всем файлам. **Репозиторий не изменялся**; сгенерированные артефакты — во временной папке.

### Что проверялось (чек-лист задачи)
1. Качество исследования, полнота. 2. Достоверность **каждой** цифры, выдуманные числа; проверка ранее найденных расхождений. 3. Логичность распределения ролей (данные + совместимость + баланс + замены + anti-синергия alecsov_↔kiron11). 4. Обоснованность выбора капитана (**не по Elo**, честно о неизмеримом, испытательный срок, оценка всех 5). 5. Реалистичность расписания (учёба/работа, не бесконечный гринд, короткий/расширенный, отдых). 6. Практическая ценность тренировок (что/почему/как часто/сколько/как измерить; не одинаковые; не вода). 7. Полнота по структуре (пункты задачи; структура папок; шаблоны профилей **10 разделов**; SEASON **10 пунктов**; пункты TEAM_RULES; map pool **7 карт** + честность про Cache/8-ю; аналитика). 8. Корректность пула карт (актуальный CS2/FACEIT; нет Overpass/Train/Vertigo-фиктива; не созданы стратегии на несуществующие; **Cache**; соответствие запросу пользователя про **Anubis/Mirage**). 9. Сезон (всё подтверждено/помечено; нет выдуманных механик; **дата 9.12.2026**; не подтверждённое отделено). 10. Внутренние ссылки (висячие; согласованность цифр; роли/капитан; конфликты). 11. Соответствие требованиям §19 качества и §20–21. 12. Конфликты с TEAM_RULES/TEAM_STRATEGY/TEAM_ANALYTICS. 13. Язык (русский; ники/термины оригинально).

---

## 1. Итоговый вердикт

**Условное соответствие с требованиями; без блокеров.** Документация **в целом сильная, честная и хорошо структурированная**, без `blocker`-находок.

- **Достоверность.** **Подавляющее большинство цифр прослеживаются** до `research/raw/summary.json` / первоисточников и **воспроизводятся независимым пересчётом**. Ядровые таблицы (`DERIVED_STATS` §1–§8, `TEAM_BRIEF` §2, `TEAM_ANALYTICS` baseline, `research/raw/PLAYER_METRICS`, per-player профили) **согласованы**. Найдено **небольшое число фактических ошибок/непересчитанных значений** и **ряд внутренних расхождений** (см. §3). **Выдуманной статистики/демок/турниров/цитат/URL/карт не обнаружено.**
- **Роли.** Логичная пятёрка: **alecsov_ Entry; -Death- Main AWPer + IGL + Капитан; kiron11 Lurker/Closer + co-IGL + mid-round; O7Ritex Anchor(B)/Support(T) + заместитель; bejiihiu Support + Аналитик + разбор демок.** Обоснование **по данным + совместимости + балансу**, **не по Elo**. Замены полны. **Anti-синергия alecsov_↔kiron11** (19, 31,6%) учтена и митигируется разведением по задачам. Единственная слабость bejiihiu (см. находку **M7**).
- **Капитан.** **-Death-**, **не по Elo** (2-й, 892 vs kiron11 911), честно отделяет **измеримое** от **неизмеримого** (коммуникация/стресс/лидерство/IGL-качество → «нет данных» + [гипотеза]), **испытательный срок 30 дней** с объективными критериями + карточка **CAPTAIN TEST** + пересмотр 30/90 дней, запасной **O7Ritex/kiron11**, **оценка всех 5** по scorecard. Мелкая нестыковка **m15** (§8.6 «капитан не назначен»).
- **Карты.** **7 active duty CS2:** Ancient, Anubis, **Cache**, Dust II, Inferno, Mirage, Nuke. **Нет Overpass/Train/Vertigo-фиктива**; **нет стратегий на несуществующие карты**; Cobblestone — не active duty, приложение/примечание (n≈1), без полной тактики; **optional 8-я** FACEIT по community vote (Cobblestone/Train/Vertigo/Overpass; до 03.12.2026; winner не раскрыт; optional; подтвердить на старте); **Cache** честно отмечена как новая с n=1–3 и без shared-опыта; **Anubis/Mirage core** + явный отказ урезать пул до 2 + привязка к запросу пользователя; **Nuke деприоритет**, не исключение. **7 × 10-секционных стратегий.** Мелкие нестыковки **M3/M4**, **m8**.
- **Сезон.** **FACEIT Season 10, 9 декабря 2026, 13:00 CET** (S9 заканчивается 8 декабря 2026, 17:00 CET) — **сверено с официальными источниками** в `SOURCES.md`/`SEASON`. **10 placements; soft Elo reset** (текущий Elo + активность + результаты S9; не peak; активным меньше; топ больше; уровень скрыт; точная величина не публикована); **party-Elo по skill gap**; **FACEIT Scrims** бесплатно без Elo с 9.12; новые серверы/авто-подбор; новый клиент; **ESEA League 7.01.2027**; **нет выдуманных механик**; **[подтверждено]/[предположение]** разделены; не обещан конкретный Elo. **SEASON 10 пунктов + приложение.**
- **Расписание.** Реалистично: **3–4 сессии/нед**, **короткий 45-мин** и **расширенный ~120-мин** варианты, отдельный individual-слот, **день отдыха** (Чт + Вс не матч-день), demo ≥1×, scrim 1×+, **учёт учёбы/работы**, **не бесконечный гринд**, quality gate, «3 ошибки», анти-тильт, правила опоздания/отмены. Мелкие нестыковки **m6** (макс длительность 60–90 vs 120), **** (6–9 ч/нед в профилях).
- **Тренировки.** **Практическая ценность высокая.** AIM_TRAINING (0–11 + измерение), TEAM_PRACTICE (1–14 + scrims + порядок + измерение), DEMO_REVIEW (5 категорий + чек-листы + шаблон + приоритет), PROFESSIONAL_STUDY (источники + процесс + фильтр + честность), WEEKLY_PLAN; **ролевые акценты не одинаковые**; **что/почему/как часто/сколько/как измерить**; честно про «нет данных» (KAST/CT-T/retake/trade/flash-assists/pistol-WR); S10 Scrims. Мелкие **m4/m5**, **M6**.
- **Аналитика.** `TEAM_ANALYTICS` (слои, каденция, метрики+формулы+доступность+baseline, team/synergy, стоп-краны, «нет данных», append-only/Δ, S10 reset caveat) + `reports/` шаблоны + `REPORT_TEMPLATE`. `kron11` помечен как не-метрика. См. мелкие/средние конфликты.
- **Конфликты.** С TEAM_RULES/TEAM_STRATEGY/TEAM_ANALYTICS **нет структурных**; есть **числовые/текстовые** (§3). 
- **Ссылки.** **Нет висячих `.md`-ссылок** (сканирование; исключения — внешние `C:\faceit\...`, URL-фрагменты `/id/` `/hr/` `/uk/`, `research/FINAL_AUDIT.md`, создаваемый этим отчётом). Но **есть устаревшие «X не создан»** (M6) и **две точечные §-ссылки** (m4/m5). 
- **Язык.** **Русский**, ники/игровые термины/метрики/названия карт/турниров **оригинально**; **UTF-8 корректен** (валидный; мусор в выводе — артефакт рендеринга консоли Windows/PowerShell, **не** порча файлов; правило `windows-encoding` соблюдено; секреты не печатаются). Единственное `kron11` — **помечено как опечатка**. 

**Требования §19 качества / §20–21.** Соответствие по всем проверяемым пунктам (см. §5). **Оговорка:** исходный текст задачи с нумерацией §1–§21 (включая §19/§20/§21) **не находится внутри репозитория**; `grep` по §19/§20/§21 пуст. Сверка соответствия §19/§20/§21 выполнена по **встроенным требованиям** (`TEAM_BRIEF` §5, правила «не выдумывать/нет данных/пометки/полнота/структура», README §правила ведения), но **прямая сверка с текстом §19/§20/§21 — НЕПРОВЕРЯЕМО** (см. §6). Пункты задачи §1–§18/§19-стиль по существу покрыты; **§19 качества соответствует по содержанию**, формально не сверяемо.

---

## 2. Проверка ранее найденных расхождений (как заказано)

| Расхождение | Проверено | Результат |
|---|---|---|
| **4-stack 4–4 50% vs 3–5 37,5%** | `DERIVED_STATS` §4 + `COMPACT_SUMMARY` + **uuid-join recompute** | **Реальный конфликт.** `DERIVED` n=8 → **4W-4L = 50,0%**; **recompute = 50,0%**; `COMPACT` «4-stack=8». `TEAM_BRIEF` §1 говорит «4-stack: 3–5 (37,5%)» — **ошибка**, и `RESEARCH_NOTES` §4.3#1 **помечает её, но `TEAM_BRIEF` не исправлен**; копируется в `training/`, `reports/`. → **M1**. |
| **kiron11 util ~1,8x vs «2,4x»** | `DERIVED_STATS` §1 + recompute | **Число верно, формулировка спорна.** kiron11 **89,9**; 2-й -Death- **48,9** → **1,84x**; 3-й O7Ritex **38,0** → **2,37x**; 4-й bejiihiu 36,9; 5-й alecsov_ 8,8. Робастное утверждение — **~1,8x от второго**. `TEAM_ROLES` §3 даёт **оба** (~1,8x 2-й + ~2,4x 3-й, верно). `kiron11.md` одновременно ««2,4x» не воспроизводится (~1,8x)» и «третий 38,0→2.4x»/«постановка «в 2,4 раза»». → **M8**. |
| **разные entry/clutch варианты в raw vs бриф** | `PLAYER_METRICS` + recompute vs `TEAM_BRIEF`/`DERIVED` | **Реально, но в основном честно помечено.** **Brief/DERIVED = all-100**: Entry att + entry-win% = **entryWins/entryCount**; **raw `PLAYER_METRICS`** дополнительно даёт **last20** attempts/wins, отдельную **`entrySuccess`**-поле-метрику, **`entryRate`**, `clutchKills`, **clutch last20**, pistol last20. Примеры: kiron11 raw **4,45/2,15+0,53** vs brief **4,50/54,0%**; -Death- raw **6,50/3,70+0,54** vs brief **5,68/54,8%**; alecsov_ raw **6,35/3,80+0,55** vs brief **5,45/57,4%**; O7Ritex raw **4,50/2,35+0,43** vs brief **4,10/47,6%**; bejiihiu raw **3,00/1,35+0,39** vs brief **3,07/45,3%**. **Clutch:** brief = **1v1+1v2 wins/attempts за 100** (24,2/27,5/33,6/30,7/31,5%); raw = **last20** (6/23, 10/33, 10/33, 9/22, 12/39) + `clutchKills` (164/185/157/148/180); `clutchKills`≠`clutchWins`. `RESEARCH_NOTES` §4.3#6 + профили **помечают**. **Вывод:** не выдумка, но **нужно явно указывать базу**. Подтверждено recompute. См. также **m16**. |

**Дополнительно перепроверено и сошлось:** все per-player 100-матчевые (WR/K-D/ADR/HS/rating/assists/clutch/entry/flash/utility/AWP/pistol, last10/prev10, last20, WR-last-20, Bad<0.8/Carry≥1.2, CV/SD, rating in W/L, streaks, per-map n≥4, current loss streaks); shared n=47 + 3/8/20 + pairs-only-16 + пары + shared-map (2 denominators); team-delta; kill-participation proxy (raw `agg.kill_participation_proxy`); multi-kill totals (raw); `aggregates`. 

---

## 3. Список НАХОДОК

### Blocker
*Нет.*

### Major

**M1. 4-stack WR внутренний конфликт: 4-4 50% vs 3-5 37,5%.** 
- `research/TEAM_BRIEF.md` §1: «4-stack: 3–5 (37,5%)».
- `training/TEAM_PRACTICE.md` hdr: «4-stack 37,5% n=8»; `training/AIM_TRAINING.md` §8: «4-stack 37,5%».
- vs `research/DERIVED_STATS.md` §4 «4-stack 8, 4W-4L (50,0%)» + `COMPACT_SUMMARY` «4-stack=8» + `TEAM_OVERVIEW` §32 «4-stack 4-4 (50%)» + `TEAM_COMPATIBILITY` + `TEAM_ANALYTICS` §61 + reports «50 n=8» + **независимый recompute 50,0%**.
- `research/RESEARCH_NOTES.md` §4.3#1 **признаёт** ошибку и рекомендует исправить `TEAM_BRIEF`, но **`TEAM_BRIEF` не исправлен**, и конфликт **скопирован** в `training/`/`reports/`; часть мест помечает «конфл.», часть — нет.
- **Что исправить:** привести `TEAM_BRIEF` §1 к **4W-4L n=8 50%**; убрать «37,5%» из `training/TEAM_PRACTICE`, `training/AIM_TRAINING`, `reports/*`; снять/оставить **только** явную пометку исторического конфликта в `RESEARCH_NOTES`/`reports`. Canonical = `DERIVED_STATS` + recompute. (Не выдумано, но несогласовано.)

**M2. Средний Elo пятёрки «~871» — не воспроизводится (фактически ~851,2).**
- `TEAM_OVERVIEW` §19 «Средний Elo пятёрки: ~871»; `TEAM_STRATEGY` §9 «средний ~871, спред 165»; `TEAM_ANALYTICS` §37 «avg ~871»; `SEASON_2026_2027` §29 «средний ~871»; `reports/MONTHLY_REPORT`, `reports/TEAM_PERFORMANCE`, `reports/README` «~871»; `DATA_LIMITATIONS`.
- **Проверка:** Elo 862 + 746 + 892 + 845 + 911 = **4256**; /5 = **851,2**. Спред **165** верен. Baseline-эло в `TEAM_ANALYTICS` §37 (862/746/892/845/911) **суммируется в 851,2**, не 871. Это **фактическая ошибка подсчёта**, повторённая в ~8 местах (и в `reports`). 
- **Что исправить:** заменить **~871 → ~851** во всех местах; оставить спред 165; не путать средний Elo с `Elo` отдельного игрока; верифицировать по `research/raw/current_profiles.csv`/`summary.json`. Не обещать S10-Elo.

**M3. Shared Cache: «Cache 100 n=1» vs реально нет совместных матчей на Cache.**
- `TEAM_ANALYTICS` §64: «Cache100 cbble100 n1»; `reports/TEAM_PERFORMANCE` §4: «Cache 100 n=1» (+ baseline); `reports/TEAM_PERFORMANCE` line «Cache новая» в таблице противоречит своей baseline-строке.
- **Проверка:** uuid-join recompute → **shared Cache n=0**; `COMPACT_SUMMARY` shared-map нет Cache; `DERIVED_STATS` §7 нет Cache; `DATA_LIMITATIONS` §9/§10 «Cache совместных нет»; `strategies/CACHE` «совместных нет»; `TEAM_MAP_POOL`. 
- **Что исправить:** убрать «Cache 100 n=1»; поставить **Cache shared n=0 / нет данных**; оставить honest «Cache n=1–3, учить с нуля, shared n=0». Отдельно **cbble shared n=1 W** есть (не путать).

**M4. Shared Nuke WR: «37,5 n=2» vs реально 50% n=2.**
- `reports/TEAM_PERFORMANCE` §4 «Nuke 37.5 n=2»; `reports/MONTHLY_REPORT` §4 «Nuke shared 37.5 n=2»; `reports/WEEKLY_REPORT` §4 «Nuke ~37.5%»; `reports/MONTHLY_REPORT` «Nuke base ~25–50». 
- **Проверка:** shared Nuke n=2 (пара bejiihiu+-Death-, 1W-1L) → **WR 50%**; `COMPACT_SUMMARY` «nuke 2 игр, WR 50%»; recompute 50%. Shared-Nuke **не входит в n≥3-подвыборку** `DERIVED` §7/`TEAM_ANALYTICS` §64 (поэтому там его нет) — это **другой знаменатель**, но «37,5» неверно. 
- **Что исправить:** shared Nuke **n=2 WR=50%**; и/или явно «pairs-only, n=2, вне n≥3»; синхронизировать baseline в `TEAM_ANALYTICS`/`reports`. (Шаблонные `~`/`нет данных` допустимы, но не «37,5».)

**M5. Командный пистолетный счёт «Σ~10,9» vs фактически Σ=11,9.**
- `TEAM_ANALYTICS` §66 «Team pistol Σ~10,9»; `reports/WEEKLY_REPORT` §5 «pistol kills Σ baseline ~10.9»; `reports/TEAM_PERFORMANCE` §5 «pistol kills Σ baseline ~10.9».
- **Проверка:** per-player pistol kills/match **1,98 + 2,12 + 2,19 + 3,07 + 2,54 = 11,90**; recompute Σ=**11,90**; `TEAM_BRIEF`/`DERIVED`/`TEAM_ANALYTICS` §48 per-player сумма=11,9. Σ=10,9 **не воспроизводится** ни all-100 (11,90), ни last-20 (13,55). `TEAM_ANALYTICS` §90 честно помечает конфликты pistol (1,98/1,80; 2,54/2,45), но Σ~10,9 не следует из них. 
- **Что исправить:** Σ **~11,9**; или «нет единого источника; сумма per-player ≈11,9; last20-варианты ≠ all-100»; pistol **WR нет данных** сохранить.

**M6. Устаревшие заявления «X не создан / файла нет / папка пуста / ссылка висит», конфликтующие с фактически существующими файлами.** 
- `research/SOURCES.md` §5/§6/§111/§122: `training/PROFESSIONAL_STUDY.md` + `training/TEAM_PRACTICE.md` «файлов нет», `team-management/training/` «пуста», «ссылка из `TEAM_MAP_POOL.md`» данглинг. **Но оба файла существуют**, папка не пуста, `README` их индексирует, `TEAM_TRAINING`/`TEAM_MAP_POOL`/`training/*` на них ссылаются, и сканирование **не находит висячих ссылок**.
- `research/DATA_LIMITATIONS.md` §4.46 + §7.68: `PROFESSIONAL_STUDY.md`/`TEAM_PRACTICE.md` «файлов нет». **Существуют.**
- `research/RESEARCH_NOTES.md` §4.3#14 + §7.12 + §8: `TEAM_MAP_POOL` ссылки данглинг, `training/` пуста, `PROFESSIONAL_STUDY.md` отсутствует. **Неверно.** 
- `reports/README.md` §...: «**Отсутствующий `research/DATA_LIMITATIONS.md`, на который ссылается `TEAM_OVERVIEW.md`, сейчас не создан**». **`research/DATA_LIMITATIONS.md` существует** (+ индексирован + ссылки). 
- `training/DEMO_REVIEW.md` §4: `reports/` «сейчас не создана»; + `training/DEMO_REVIEW.md` «создаётся отдельно»; + `reports/README.md` «`training/DEMO_REVIEW.md` создаётся отдельно»; + `training/WEEKLY_PLAN.md` `TEAM_ANALYTICS`/`reports/` «если создан»; + `training/TEAM_PRACTICE.md` `TEAM_ANALYTICS` «если создан»; + `reports/...` `SEASON §9` «если создан». **`reports/`, `training/DEMO_REVIEW.md`, `TEAM_ANALYTICS.md`, `SEASON §9` существуют.** 
- **Что исправить:** удалить/переписать устаревшие «не создано»-пометки; оставить только актуальные `C:\faceit\notes.md`/`C:\faceit\src` (внешние) и честные «нет данных» по метрикам. (Противоречит `README`-индексу и правилу «нет висячих ссылок».) Это **не** блокер фактов, но мешает доверию.

**M7. `players/bejiihiu.md`: ложные «максимумы» utility/assists, конфликтующие с kiron11 (и внутри файла).**
- `players/bejiihiu.md` §1 line 14: «**Util dmg 36.9 (макс…)**», «**Assists 4.90 (макс)**»; §3 #1 «**Utility-лидер** util 36.9»; §3 #3 «**Assists-лидер 4.90**»; §5 «assists 4.90 (лидеры)»; §10 «utility/flash/assists-лидер». 
- **Проверка:** **kiron11 util 89.9 (макс)**, **kiron11 assists 5.42 (макс)**; `DERIVED_STATS` §1/§8; `TEAM_OVERVIEW` §34; `TEAM_ROLES` §3; `kiron11.md`; `TEAM_ANALYTICS`. **bejiihiu 36.9/4.90 не максимумы.** **В том же файле** §2 line 39 говорит «kiron11 89.9 выше урон… +assists». **Flash 5.21 (макс)** верно (kiron11 1,96). 
- **Что исправить:** bejiihiu — **флеш-лидер 5,21**; util 36,9; assists 4,90; **kiron11 util-макс 89,9, assists-макс 5,42**; убрать «Utility-лидер 36.9»/«Assists-лидер 4.90»/«utility…макс»; привести к `TEAM_ANALYTICS`/`TEAM_ROLES`. (Остальные цифры bejiihiu корректны.)

**M8. kiron11 «2,4x» утилиты: внутренняя противоречивость и неверная формулировка.**
- `TEAM_ROLES.md` §3: «89,9 util dmg (максимум; **~1,8× от второго, ~2,4× от третьего**)». 
- `players/kiron11.md`: §2 «**Постановка «в 2,4 раза»; из таблиц не воспроизводится** (второй 48.9→1.8x; **третий 38.0→2.4x**)»; §4#8 ««2,4x» util (постановка) vs ~1,8x (расчёт)»; §10 «**«2,4x» не воспроизводится (~1,8x)**». 
- **Проверка:** 89,9/48,9=**1,84x**; 89,9/38,0=**2,37x**. `TEAM_ROLES` формально верен; но `kiron11.md` одновременно отрицает и подтверждает «2,4x». Надёжное — **~1,8x от второго (-Death- 48,9)**; ~2,4x — только от третьего (O7Ritex 38,0). 
- **Что исправить:** единая формулировка; canonical **~1,8x второго** (+ опц. ~2,4x третьего); убрать противоречие «не воспроизводится… третий→2.4x»; снять «постановка «в 2,4 раза»» как непроверенную внешнюю; ссылаться на `DERIVED`. 

**M9. `summary.json`: ключ `shared`, на который ссылаются доки, называется `sharedMatches`; `shared`-массив и pairs-only не выводятся.**
- `research/RESEARCH_NOTES.md` §3.6/§4.2 «`shared` (`players.length>=2`)»; `research/SOURCES.md` §18 `shared`, §26 `shared`, §10 «`shared` (`players.length>=2`)»; `parse_exports.js`. 
- **Проверка:** top-level keys = `generatedAt, source, players, sharedMatches`. `sharedMatches = {totalWithAtLeastTwo:47, fiveStacks, fourStacks, threeStacks, pairs}`. Внутри `parse_exports.js` есть `const shared`, но **выводится `sharedMatches`**; **pairs-only (n=16)** в отдельный массив **не выводится** (только счётчик `totalWithAtLeastTwo` + `pairs`). 
- **Что исправить:** заменить `summary.json.shared` → `summary.json.sharedMatches`; уточнить что shared-map для n≥3 vs n≥2 разные знаменатели (см. **m16**); пометить что pairs-only n=16 не отдельно сохранён. 

**M10. `RESEARCH_NOTES.md`: §7-подвыборка `DERIVED` §7 ошибочно названа «только 5-stack (n=31)».**
- `RESEARCH_NOTES` §4.2 + §4.3#3: «`DERIVED` §7 только 5-stack (n=31) vs `COMPACT` все shared (n=47)». `DATA_LIMITATIONS` §9 «`DERIVED` §7 vs `COMPACT` разные знаменатели». `SOURCES` §6 «совместные матчи (3+ игроков)». 
- **Проверка:** `DERIVED_STATS` §7 заголовок «**Пятёрка**: профиль по картам (только совместные матчи)», **не** «5-stack»; n=31 = **3-stack 20 + 4-stack 8 + 5-stack 3** (= n≥3 shared); **pairs-only-16 исключены**; n=47 всего shared. **5-stack-only n=3** имеет лишь anubis+ancient. Recompute совпадает. 
- **Что исправить:** `RESEARCH_NOTES` §4.2/§4.3#3 → «`DERIVED` §7 shared **n≥3** (n=31) vs `COMPACT`/`DATA_LIMITATIONS` shared **n≥2** (n=47); pairs-only-16 в §7 нет». (Числа §7 верны; метка «5-stack» неверна.) 

### Minor

**m1. team-delta range «−0,14..+0,14».** `reports/WEEKLY_REPORT` §1, `reports/MONTHLY_REPORT` §1, `reports/TEAM_PERFORMANCE`, `reports/REPORT_TEMPLATE`, `TEAM_ANALYTICS`-adjacent. Реальный min = **−0,18 (alecsov_)**, max +0,14 (O7Ritex); canonical `TEAM_ANALYTICS` §63 `a−.18`. → диапазон **−0,18..+0,14**.

**m2. Combined ADR / K-D.** `TEAM_OVERVIEW` §73 «Средний K/D ~1,10, ADR ~85,4»; `reports/WEEKLY_REPORT` «Combined ADR ~84», «Combined K/D ~1,07». Recompute avg K/D=**1,094**, avg ADR=**82,43**; «85,4»=-Death- личный ADR, не среднее. → ~1,09 / ~82,4 (+ `TEAM_ANALYTICS` по факту). (`~` допустимо, но 85,4 как «средний» неточно.)

**m3. Rating SD/CV смешивание.** `TEAM_ANALYTICS` §24 «Rating SD ~0,32–0,38» + §45 «SD~.34» + `DERIVED` Rating CV 0,32–0,38 + raw rating SD. Recompute rating **SD**: 0,39/0,34/0,36/0,37/0,35 (alecsov_ 0,39>0,38); **CV**: 0,32–0,38. → разделить SD и CV; не называть CV «SD». Отдельно **K/D σ**: `TEAM_ANALYTICS` §40 «.44–.58» + `DERIVED`/raw CLI `streaks['K/D StdDev']` **0,44–0,58** (alecsov_0,57/bejiihiu0,54/-Death-0,48/O7Ritex0,44/kiron11 **0,46**, repo-конвенция CLI); kiron11.md **0,46**. (Мой независимый recompute K/D-SD по per-match `kd` даёт ~0,47–0,58 — мелкая разница конвенции CLI vs ручной recalc; **не конфликт**. Это **K/D-σ**, не Rating-SD.)

**m4. Висячая §-ссылка `AIM_TRAINING.md §12`.** `training/WEEKLY_PLAN.md` §17 (`Warmup... AIM_TRAINING.md §12`). `AIM_TRAINING` секции **0–11** + «Как измерить прогресс»; warmup в §11 п.1. → `§11` / `§11.1`.

**m5. §-ссылки внутрь списков `TEAM_STRATEGY §2`.** `reports/TEAM_PERFORMANCE` `§2.3`/`§2.5`; `training/DEMO_REVIEW` `TEAM_STRATEGY §2.6`; `training/TEAM_PRACTICE`. `TEAM_STRATEGY §2` — список пунктов 1–9 (`Trade discipline` п.3, `Economy` п.5, `Demo review` п.6), не под-разделы. → `§2 п.3`/`§2 п.5`/`§2 п.6` или §-номер. Подобно **m4**, не блокер. (`SEASON §9 если создан` — см. **M6**; `TEAM_STRATEGY §8` есть.)

**m6. Расписание: максимальная длительность сессии.** `TEAM_OVERVIEW` §11 «максимум **60–90 мин**»; `TEAM_SCHEDULE` «максимум **60–120 мин**» + расширенный вариант 120 + `training/WEEKLY_PLAN`. → синхронизировать (напр. «короткий 45; расширенный ≤120; базовый 60–90»). Семантика не противоречит «не бесконечный гринд», но числа разные. Профили kiron11/-Death- §6 «~6–9ч/нед» vs 3–4×≤120 (~≤8ч) — отдельно пометить.

**m7. Cache — путаница «7 active duty + Cache».** `SEASON_2026_2027` §16/§109 «CS2 active duty 7 карт (+Cache)»; `TEAM_MAP_POOL` §9; `reports/WEEKLY_REPORT` §4 «7 active duty + Cache»; `reports/TEAM_PERFORMANCE` «Pool 7 + Cache»; `reports/MONTHLY_REPORT`. **Cache уже одна из 7** active duty; «+Cache»/«Pool 7 + Cache» = двойной счёт. → «7 active duty (включая Cache); Cache — новая с малой выборкой; + optional 8-я». (См. также **M3**.)

**m8. Nuke — «убрать Nuke» vs «деприоритет».** `TEAM_OVERVIEW` §8.5/§10 «убрать Nuke»; `TEAM_STRATEGY` §1; vs `TEAM_MAP_POOL` «Слабые… не исключать из FACEIT-пула!» + «Временно исключить из *приоритета тренировок*, не из FACEIT» + `SEASON` «убрать Nuke из приоритета» + `TEAM_ANALYTICS`. → «Nuke деприоритет, минимальный базовый план, не исключать из пула/банов только при отработке». (`TEAM_OVERVIEW` §8 — это рекомендация, но формулировка «убрать» конфликтует с пулом 7.)

**m9. `TEAM_OVERVIEW` §8.6 «Капитан не назначен».** `TEAM_OVERVIEW` §5 «Капитан: -Death-» + `TEAM_CAPTAIN` + `TEAM_RULES` + `TEAM_ROLES` + `TEAM_BRIEF`. §8.6 проблема «Капитан не назначен → -Death-, испытательный срок». → либо «капитан назначен, на испытательном сроке», либо пометить «проблема историческая». (Рекомендация совпадает; заголовок проблемы — нет.)

**m10. `reports/`-шаблоны: `kron11` уже помечен, но `kron11` разбросано.** `TEAM_ANALYTICS` §53/§77, `reports/README`, `reports/REPORT_TEMPLATE`. Сам `kron11` **помечен** «такой метрики нет; опечатка kiron11». → не считать метрикой; ник **kiron11**. (Не выдумка.)

**m11. `summary.json` не содержит per-match `tripleKills`/`quadroKills`/`pentaKills`; `analyze_players.js` выводит «multi-kills last20 = 0».** 
- `analyze_players.js` читает `m.tripleKills`/`m.quadroKills`/`m.pentaKills` (в summary их **нет**) → 0. `research/raw/PLAYER_METRICS.md` «multi-kills last20 triple 0, quad 0, ace 0». `kiron11.md`/`-Death-.md`/`alecsov_.md` берут **`last20=0` + totals** (kiron11 **112/24/3**; -Death- **114/21/2**; alecsov_ **113/23/4**) из raw `<nick>.md`. 
- **Проверка:** totals **совпадают** с raw per-match/aggregate; но **«last20=0» не верифицируется из `PLAYER_METRICS`** (артефакт отсутствующего поля); raw `<nick>.md` per-match содержит Triple/Quadro/Penta. `TEAM_ANALYTICS` §31 говорит per-match `D/T/Q/Penta` есть в FACEIT, но в нашем `summary.json` их **нет** (есть в raw MD). 
- **Что исправить:** уточнить источник (`raw <nick>.md`, не `PLAYER_METRICS`); не опираться на `multi-kills last20=0`; пометить artifact. (Не «выдумано», но нечётко.)

**m12. Flash success / `flash-assists`.** `TEAM_ANALYTICS` §50 «Flash success `Flash Successes/Flash Count` … **success agg: нет данных**» + «**flash-assists нет данных**»; `DATA_LIMITATIONS`. **Per-match `flashSuccesses` есть** в `summary.json`, success-rate **вычисляем** (-Death- ~50,9%; …); **flash-assists** действительно нет. → уточнить «нет готового aggregate; per-match есть; flash-assists нет». (Не критично.)

**m13. `kill participation proxy`** верифицирован (raw `agg.kill_participation_proxy`, ~25–29, не KAST), но `DATA_LIMITATIONS` §4.37 говорит «KAST-прокси не считался». Это **разные** прокси (kill-participation ≠ KAST); не конфликт, но легко спутать. → пометить явно.

**m14. `reports/TEAM_PERFORMANCE` `TEAM_STRATEGY §8` + `TEAM_STRATEGY §2`.** `TEAM_STRATEGY §8` есть («Чего мы НЕ делаем»); проверить §-номера (см. **m5**).

**m15. `TEAM_OVERVIEW` §8.6 ↔ §5.** (= **m9**.) 

**m16. `RESEARCH_NOTES` §4.2 «Per-player … совпадают» шире, чем есть.** Ядро совпадает, но raw `PLAYER_METRICS` имеет **last20 vs all-100**, отдельный `entrySuccess`, `clutchKills`, AWP-share last20, pistol last20, rating-SD-vs-CV; `AWP share` raw last20 vs `AWP kills` all100; `-Death- 39,1%` AWP-share raw last20 vs recompute all100 **36,0%**. `RESEARCH_NOTES` §4.3 помечает часть; предложить **явно документировать scope**. (= **m16** + **m17**.) 

**m17. `-Death-` AWP share «39,1%».** `-Death-.md`/`TEAM_ROLES` §27 «39,1% убийств с AWP» + raw `PLAYER_METRICS` last20-based 39,1%. Recompute **all-100 sniper/total = 36,0%** (636/1764). `AWP kills 6,36` верно; `AWP share` указать базу (last20 vs all100). (kiron11 AWP share **4,6%** raw last20 vs all100 **11,8%** — см. m16; `kiron11.md` говорит 4,6%.) → minor scope.

**m18. `SEASON_2026_2027` §16 + `SOURCES`:** map-vote **until Dec 03** + **winner not disclosed** + **season 10.12**. Даты статуса 04.12.2026; не утверждать winner. (Честно; просто не противоречить.) 

**m19. `reports/...` baseline `4-stack ... (37,5 конфл.)`/`(3–5 конфл.)`.** большинство помечает конфликт, но **не везде** (см. **M1**); `training/TEAM_PRACTICE`/`AIM` **не помечают**. → синхронизировать.

**m20. `reports/TEAM_PERFORMANCE` §4 `Pool 7 + Cache`.** (= **m7**.)

---

## 4. Детальная проверка по пунктам задачи

### 1. Качество исследования, полнота — **сильно, с оговорками**
- Чёткая методология (`RESEARCH_NOTES`): источник, эндпоинты, **120 метрик**, `metrics_count=120`, пайплайн (`C:\faceit` CLI → `parse_exports.js`→`summary.json`→`analyze_players.js`→`PLAYER_METRICS`, `DERIVED`, `COMPACT`), **multi-agent**, **перекрёстная сверка**, **противоречия**, **статусы [факт/расчёт/гипотеза/рекомендация]**, открытые вопросы, **что не проверено**, **как обновлять**, **лимиты** (`DATA_LIMITATIONS`), **источники+дата доступа** (`SOURCES`). 
- **Полнота.** 5 игроков×100 + lifetime; shared; per-map; map pool; сезон; роли/капитан; тренировки; отчётность; стратегии. 
- **Непроверено честно помечено:** KAST/CT-T/retake/majority-minority/trade/pistol-WR/flash-assists/peak-Elo/Elo-per-match/R2O-S2O/IGL-scorecard/коммуникация/лидерство/доступность/экономика-full/round-by-round/segments/raw-API/`Rating`-raw-vs-fallback/`EntityNotFound`/8-я карта/soft-reset-числа/S10-after/новые-серверы-поштучно/про-демки/etc. 
- **Слабости.** (a) **M1–M11** (числа/ссылки/конфликты/устаревшие «не создано»). (b) `RESEARCH_NOTES` содержит **устаревшие записи** (M6/M10) и **сам рекомендует исправить TEAM_BRIEF**, но не обновляет. (c) мелкие scope-нюансы (m16–m18). (d) `reports/` часть — **шаблоны** с prefilled baselines + ошибки (M3/M4/M5). (e) `analyze_players.js` `import.meta.dir` (Bun); на чистом Node нужна подстановка DIR; источник валидный UTF-8 (mojibake только рендеринг консоли Windows); пишет UTF-8; сам `PLAYER_METRICS.md` в репо корректен UTF-8. (Не блокер.)

### 2. Достоверность статистики — **подавляющее большинство прослеживается; найдено немного фактических ошибок**
- **Каждая цифра прослеживается** в `research/raw/*` + `research/DERIVED_STATS.md` + `research/TEAM_BRIEF.md` + официальными фактами; метки `[факт]/[расчёт]/[гипотеза]/[рекомендация]`; «нет данных»; `n`. 
- **Независимый recompute сошёлся** на всём ядре. 
- **Выдуманных чисел/демок/турниров/цитат/URL/карт не найдено.** 
- **Найдены фактические ошибки/непересчитанные значения** (не выдумка, но ошибка): **M2** (avg Elo ~871→851,2), **M5** (pistol Σ~10,9→11,9), **M3** (shared Cache n=1→0), **M4** (shared Nuke 37,5→50), **M1** (4-stack 37,5→50). 
- **Внутренние конфликты** (разные scope/варианты): **M1, M8, M9, M10, m1–m3, m16–m19** + честно помеченные raw-vs-brief (см. §2). 
- **Rating proxy** честно `proxy`, не HLTV 2.0; `Entry/AWP/utility` proxy; `K/R`, `KPR/DPR`, `Survival`, `Carry/Bad`, `z-score`, `team-delta`, `kill-participation` (не KAST) помечены. 
- Ранее найденные расхождения **подтверждены** (§2). 

### 3. Логичность распределения ролей — **да**
- **Данные + совместимость + баланс + замены.** `TEAM_ROLES`, `TEAM_COMPATIBILITY`, `TEAM_CAPTAIN`, `TEAM_OVERVIEW`. Пятёрка покрывает entry/AWP/lurk/anchor/support+IGL. 
- **Balance.** `TEAM_COMPATIBILITY` §1: 2 агрессивных / 1 активно-пассивный / 2 пассивных-support; **alecsov_↔kiron11 разведены** (entry vs lurk, разные сайты/задачи); нет дублей; перегруз -Death- смягчается делегированием (mid-round kiron11; flash bejiihiu; utility kiron11; economy-проверка kiron11; тактики kiron11+bejiihiu; демки bejiihiu; retake/2nd-AWP O7Ritex). 
- **Anti-синергия alecsov_↔kiron11.** **n=19, WR 31,6%** (recompute 31,58); обе ищут свои дуэли/пространство; **правило «не на одну точку/задачу»**; корректно что это **корреляция**, не доказанная причина (`DATA_LIMITATIONS`, `RESEARCH_NOTES` §4.4); используется для ролей. **Лучшая связка -Death-+O7Ritex 66,7% n=9** (+ alecsov_+-Death- 71,4 n=7; +kiron11 58,3 n=12; +bejiihiu 57,9 n=19; +O7Ritex+bejiihiu 61,5 n=13...). 
- **Замены** (`TEAM_ROLES` §7 + `TEAM_BRIEF` §3): полные по всем ролям. 
- **Честно.** `TEAM_ROLES` «не по Elo/не по одному показателю»; назначения = решение координатора + данные, не доказанная «причина побед». 
- **Единственная слабость — M7** (bejiihiu «максимумы» utility/assists). Остальное корректно. 

### 4. Обоснованность выбора капитана — **да, модельно**
- **-Death-. Не по Elo** (2-й, 892; kiron11 911 выше, но не лидер; `TEAM_CAPTAIN` §3 «не по Elo (он 2-й)»; `TEAM_OVERVIEW`; `kiron11.md` «Elo 911≠leadership»). 
- **Совокупность** по scorecard: опыт **753**, стабильность (CV 0,32; bad 18% min; `rating in losses` 0,96), **текущая форма** (last10 1,09; WR last20 55; единственный положительный/минимальный отрицательный **team-delta +0,05**), **инвестиции в утилиту** (flash 8,7 max; util 48,9 2-й; economy-зона), командный слой (WR с командой 66,7%; +pairs), **совместимость AWP-IGL** (AWP 6,36; видимость карты; не лучший стрелок). 
- **Не «лучший стрелок».** Явно отделяется капитан ≠ IGL ≠ лучший стрелок; alecsov_ лучший стрелок/entry; kiron11 высший Elo. 
- **Честно о неизмеримом.** `TEAM_CAPTAIN` §1-§3: **FACEIT не измеряет** коммуникацию/стрессоустойчивость/честность/лидерство/mid-round-качество/адаптацию; **[нет данных]/[гипотеза]**; требует **интервью+наблюдение+тест**; `DATA_LIMITATIONS`. 
- **Испытательный срок 30 дней.** Цель подтвердить/опровергнуть измеримыми; **критерии успеха**; **CAPTAIN TEST 10 вопросов** (каждому+капитану); пересмотр 30/90 дней; передача роли **O7Ritex/kiron11**; пересмотр в monthly. 
- **Оценка всех 5.** scorecard 1–5 по каждому критерию для **-Death-, kiron11, O7Ritex, alecsov_, bejiihiu** + итог + honest `[нет данных]`. 
- **Конфликты ролей.** `TEAM_RULES` §4/§5/§11; `TEAM_CAPTAIN`. 
- **Мелкое — m9/m15.** 
- **Отдельно.** bejiihiu «организационный помощник/аналитик-вне-поля» **не мешает** капитанству -Death-; kiron11 «mid-round/тактика-заместитель» ≠ капитан. 

### 5. Реалистичность расписания — **да**
- **3–4 сессии/нед**, **короткий 45 мин** + **расширенный ~120 мин**, **отдельный individual-слот**, **день отдыха** (Чт + Вс не матч-день; `WEEKLY_PLAN` «обязательный»), **Scrims 1×+**, **demo ≥1×**, pro-study 1×, weekly review, match-review ≤24ч + weekly + monthly. 
- **Учёт учёбы/работы/личного.** «не 12 часов каждый день», «реалистично для учёбы/работы», «если заняты — короткий вариант», личные обстоятельства не токсичность, `SEASON` mixed schedule + -Death- реже. 
- **Не бесконечный гринд.** `TEAM_RULES` §10 (качество, не тильт, «3 ошибки», отдых, обязательный день без матчей, off-week), `TEAM_STRATEGY` §7 anti-grind, `TEAM_TRAINING`, quality gate, «не гриндить соло за час перед», «FACEIT — применение, не вместо тренировок». 
- **Правила опоздания/отмены** (≤5 мин, pre-notify 30мин/24ч/1ч, перенос, штраф-обсуждение, личное не токсичность). **Минимум команды**, полная пятёрка на ключевые. **S10 pre-start** (решение первые 24ч; не эксперименты; первые 3 сессии; доиграть S9; отдых к старту; не жечь Elo перед reset). 
- **Мелкое — m6** (60–90 vs 120; 6–9ч/нед). 

### 6. Практическая ценность тренировок — **высокая**
- **Что/почему/как часто/сколько/как измерить** везде; **не одинаковые** (ролевые программы; per-map; сценарии; роли); **не вода**; конкретные упражнения; **метрики** (HS/accuracy/reset/tap/counter-strafe/prefire/first-kill/entry-win/K-D/ADR/rating/clutch/utility/flash/trade-rate/KAST-manual/scenario-win/pistol/anti-eco/AWP-economy/mid-round/match-log); **baseline + перемерять 2–4 нед в тех же условиях**. 
- **AIM_TRAINING.** aim/crosshair/counter-strafing/movement/spray/prefire/recoil/DM; §9 ролевые; §9.1 AWP; warmup; honest «нет данных» (KAST/CT-T/scoped-accuracy/retake/pistol-WR/...); «не гринд». 
- **TEAM_PRACTICE.** Execute/Retake/Trading/Crossfire/Utility/Site-Control/Rotations/Default/Mid-round/Clutch/Anti-eco/Economy + **Scrims S10** + порядок + коммуникация + измерение; anti-синергия. 
- **DEMO_REVIEW.** 5 категорий + чек-листы + приоритет + тишина + не-поиск-виноватого + шаблон + `reports/` + honest. 
- **PROFESSIONAL_STUDY.** источники демок + процесс + свой→pro + темы + реальные про-архетипы + **фильтр переносимости** + **не выдумывать** + роли. 
- **WEEKLY_PLAN.** чеклист + роли + метрики + ссылки. 
- **Конфликты `reports/`/`training/`.** **m4/m5/m6/M6**. 
- **(Мелкое)** `training/TEAM_PRACTICE` «`TEAM_ANALYTICS если создан`»/запятая; `WEEKLY_PLAN` `AIM §12`. 

### 7. Полнота документов по структуре — **см. §5-таблицу; в целом соответствует**
- **README-индекс** полный (все файлы + `FINAL_AUDIT`); правила ведения. 
- **players/NN.md: 10 разделов** (1 Общая … 10 Итоговая оценка) у всех 5. 
- **SEASON_2026_2027.md: 10 пунктов** (1…10) + «что подтверждено vs предположение» appendix + источники. 
- **TEAM_RULES.md: 12 пунктов** (1…12) + преамбула + ежемесячный пересмотр. 
- **map pool 7 карт + честность Cache/8-я** (§m7/M3/m18). 
- **strategies/ 7 × 10 разделов** (+pool/opt8 note для cbble в `TEAM_BRIEF`, Cache честность в `CACHE`). 
- **TEAM_ANALYTICS** + **reports/**. 
- **Структура папок** соответствует `README`. 
- **§19/§20/§21 + «21 раздел задачи».** **НЕПРОВЕРЯЕМО** (§6) — оригинальный текст задачи с нумерацией не в репо. По содержанию §19-стиль соответствует; §20/§21 не найдены в документации. Проверяемая часть чек-листа — соответствует. 

### 8. Корректность пула карт — **да**
- **CS2 active duty 7:** Ancient, Anubis, Cache, Dust II, Inferno, Mirage, Nuke. Источники `SOURCES` (HLTV «Cache replaces Overpass…» 22.06.2026 + Valve + Liquipedia) + FACEIT S10 Map Vote FAQ + `TEAM_MAP_POOL`. **Overpass/Train удалены из active duty**; **нет Overpass/Train/Vertigo-фиктива**; **нет стратегий на несуществующие**. CS2 «Training/Range» в `AIM_TRAINING` — встроенная тренировочная карта, **не** de_train. 
- **FACEIT optional 8-я** по community vote (Cobblestone/Train/Vertigo/Overpass; из CS2 competitive queue; до 03.12.2026; winner **не раскрыт**; optional Elo+FA; duration S10; **подтвердить**; без тактики/не active-duty). Cobblestone — не active duty, S9-8-я, приложение, n≈1/shared n=1 W, **без полной тактики**. 
- **Cache.** одна из 7; active duty с июля 2026; **новая, n=1–3, shared n=0, учить с нуля**; стратегия `CACHE` **базовая, честная** (внешние справки помечены [гипотеза], lineups в Scrims); **не выдумана**. (Конфликт **M3**; wording **m7**.) 
- **Anubis/Mirage.** core; данные подтверждают Anubis + частично Mirage; **запрос пользователя учтён** (`TEAM_MAP_POOL` §10 quote + «не урезать пул до 2»); **пул 7 не срезан**. 
- **Nuke.** деприоритет, не исключён (**m8**). 
- **Map bans** честно «точный формат не выдумываем». 

### 9. Сезон — **да**
- **9 декабря 2026, 13:00 CET** (S9→8 декабря 2026 17:00 CET) **сверено с официальными источниками** (`SOURCES`, `SEASON`, `TEAM_BRIEF`; FACEIT News 25.11.2026 + Support FAQ). **Дата задачи совпадает.** 
- **10 placements; soft Elo reset; party-Elo; Scrims; 8 новых серверов; авто-подбор; новый клиент; optional 8-я; ESEA 7.01.2027.** 
- **Нет выдуманных механик.** точный reset/формула/пороги/награды/изменения level/8-я winner **не утверждаются**; **[подтверждено] vs [предположение]**; **«не подтверждено»**; честно о `n=...`; S9 vs S10 Elo не сравнивать; Scrims no Elo; placement-guard; не откатывать перед reset; **не обещан конкретный Elo**. 
- **S10 подготовка** полная (до 8 дек/13:00 9 дек; первые 7 дней; первый месяц; сессии; контроль рейтинга; адаптация). 

### 10. Внутренние ссылки — **нет висячих `.md`; но есть устаревшие «не создано» + точечные §**
- Сканирование: **нет висячих `.md`-ссылок** (md-ссылки + backticks; исключения внешние `C:\faceit`, URL `/id/`,`/hr/`,`/uk/`, `research/FINAL_AUDIT.md`). **Роли/капитан одинаковы везде** (-Death- капитан; заместитель O7Ritex; mid-round kiron11; alecsov_ Entry; O7Ritex Anchor; bejiihiu Support+analyst; ...). 
- **Числовая согласованность** в основном; **конфликты — §3**. 
- **M6/M10** устаревшие; **m4/m5** §; **M9** ключ; **m8/m9** формулировки. 

### 11. Соответствие §19 качества и §20–21 — **см. §1**
- По содержанию соответствует; **прямая сверка с текстом §19/§20/§21 НЕПРОВЕРЯЕМО** (нет текста задачи в репо). Встроенные требования `TEAM_BRIEF` §5 + `RESEARCH_NOTES` + README правила — соблюдены (не выдумывать; нет данных; пометки; Russian; ники; не обещать Elo; секреты; источники; согласованность; полнота; стоп-краны; append-only; honest). 

### 12. Конфликты с TEAM_RULES / TEAM_STRATEGY / TEAM_ANALYTICS — **нет структурных; числовые — §3**
- Никакие правила/стратегия/метрики **не отменяются** в `training/`/`reports/`/`players/`; ссылки на canonical; «не менять зафиксированные решения». Числовые расхождения — **M1–M11 + minor**. 

### 13. Язык — **русский; ники/термины оригинально; UTF-8; без секретов**
- Весь контент **на русском**; **ники** alecsov_/bejiihiu/-Death-/O7Ritex/kiron11; **игровые термины/метрики/названия карт/турниров** оригинально (Entry/ADR/KAST/K/D/HS%/clutch/utility/flash/anchor/lurker/IGL/execute/retake/default/...; Anubis/Mirage/Ancient/Dust II/Inferno/Nuke/Cache/Cobblestone; FACEIT/ESEA/Scrims...). `kron11` — помеченная опечатка. 
- **UTF-8** валиден; мусор/`?` в выводе консоли — **артефакт рендеринга PowerShell/Windows**, не порча; проектное правило `windows-encoding` (не PowerShell-текст; `read`/`write`/`edit`; Node `fs` UTF-8). 
- **Секреты не печатаются/не хранятся**; `FACEIT_API_KEY` env `<secret>`; Steam ID/player_id в raw — «не выводить»; API key не в research; `SOURCES` §security. 
- **Мелкое:** `analyze_players.js` валидный UTF-8 (проверено strict-декодером); mojibake только рендеринг консоли; пишет UTF-8; использует Bun `import.meta.dir`. 

---

## 5. Таблица структуры

| Артефакт | Требование | Статус | Находки |
|---|---|---|---|
| `README.md` | индекс всех файлов; правила; no dangling | ✅ (все + FINAL_AUDIT) | M6 (устаревшие note? нет в README; но README §… ok) |
| `TEAM_OVERVIEW.md` | 13 секций; центральный | ✅ | M2 (avg Elo); m9/m15; m8 |
| `players/*.md` ×5 | **10 разделов** | ✅ 5×10 | **M7** (bejiihiu); M8 (kiron11); m11/m17; честность |
| `TEAM_ROLES.md` | роли+замены+эволюция | ✅ | M8; ... |
| `TEAM_CAPTAIN.md` | 5 капитанов; scorecard; 30д; тест | ✅ | m9 |
| `TEAM_COMPATIBILITY.md` | стили+пары+shared+maps | ✅ | M1; M3/M4 (reports, not here) |
| `TEAM_STRATEGY.md` | Elo-стратегия; этапы; KPI | ✅ | M2; m5; m8 |
| `TEAM_TRAINING.md` + `training/*` | individual+team+demo; частота/длительность/метрика | ✅ | M6; m4; M1(copy) |
| `TEAM_SCHEDULE.md` | неделя; короткий/расширенный; отдых; учёба | ✅ | m6 |
| `TEAM_MAP_POOL.md` + `strategies/*` | pool7+Cache/8th; per-map; notes | ✅ | M3(нет, тут ok); m7; m8 |
| `TEAM_RULES.md` | **12 пунктов**; comms; toxic; discipline; conflicts | ✅ | — |
| `TEAM_ANALYTICS.md` | метрики; baseline; стоп-краны; no-data; append-only | ✅ | M3; M5; M1; m1/m3/m12/m13; `kron11` flagged |
| `SEASON_2026_2027.md` | **10 пунктов**; S10; confirmed vs assumption | ✅ | m7; m18; M6(wording) |
| `reports/*` | каденция; шаблоны; append-only; no-data | ✅ (шаблоны + baselines) | **M3/M4/M5**; M1; M6; m1; `kron11` flagged |
| `research/*` | метод; sources; limits; notes | ✅ | **M1/M2/M6/M9/M10**; m3/m16/m17 |
| `research/raw/*` | первоисточники (исключены из аудита) | ✅ (сверка) | — |
| `strategies/CACHE` + `TEAM_MAP_POOL` | Cache честность | ✅ | M3(конфликт в reports); m7 |
| **§19/§20/§21 + «21 раздел задачи»** | соответствие требованиям | **по содержанию ✅; прямо НЕПРОВЕРЯЕМО** | см. §6 |

---

## 6. Список НЕПРОВЕРЯЕМОГО

- **Оригинальный текст задачи §1–§21 (включая §19 качества, §20–21)** не находится в `team-management/`; `grep §19/§20/§21` пуст. **Прямая сверка §19/§20/§21 и полный «21 раздел» невозможны.** Соответствие проверено по встроенным требованиям (`TEAM_BRIEF` §5, `RESEARCH_NOTES`, README). 
- **Неизмеримое FACEIT API v4 / нет данных** (честно помечено): **KAST**; **CT/T-сплит**; **retake**; **majority/minority**; **trade kills/deaths**; **pistol WR**; **flash-assists**; **peak Elo**; **Elo-per-match + diff** (`n/a*`); **R2O/S2O**; **IGL-scorecard**; **качество info/calls/mid-round/коммуникация/лидерство**; **role discipline/mental**; **доступность/schedule/timezone/fatigue**; **полная экономика** (force/full/eco/save/buy-success; money patch 14193+; `agg.trade_proxy —`); **round-by-round**; **clutch context**; **FACEIT официальный Rating** (есть только **Rating proxy**); **`Rating` raw vs fallback**; **`agg.rating_proxy` vs per-match**; **FACEIT `segments`** (не сохранены; per-map пересчитано); **raw API responses** (не сохранены); **`EntityNotFound`** демка (1 общая, парсинг упал, артефакт не сохранён, не воспроизведено); **deep demo**; **S10 после 9.12.2026**; **soft-reset числа/формула**; **точная 8-я карта winner**; **полный список 8 серверов поштучно**; **S10-исходы**; **kill participation = KAST?** (proxy ≠ KAST); **ESEA-настройки League Pass**; **pro-демки/турниры/цитаты** (не используются); **актуальность pro-составов** («свежие демки смотреть»); **`C:\faceit` внутренности** (CLI вне `team-management/`, сверено по docs в `SOURCES`, не перечитано исходниками в этом аудите); **`docs.faceit.com`/`open.faceit.com` deep-paths**; **FACEIT News 403 / Liquipedia 403 / vote page 403**; **8-я-карта S10 optional** детали; **8-я карта Cobblestone-tactics**; **per-map `4+` фильтр скрывает n=1–3**; **малые выборки** (Cache/Cobblestone/Nuke/Ancient/Inferno/pairs/clutch); **S9→S10** переносимость. 
- **Официальные источники карт/S10** в репо процитированы с датой доступа 04.12.2026; **внешняя перепроверка в интернете в этом аудите не выполнялась** (аудит — по документации + первоисточникам репо); статус «подтверждено/предположение/не подтверждено» сохранён. 
- **Орфография/типографика** посимвольно не проверялись; проверена **UTF-8-валидность** и отсутствие порчи (мусор в выводе — только рендеринг). 
- **`C:\faceit`** (CLI, `notes.md`, `src/`, `README`, **ключ**) — внешний инструмент; не входит в `team-management/`; сверено по ссылкам `SOURCES`. 

---

## 7. Что исправить (приоритет)

1. **M2** — avg Elo **~871 → ~851** везде (canonical `research/raw/current_profiles.csv`/`summary.json` + `TEAM_ANALYTICS` baseline). 
2. **M1** — **4-stack** `TEAM_BRIEF`/`training`/`reports` → **4W-4L n=8 50%**; убрать «37,5»; оставить только историческую пометку конфликта. 
3. **M3** — shared **Cache n=0**, не «100 n=1». 4. **M4** — shared **Nuke n=2 WR=50%**, не «37,5». 5. **M5** — pistol Σ **~11,9**, не «~10,9». 
6. **M7** — bejiihiu: **kiron11 util-max 89,9 / assists-max 5,42**; bejiihiu **флеш-лидер 5,21**. 
7. **M6** — убрать устаревшие «X не создан / файла нет / папка пуста / если создан / данглинг». 
8. **M8** — kiron11 **~1,8x** (+~2,4x 3-й) единообразно. 
9. **M9** — `summary.json.shared` → `sharedMatches`. 
10. **M10** — `DERIVED §7` **n≥3 (n=31)**, не «5-stack». 
11. **minor** — m1 team-delta range; m2 combined ADR/K-D; m3 SD/CV; **m4 `AIM §12`**; m5 §2-списки; **m6 schedule max**; **m7 Cache 7+Cache**; **m8 Nuke убрать→деприоритет**; m9 §8.6; m11 multi-kills scope; m12 flash-success scope; m13 KP vs KAST; m16/m17 AWP/entry scope; m19. 

---

## ПРОВЕРЕНО

- Полный список прочитанных файлов — §0. 
- Каждая **цифра** в `DERIVED_STATS` §1–§8, `TEAM_BRIEF` §2, `TEAM_ANALYTICS` baseline/team, `research/raw/PLAYER_METRICS`, `COMPACT_SUMMARY`, per-player профили, `reports/*` baselines **сверена** с `research/raw/summary.json` + первоисточниками. 
- **Независимый recompute** (Node): per-player + stability + z + per-map + multi-kill; **uuid-join shared** (47/3/8/20/16; pairs; shared-map n=47 & n=31; recompute 50%/31.6%/...); avg Elo=**851,2**; avg K-D=**1,094**; avg ADR=**82,43**; Σpistol=**11,90**; Σutil=**222,4**; Σflash=**24,2**; kiron11 util=**1,84x/2,37x**; flash-success; kill-participation; `aggregates` совпадают. 
- **Ранее найденные расхождения** (4-stack; kiron11 «2,4x»; raw-vs-brief entry/clutch) **подтверждены** (§2). 
- **Роли/капитан** согласованы (TEAM_BRIEF§3 ↔ TEAM_ROLES ↔ TEAM_CAPTAIN ↔ TEAM_RULES ↔ players ↔ reports ↔ training); -Death- **не по Elo**; испытательный срок; все 5. 
- **Anti-синергия alecsov_↔kiron11** (n=19, 31,6%) + митигация; лучшие пары. 
- **Карты:** 7 active duty; Cache; 8-я optional; нет фиктива; Cobblestone; Anubis/Mirage; запрос пользователя; 7×10-секций. 
- **Сезон:** 9.12.2026 13:00 CET; S9 8.12.2026 17:00 CET; 10 placements; soft reset; Scrims; servers; auto; client; optional 8-я; ESEA 7.01.2027; confirmed vs assumption; нет выдуманных механик; нет выдуманного Elo. 
- **Расписание** + **тренировки** + **аналитика** + **отчёты** + **правила** — структура и содержание. 
- **Ссылки:** нет висячих `.md` (scan). **M6/M10** устаревшие. 
- **Язык/UTF-8/секреты.** 
- **Не изменён** ни один исходный файл `team-management/` (кроме создания этого `research/FINAL_AUDIT.md`). Временные скрипты/артефакты — в `C:\Users\bejii\AppData\Local\Temp\opencode\audit\`, не в репо. 

## НАХОДКИ

- **Blocker:** **нет**. 
- **Major:** **M1** 4-stack 50% vs 37,5%; **M2** avg Elo ~871→~851,2; **M3** shared Cache n=1→n=0; **M4** shared Nuke 37,5→50; **M5** pistol Σ~10,9→~11,9; **M6** устаревшие «X не создан/файла нет/папка пуста/данглинг/если создан»; **M7** bejiihiu «максимумы» util/assists vs kiron11; **M8** kiron11 «2,4x» противоречие; **M9** `shared`→`sharedMatches`; **M10** `DERIVED §7` n≥3≠«5-stack». 
- **Minor:** m1–m20 (team-delta range; combined ADR/K-D; Rating SD vs CV; `AIM §12`; `TEAM_STRATEGY §2.x`; schedule max; Cache 7+Cache; Nuke «убрать»; §8.6 «капитан не назначен»; `kron11` flagged; multi-kills last20 artifact; flash-success scope; KP-vs-KAST; AWP-share scope; entry/clutch scope; ...; +melkiy). 
- Полные детали + файл/severity/что-не-так/что-исправить — §3. 

## НЕПРОВЕРЯЕМОЕ

- См. §6. Ключевое: **§19/§20/§21 + «21 раздел задачи» (текст задачи не в репо)**; **FACEIT-недоступные метрики** (KAST/CT-T/retake/trade/pistol-WR/flash-assists/peak-Elo/Elo-per-match/R2O-S2O/IGL/коммуникация/доступность/экономика-full/round-by-round/segments/raw-API/Rating-raw-vs-fallback/`EntityNotFound`); **8-я карта winner**; **soft-reset числа**; **S10-after**; **C:\faceit внутренности**; **pro-демки/турниры/актуальность pro**; **внешняя перепроверка источников в интернете в этом аудите**; **посимвольная орфография**. 

## Итоговый вердикт

**Документация `team-management/` (кроме `research/raw/`) условно соответствует требованиям: без blocker'ов; сильная, честная, хорошо структурированная; вся значимая статистика прослеживается и воспроизводится независимым пересчётом; роли/капитан/карты/сезон/расписание/тренировки/аналитика/правила логичны и согласованы.** Требуется **точечная правка** найденного: **10 major** + **минорные** (§3, §7). Самые существенные: **M2** (avg Elo ~871→851,2), **M1** (4-stack 50% vs 37,5%), **M7** (bejiihiu ложные «максимумы» utility/assists), **M3/M4/M5** (shared Cache/Nuke + pistol Σ), **M6** (устаревшие «X не создан»), **M8** (kiron11 «2,4x»), **M9/M10** (`sharedMatches` + §7-scope). После правки + **повторного `DERIVED_STATS`/`TEAM_BRIEF`** и **re-scan ссылок** можно считать комплект готовым. **§19/§20/§21** формально **не сверяемо** (текст задачи вне репо). 


---

## 8. Применённые исправления (после аудита)

Координатор применил точечные правки, не меняя структуру и не добавляя выдуманных данных:

- **M1** 4-stack → **4W-4L n=8 50%** в TEAM_BRIEF, TEAM_OVERVIEW, TEAM_COMPATIBILITY, TEAM_STRATEGY, TEAM_ANALYTICS, 	raining/*, eports/*; убраны «37,5%»/«конфл.».
- **M2** средний Elo пятёрки **~851** (=4256/5); спред 165 сохранён.
- **M3** shared **Cache n=0** (не «100 n=1»); отдельно cbble shared n=1 W.
- **M4** shared **Nuke n=2 WR=50%** (не «37,5»); вне n≥3 подвыборки.
- **M5** командный pistol Σ **~11,9** (не «~10,9»); per-player сохранены.
- **M6** устаревшие «X не создан/файла нет/папка пуста/создаётся отдельно/если создан/данглинг» удалены; ссылки указывают на существующие esearch/DATA_LIMITATIONS.md, 	raining/*, eports/, TEAM_ANALYTICS.md.
- **M7** players/bejiihiu.md: **flash-лидер 5,21**; util 36,9; assists 4,90; **kiron11-макс util 89,9 / assists 5,42**; внутренние противоречия сняты.
- **M8** kiron11 «2,4x» → canonical **~1,8x от второго (-Death- 48,9)** (+ ~2,4x от третьего O7Ritex 38,0); снята путаница.
- **M9** summary.json.shared → **summary.json.sharedMatches**; pairs-only-16 уточнено; внутренний shared в коде ≠ выход.
- **M10** DERIVED §7 → **shared n≥3 (n=31; 3+4+5-stack; без pairs-only-16)**, не «только 5-stack».
- **m1** team-delta **−0,18..+0,14**; правильные per-player дельты.
- **m2** combined K/D ~1,09; ADR ~82,4; «85,4» = личный -Death-.
- **m3** Rating **SD ~0,34–0,39** vs **CV 0,32–0,38** разделены; K/D-σ ~0,44–0,58 отдельно.
- **m4/m5** §-ссылки AIM §11, TEAM_STRATEGY §2 п.N.
- **m6** расписание синхронизировано: короткий ~45; расширенный ≤120; базовый 60–90; 3–4×/нед.
- **m7** **Cache уже в 7 active duty**; убран двойной «+Cache»; optional 8-я отдельно.
- **m8** Nuke — **деприоритет, не исключение из пула**.
- **m9** TEAM_OVERVIEW §8.6 про капитана синхронизировано (назначен, испытательный срок 30 дней).
- **m17** -Death- AWP share: last20 **39,1%** vs all-100 **~36%** — указана база.

**Повторные проверки после правок:** висячие .md-ссылки — **0**; невалидный UTF-8 — **0**; mojibake — **0**; «~871»/«37,5»-в-контексте-4-stack/«не создан» — **не осталось** (кроме исторических пометок в этом отчёте и RESEARCH_NOTES); числа перепроверены скриптом поверх summary.json. Сам esearch/raw/ не изменялся.

**Остаток (честно, не блокеры):** формальная сверка §19/§20/§21 невозможна (текст задачи вне репо); метрики FACEIT-недоступные; Rating — proxy; малые n; raw-API/segments не сохранены; EntityNotFound на одной демке; 8-я карта S10/soft-reset-числа; pro-демки/актуальность pro — **нет данных**.
