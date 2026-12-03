# AIM TRAINING — индивидуальная отработка аима

> Русский, термины в оригинале. Пометки: **[факт]** / **[расчёт]** / **[гипотеза]** / **[рекомендация]**.
> Команда: FACEIT EU lvl 2–4, Elo 746–911, 100 последних матчей/игрок, срез 03.12.2026 (`research/TEAM_BRIEF.md`, `research/DERIVED_STATS.md`). **Не** про-сэмпл; чего нет — «нет данных».
> Индивидуальный слот **отдельно** от командного (`SEASON_2026_2027.md` §8); качество важнее количества; не гриндить на тильте (`TEAM_RULES.md` §10).

---

## 0. Принципы

1. **Короткие фокусные сессии** 15–25 мин; заканчивать на пике; усталость/тильт ухудшают fine motor control. [рекомендация]
2. **Всё измеряется.** Метрики: **HS%**, **accuracy/spread**, **recoil reset**, **tap consistency**, **K/D в DM**, **TTK**, **counter-strafe success**, **prefire conversion**. Свой baseline, не про-цифры. [рекомендация]
3. **Привязка к роли.** alecsov_ (Entry) — реакция + tap под первый контакт; -Death- (AWP+IGL) — sniper + rifle-разминка; kiron11 (Lurker/Closer) — спрей + clutch-aim; O7Ritex (Anchor) — prefire + точность в холде; bejiihiu (Support) — placement + pre-aim, не дуэли. [факт роли + рекомендация]
4. **Карта важнее бота.** 7 карт active duty (Ancient, Anubis, Cache, Dust II, Inferno, Mirage, Nuke; `TEAM_MAP_POOL.md`); приоритет Anubis, Mirage, Dust2, Ancient; Cache с нуля; Nuke деприоритет. [факт]
5. **Warmup 10–15 мин** перед командной сессией/матчем; **не гриндить соло за час перед ключевой сессией**. [рекомендация]

---

## 1. Aim (общая точность)

**Что.** Попадание в голову; сначала **tap**, потом спрей; цель в стоящем, затем движущемся; чувствительность/crosshair **не менять** в процессе. [рекомендация + факт механики]
**Почему.** Разные базовые цифры: HS% 37,5%→52%; ADR 73,6→91,5. [факт] Цель — свой рост. alecsov_ в спаде (last10 0,93 vs 1,07; WR last20 35%) [факт] — стабилизация, не агрессия. O7Ritex — стабильность, не аим (HS 52%; 36% «плохих») [факт].
**Длительность** 10–15 мин. **Частота** ежедневно в warmup + слот 3–4×/нед. **Метрика** HS%, accuracy, K/D, TTK в DM; до/после 2–4 нед. **Как отработать.** Серии по 10 попаданий; старт→стоп→выстрел; свой sensitivity.

## 2. Crosshair Placement

**Что.** Crosshair на уровне головы, в «default» куда враг скорее появится; не висит в небе/полу; pre-aim по коридорам; после фрага возвращать в безопасный default. [рекомендация + факт механики]
**Почему.** Меньше угол до выстрела, ниже TTK, выше HS%. CT/T-сплит и позиционные метрики из API — нет данных [факт]; отрабатываем отдельно.
**Длительность** 10+5 мин. **Частота** ежедневно + карта-специфика 2×/нед. **Метрика** TTK; доля без корректирующего 2-го выстрела; HS%. **Как.** Default-углы на наших картах; «враг из A или B»; не сводить crosshair с коридора.
**Примеры.** alecsov_ pre-aim в точку вскрытия; kiron11 crosshair на фланг; O7Ritex высота в холде; -Death- AWP-линия (§9); bejiihiu pre-aim под trade, не дуэль.

## 3. Counter-strafing

**Что.** Обнулить скорость перед выстрелом: отпустить/контрход (W→S, A→D); не стрелять на бегу. [факт механики + рекомендация]
**Почему.** В движении spread растёт; counter-strafing возвращает точность первого выстрела. База и для tap, и для спрея.
**Длительность** 10–15 мин. **Частота** ежедневно + блок 2×/нед. **Метрика** counter-strafe success; accuracy в движении vs стоя; «первый выстрел — попадание». **Как.** Движение→стоп→выстрел; peek с контрходом; мерить до/после.

## 4. Movement

**Что.** Перемещение под прицел: strafe, peek, pre-aim в движении, отход, ретрит, counter-strafing (§3). Bunny hop **не** базовая задача. [рекомендация]
**Почему.** Movement не заменяет aim, но задаёт доступную точность. Нет данных из API [факт]. alecsov_ после 1-го килла **не срываться на фланг без колла**; kiron11 не терять состояние, не пересекаться с alecsov_ [факт роль]; **anti-синергия alecsov_↔kiron11 31,6% WR n=19** [расчёт].
**Длительность** 10–15 мин. **Частота** 2–3×/нед + лёгкий warmup. **Метрика** accuracy в движении; deaths-on-movement; counter-strafe success. **Как.** Сценарии peek/ретрит; не «набегаться».

## 5. Spray Control

**Что.** Spray pattern основных рифлов: **AK-47**, **M4A4**, **M4A1-S**, **Galil AR**, **FAMAS**, **SG 553**, **AUG**; **recoil reset**; знать, где **tap**, а где спрей. [факт механики + рекомендация]
**Почему.** Выше ADR/устойчивость. kiron11 (util 89,9) — спрей + clutch; bejiihiu (ADR 73,6 минимум) — роль support, спрей не основной; -Death- rifle-разминка вторична. [факт]
**Длительность** 15–20 мин. **Частота** 2–3×/нед + короткий warmup. **Метрика** recoil reset rate; убийства в первой серии; accuracy на дистанции; ADR. **Как.** Паттерн на стене/range; 10/15/20м; reset-дрилл; перенос в DM/scrims.
**Кому приоритет.** kiron11, alecsov_, -Death-, O7Ritex; bejiihiu — минимальный.

## 6. Prefire

**Что.** Отработка углов/prefire-позиций; выстрелить раньше/одновременно с появлением врага. [рекомендация + факт механики]
**Почему.** Конвертируется в first blood + info. alecsov_ first kills 3,2; entry win 57,4% (максимумы) [факт]; O7Ritex anchor; kiron11 фланг; -Death- AWP. Приоритет Anubis/Mirage; Ancient-работа; Cache с нуля; Nuke деприоритет [факт].
**Длительность** 10–15 мин. **Частота** 2–3×/нед + карта. **Метрика** prefire conversion; first kills; entry win% (alecsov_ ≥55% за 30+ матчей `TEAM_ROLES.md`). **Как.** Prefire-позиция + повторное появление врага; prefire vs react.

## 7. Recoil (детально)

**Что.** «Выучить паттерн» (§5) + микро-контроль/ведение; **recoil reset** вовремя; не «дожимать». [факт механики + рекомендация]
**Почему.** Recoil reset + точность первой серии = устойчивый ADR; другая мышца/тайминг, своя метрика.
**Длительность** 10–15 мин. **Частота** 2×/нед + warmup. **Метрика** recoil reset rate; accuracy во 2-й/3-й серии; recoil reset + tap consistency. **Как.** Паттерн + reset-дрилл; до/после.

## 8. Deathmatch

**Что.** Реальные CS2 DM (официальный DM, FACEIT DM, DM в scrims); сценарии; DM как **измеритель** baseline, не замена команды. [рекомендация + факт механики]
**Почему.** Ключевой факт: команда хуже соло (5-stack 2–1 n=3; 4-stack 50%; 3-stack 45%; alecsov_ 1.06 vs 1.24; kiron11 1.04 vs 1.12) [расчёт/факт]. DM поднимает индивидуальный пол, но командный разрыв решается в `TEAM_PRACTICE.md`. DM **не гринд** (`TEAM_RULES.md` §10).
**Длительность** 15–20 мин. **Частота** 2–3×/нед. **Метрика** K/D, accuracy, HS%, TTK, recoil reset; до/после; **не** как Elo/команда. **Как.** Официальный DM; FACEIT DM; DM с правилами (только tap/рифл/retake); цифры.

---

## 9. Ролевые программы (не одинаковые для всех; срез 03.12.2026 [факт])

**alecsov_ — Entry.** K/D 1,22; ADR 91,5; entry att 5,45; win 57,4%; first kills 3,2; HS 45%; 15% «плохих»; спад last10 0,93; **utility 8,8 минимум** (не aim). → Counter-strafing + Prefire + tap + reaction; контроль остатков; стабилизация. 15 мин + слот 2–3×/нед. Метрика entry win%, HS%, counter-strafe, rating last10. **Anti-синергия** с kiron11. 
**-Death- — AWP+IGL+Капитан.** AWP kills 6,36; K/D 1,15; ADR 85,4; 753 матча; last10 1,09; **нагрузка AWP+IGL** [гипотеза]; регулярность. → **AWP-блок** (§9.1) + короткая rifle-разминка; не перегружать; делегировать mid-round kiron11. Метрика AWP kills, AWP-accuracy (если видно; иначе нет данных), rating. CT/T/KAST/scoped-accuracy из API — **нет данных**. 
**kiron11 — Lurker/Closer+co-IGL+mid-round.** Elo 911; util 89,9; assists 5,42; ADR 86,4; clutch 31,5%; **flashes 1,96 минимум**; WR при top-frag 38,5%; last10 0,96. → спрей + clutch-aim + tap; не распыляться. Метрика recoil reset, HS%, clutch, K/D. Flashes — отдельная командная метрика. Anti-синергия. 
**O7Ritex — Anchor/Support.** HS 52% макс; pistol kills 3,07; clutch 30,7%; **ADR 75,2 минимум; 36% «плохих»**; last10 0,99; не тильт. → prefire + holding accuracy + tap + pistol; **не агрессия**; стабильность. Короткий aim-блок. Метрика HS%, prefire, pistol, accuracy в холде, снижение «плохих». Не entry. Пара с -Death-. 
**bejiihiu — Support+Аналитик.** util 36,9; flashes 5,21; assists 4,9; 708 матчей; **ADR 73,6 минимум; HS 37,5%; first kills 1,4; entry win 45,3%; 33% «плохих»; rating 0,97**. → crosshair + pre-aim + trade-timing; **не выигрывать дуэли**; минимальный aim-блок; основной вклад utility+trade+info (`TEAM_PRACTICE.md`, `DEMO_REVIEW.md`). Метрика placement/trade; не мерить как entry; не гриндить слот за счёт аналитики. 

### 9.1 AWP-тренировка (-Death- + вторичный O7Ritex)

**Кто.** -Death-; вторичный AWP O7Ritex (2,91; не рифлеры в ключевые без договора `TEAM_RULES.md` §2; не давить -Death-). [факт]
**Что.** Стабильность перед выстрелом; scope-контроль; угол/высота; no-scope осознанно; тайминг peek; **swap** на рифл; позиционирование; **AWP-экономика** (`TEAM_PRACTICE.md`). [рекомендация + факт механики]
**Длительность** 15–20 мин. **Частота** 2–3×/нед -Death-; короткий O7Ritex. **Метрика** AWP kills; scoped-accuracy (если в демке; иначе нет данных); позиционные потери; swap. **Как.** На наших AWP-позициях; «держать→сбить→отойти»; не перекрывать alecsov_/kiron11; не перегружать -Death-. 

---

## 10. Реальные карты / workshop (только известные типы, без выдуманных названий)

Точные workshop ID **не выдумываем**; проверять Steam Workshop CS2. [ограничение]
- **Встроенный CS2 Training / Range.** [факт-тип]
- **Aim-trainer workshop-карты** — известный тип `aim_botz`, `aim_map`, `aim_training`, arena-style; названия модов смотреть в Workshop. [факт-тип + ограничение]
- **CS2 Deathmatch** (офиц.) + **FACEIT Deathmatch.** [факт]
- **Movement/BHOP/surf workshop** — тип; не базовый. [факт-тип]
- **Наши 7 карт active duty** для prefire/placement/Counter-strafing-в-игре + scrims (§0.4). [факт]
**Карта→тема.** Anubis/Mirage prefire+placement; Dust2 placement+spray; Ancient prefire (работа); Cache с нуля; Nuke минимум. 

---

## 11. Интеграция с программой

1. **Warmup 10–15 мин:** 2 placement → 3 counter-strafing → 3 spray/reset → 2 prefire → 2 tap. Не гриндить соло за час. 
2. **Индивидуальный слот** отдельно от командного; по роли §9; не во время команды. 
3. **3–4 командные сессии/нед + scrims + разбор + слот; отдых; не тильт; «3 ошибки»** (`TEAM_RULES.md` §10; `SEASON_2026_2027.md` §8). 
4. **Scrims Season 10** — аим в контексте + метрики (`TEAM_PRACTICE.md`). 
5. **Не путать слои.** Aim (HS%, accuracy, reset, tap) ≠ команда (trade/utility/entry/clutch/economy); support bejiihiu не как entry; -Death- не только AWPer. 
6. **Ссылки.** `TEAM_PRACTICE.md`, `DEMO_REVIEW.md`, `PROFESSIONAL_STUDY.md`, `WEEKLY_PLAN.md`, `TEAM_ROLES.md`, `TEAM_RULES.md`, `TEAM_MAP_POOL.md`, `strategies/`, `SEASON_2026_2027.md`, `research/`. 

---

## Как измерить прогресс

Baseline до старта; перемерять каждые 2–4 нед в **тех же условиях** (sens, карта, режим):

- **HS%**; **accuracy/spread**; **recoil reset rate**; **tap consistency**; **counter-strafe success**; **prefire conversion**; **first kills/entry win%**; **K/D, ADR, rating proxy** в DM и матчах; DM-прогресс **не** как командный. 
- Ролевые цели `TEAM_ROLES.md`. 
- **Не измерить из FACEIT API [факт]:** KAST, CT/T-сплит, scoped-accuracy, retake/majority-minority, качество mid-round, peak Elo. Мерить в scrims/демке вручную или «нет данных». Не обещать конкретный Elo. 

*Источники: `research/TEAM_BRIEF.md`, `research/DERIVED_STATS.md`, `TEAM_RULES.md`, `TEAM_ROLES.md`, `TEAM_CAPTAIN.md`, `TEAM_MAP_POOL.md`, `SEASON_2026_2027.md`, `strategies/`, `training/*`. Не выдумываем; отсутствующие данные помечены.*
