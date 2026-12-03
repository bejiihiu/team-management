# TEAM PRACTICE — командная отработка

> Русский, термины в оригинале. Пометки: **[факт]** / **[расчёт]** / **[гипотеза]** / **[рекомендация]**.
> Команда FACEIT EU lvl 2–4, Elo 746–911, срез 03.12.2026, 100 матчей/игрок. **Ключевой факт:** в совместных матчах команда хуже соло (5-stack 2–1 n=3; 4-stack 50% n=8; 3-stack 45% n=20; alecsov_ 1.06 vs 1.24; kiron11 1.04 vs 1.12; O7Ritex 1.10 vs 0.96; bejiihiu 0.92 vs 0.99; -Death- 1.16 vs 1.11 наоборот) [расчёт/факт]. Цель — закрыть разрыв системой ролей, не «гриндить больше» (`TEAM_RULES.md`, `TEAM_ROLES.md`).
> **Не превращать в гринд.** Качество важнее количества; отдых; не тильт; «правило 3 ошибок»; Scrims без Elo по качеству (`TEAM_RULES.md` §10; `SEASON_2026_2027.md` §8–9).

---

## Раскладка ролей (для всех сценариев)

- **-Death-** Main AWPer+IGL+Капитан: план, economy, mid-round общий, AWP, своя утилита, делегирование. **Нагрузка AWP+IGL** — делегировать mid-round kiron11. [факт + гипотеза]
- **alecsov_** Entry: первый контакт после утилиты, info, trade, **не на фланг без колла**, **utility 8,8 минимум** (поднимать). [факт]
- **kiron11** Lurker/Closer+co-IGL+**mid-round**; поздняя игра, post-plant, trade-окно, **flashes 1,96 минимум** (флешить тиммейтов). [факт]
- **O7Ritex** Anchor(B)/Support T; соло-холд, пистолеты, retake, clutch, info; **ADR 75,2 минимум; 36% «плохих»**. [факт]
- **bejiihiu** Support(flash/smoke)+Аналитик; **низкий ADR/entry → не перегружать**, не IGL. [факт]

**Anti-синергия alecsov_↔kiron11** (31,6% WR n=19; не одна точка/задача; разнести зоны) [расчёт]. **Лучшие связки:** -Death-+O7Ritex 66,7% n=9; alecsov_+-Death- 71,4% n=7; -Death-+kiron11 58,3% n=12; bejiihiu+O7Ritex 61,5% n=13 [расчёт]. Один игрок — одна зона/задача (`TEAM_RULES.md` §2). 
**Базовый пример (T-execute на A, `TEAM_ROLES.md` §6):** -Death- AWP-mid+колл+утилита; alecsov_ entry; bejiihiu flash+smoke; kiron11 lurk/post-plant; O7Ritex support/фланг. Не жёстко каждый раунд.

---

## Формат тренировок

1. **Сценарий на одну вещь** + повторы, не «играть раунды». 2. **Сброс** между повторами; фиксированный старт. 3. **Два режима:** scenario-дрилл (N повторов, мерить) + full-round scrim (перенос). 4. **Измерение** + запись; **FACEIT API не даёт KAST, CT/T-сплит, retake, majority/minority** [факт] — в scrims вручную. 5. **Один приоритет**; не список из 20; **не поиск виноватого**. 6. **Не гринд.**
**Карты.** Core Anubis, Mirage; Dust2 2-й; работа Ancient, Inferno, Cache; Nuke деприоритет; 7 active duty; Cobblestone — примечание S9. `TEAM_MAP_POOL.md`, `strategies/`. [факт]

---

## 1. Execute
**Что.** Согласованный execute: utility-тайминги, smokes/flash/molotov, entry-порядок, support/lurker, fake vs full, колл `Execute <название>`. **Почему.** Конвертирует info+utility в first blood/сайт; utility без плана «тратится». **Роли.** -Death- колл; alecsov_ entry; bejiihiu flash+smoke; kiron11 post-plant; O7Ritex support; anti-синергия. **Длит.** 30–45 мин. **Частота** 1×/нед + scrims. **Метрика** Site-take%, first blood%, utility-тайминг (демка), выжившие, scenario win%. **Как.** Карта/сайт; фиксированный набор; N повторов; fake; разбор.

## 2. Retake
**Что.** Retake: info (кто/где/planted), utility под зачистку, позиции, контроль углов, `Retake <зона>`, O7Ritex. **Почему.** Конвертить проигранный execute; **retake-метрики не в API** [факт]. **Роли.** O7Ritex; kiron11 post-plant+info; -Death-; не всем без колла; trade. **Длит.** 25–40 мин. **Частота** 1–2×/нед + scrims. **Метрика** Retake win%, info speed, utility, выжившие. **Как.** Сайт плачен + N врагов; N повторов; варианты plant; рандом.

## 3. Teamplay / Trading
**Что.** Trade-дисциплина: трейд в радиусе после смерти тиммейта (если не договорённое опоздание); `Trade me/Traded`; не геройство; не уйти без колла; trade-окно kiron11. **Почему.** Закрывает команда-vs-соло. **Роли.** alecsov_ трейд; kiron11 удержать окно; bejiihiu; O7Ritex; -Death- AWP не мешать. **Длит.** 20–30 мин. **Частота** каждый scrim + блок. **Метрика** **trade rate**; **traded deaths**; **KAST** (ручной; API нет); выжившие пары. **Как.** Сценарий «входящий в точку»; радиус; N; договорённость.

## 4. Crossfire
**Что.** 2+ держат углы на точку; не одна линия; подстраховка; `Watch flank`. **Почему.** Убивает/давит без супер-аима; закрывает anti-синергию. **Роли.** O7Ritex anchor+фланг; kiron11 фланг; alecsov_ entry+подстраховка; -Death- mid. **Длит.** 20–30 мин. **Частота** 1×/нед + scrims. **Метрика** доля под crossfire; kills; выжившие; scenario win%. **Как.** Пара/тройка; враг входит; N; фейк. **Не** alecsov_+kiron11 в crossfire на одну точку.

## 5. Utility Coordination
**Что.** Согласованные слоты; не тратить своё при закрытом командном слоте; `Flash incoming`, `Smoke`, `Molotov`, `Utility out`; не бросать без плана. **Почему.** Utility — часть роли. Цифры: kiron11 89,9 util + **1,96 flash минимум**; -Death- 48,9 + 8,70; alecsov_ **8,8 минимум** + 3,25; bejiihiu 36,9 + 5,21; O7Ritex 38,0 + 5,12 [факт].
**Роли/проблемы.** **kiron11:** минимум flashes → **флешить тиммейтов**; свои слоты; post-plant. **alecsov_:** минимум 8,8 → **хотя бы smoke+flash**; вызывать утилиту. **-Death-:** своя под план; не перегружать; делегировать; не тратить при закрытом. **bejiihiu:** flash под alecsov_/kiron11; смоки; support. **O7Ritex:** под холд. 
**Длит.** 30–45 мин. **Частота** 1–2×/нед + scrims. **Метрика** тайминг; **utility dmg**; **flash + flashed teammates**; не дублирование; `Utility out`. **Как.** Набор; N; без дублей; проверка kiron11 flashes / alecsov_ utility.

## 6. Site Control
**Что.** Держать сайт: anchor, info с дальних, контроль входов, не без прикрытия, post-plant, `Holding`, `One <зона>`. **Почему.** База retake/экономики; O7Ritex; **данные по сайтам/ретейку не в API** [факт]. **Роли.** O7Ritex; kiron11 post-plant; -Death- AWP; не распыляться. **Длит.** 20–30 мин. **Частота** 1×/нед + scrims. **Метрика** Site retention; info; retake; выжившие. **Как.** На сайте; атака; N; варианты. **Post-plant** отдельно.

## 7. Rotations
**Что.** Кто/куда/когда; `Rotating`, `Watch back`, `Late`, не уходить без колла; co-IGL kiron11 + капитан. **Почему.** Неверные rotations = потеря сайтов/трейда; **rotation-метрики не в API** [факт]. **Роли.** kiron11 по флангам + окно; -Death-; alecsov_ не на фланг без колла; O7Ritex. **Длит.** 25–35 мин. **Частота** 1×/нед + scrims. **Метрика** потерянные сайты; корректность (демка); trade; scenario win%. **Как.** «Контакт фланг — ротировать/держать?»; N; коллы.

## 8. Default
**Что.** Разведка, контроль, safe, info, подготовка execute, не «наугад»; T-default + CT-setup `strategies/`. **Почему.** Основа раунда без потери utility; команда слабее соло. **Роли.** -Death- план+AWP; kiron11 макро/фланг; O7Ritex anchor; alecsov_ готовность; bejiihiu условный+info. **Длит.** 25–35 мин. **Частота** 1×/нед + scrims. **Метрика** default→execute успешный; info; first blood; utility сохранён. **Как.** Full-map default→execute; N; core.

## 9. Mid-round Calls
**Что.** Быстро перебить по инфо; `One`, `Retake`, `Rotating`, `Save`, `Post-plant`; не спорить; **kiron11** + перебить, спорное — капитан; -Death- общий + запасной. **Почему.** **Качество mid-round не из API** [факт]; роль kiron11. **Длит.** 25–35 мин. **Частота** 1×/нед + scrims + демки. **Метрика** % calls→победа (демка); скорость; **число споров падает** (`TEAM_CAPTAIN.md`); info. **Как.** «Контакт меняет план»; N; без эмоций. **Честно:** только scrims/demo/ручной учёт.

## 10. Clutch
**Что.** Clutch (1v1…1vN): без паники, позиции, info, utility под себя, не рано, тайминг. **Почему.** Конверсия. Цифры: alecsov_ 24,2% 31/128; bejiihiu 27,5% 46/167; -Death- 33,6% 43/128; O7Ritex 30,7% 42/137; kiron11 31,5% 51/162 [факт]. O7Ritex-роль; kiron11 late; -Death- AWP. **Длит.** 25–35 мин. **Частота** 1×/нед + scrims. **Метрика** Clutch win%; типы; info; utility; конверсия. **Как.** 1vN + известные точки; N. Clutch-aim отдельно (`AIM_TRAINING.md`).

## 11. Anti-eco
**Что.** Против eco/force врага + своя реакция; не сливать сайт; utility на дешёвых; не тратить дорогое; punish. **Почему.** Конвертить без трат. **Роли.** -Death- anti-eco-план; не тратить; O7Ritex **пистолетные/anti-eco**; kiron11. **Длит.** 20–30 мин. **Частота** 1×/нед + scrims + пистолетные. **Метрика** Anti-eco win%; выжившие; не потерянное оружие; adherence. **Как.** «Враг eco»; N; не тратить.

## 12. Economy
**Что.** Единый закуп; низкий бюджет вместе; **пистолетные единый план**; force/save; **AWP-экономика**; `Drop`, `Eco/Force`, `Save`; **купить дисциплина**; капитан/экономист. `TEAM_RULES.md` §2; -Death- + kiron11. **Почему.** Конверсия раундов; не «каждый сам»; **Economic** в `DEMO_REVIEW.md`. **Пистолетные.** pistol round; **O7Ritex pistol kills 3,07**; не слив $800; pistol-план. **Force.** Условия объявляет капитан; не ради одного. **Save.** Условия; не сливать; AWP save. **AWP.** Кто/когда/save; -Death-. **Длит.** 25–40 мин + pistol 20. **Частота** 1×/нед + scrims + pistol. **Метрика** adherence; pistol win%; anti-eco; saved; не потерянное; **AWP-экономика**. **Как.** Симуляция с бюджетом; pistol-блок; force/save; демка. **Честно:** economic-метрики из API ограничены [факт].

---

## 13. Scrims — Season 10

**[факт]** FACEIT **Scrims**: бесплатно, без Elo, против других команд, FACEIT-серверы + Anti-Cheat, **всем с Season 10 (9 дек 2026 13:00 CET)**; пробовать игроков/тактики. Режим **ESEA League** (24 раунда, скрытие из истории) — **League Pass**. ESEA League с 7 янв 2027. Не утверждаем сверх опубликованного. (`SEASON_2026_2027.md`, `TEAM_MAP_POOL.md`, FACEIT news/support 04.12.2026.)
**Отрабатывать.** §1–12 в контексте; полная пятёрка; не эксперименты в placements; core Anubis/Mirage + Ancient/Inferno + Cache, не Nuke. **Scrims — основной инструмент**, не Elo. **1×/нед** + по нужде; один-два фокуса; разбор + `DEMO_REVIEW.md`. **Не засчитывать как Elo; считать качество; не гринд.** Режимы: half-round restart; scenario-only; full rounds; pistol; anti-eco; retake-only; post-plant-only; economy-sim. **Метрика** scenario/full-round win%; ручной учёт; командный WR; перенос на FACEIT. 

---

## 14. Порядок сессии + коммуникация

**Порядок.** 1) тех-проверка + коллы; 2) warmup (`AIM_TRAINING.md`); 3) **один фокус**; 4) scenario + full-round; 5) **короткий разбор** (не эмоции; «5 минут тишины»); 6) **один приоритет**. **3–4 сессии/нед + scrims + разбор + отдых** (`SEASON_2026_2027.md` §8). 
**Коммуникация.** Короткие коллы, ник первым, базовый словарь; `нет контакта <зона>`; `Contact`; не молчать; `ok`/возразить с причиной; не перебивать; не токсичность; спор один раз; последнее слово по зоне — назначенному (`TEAM_RULES.md` §1/§3/§4). 

---

## Как измерить прогресс

Baseline; перемерять каждые 2–4 нед в тех же условиях; один приоритет; свой scrim/demo, не pro.

- **Scenario win%** N повторов по блокам §1–12. 
- **Trade rate / traded deaths; KAST** (ручной; API нет). 
- **Utility-тайминг + dmg + flashed teammates**; kiron11 flashes; alecsov_ utility. 
- **Economy adherence; pistol win%; anti-eco; AWP-экономика.** 
- **Mid-round quality** (демка; не API); споры падают. 
- **Clutch win%; info speed.** 
- **Главный KPI: командный WR** scrims + 5-stack; совместный rating→соло; разрыв команда-vs-соло снижается; anti-синергия падает; -Death- не перегружен. 
- **Честно:** KAST/CT-T/retake/majority-minority/calls/peak Elo **нет в FACEIT API**; ручной учёт/scrims/demo или «нет данных». Не обещать конкретный Elo. `TEAM_ANALYTICS.md`, `SEASON_2026_2027.md` §9. 

*Источники: `research/TEAM_BRIEF.md`, `research/DERIVED_STATS.md`, `TEAM_RULES.md`, `TEAM_ROLES.md`, `TEAM_CAPTAIN.md`, `TEAM_MAP_POOL.md`, `SEASON_2026_2027.md`, `strategies/`, `TEAM_COMPATIBILITY.md`, `training/AIM_TRAINING.md`, `training/DEMO_REVIEW.md`. Не выдумываем; отсутствующие данные помечены.*
