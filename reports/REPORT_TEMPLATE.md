# REPORT TEMPLATE — единый каркас

> Копировать в новый файл. Пометки: **[факт]** / **[расчёт]** / **[гипотеза]** / **[рекомендация]**; нет данных — «нет данных»; цифры с **n**. Определения метрик — `team-management/TEAM_ANALYTICS.md`. Сравнение — vs прошлый период + vs baseline 03.12.2026. Не выдумывать демки/турниры/цитаты/Elo.

---

## 0. Шапка

| Поле | Значение |
|---|---|
| Название | |
| Тип отчёта | per-match / weekly / monthly / player / team / demo / training / scrim |
| Дата заполнения | ДД.ММ.ГГГГ |
| Период | с … по … |
| Автор | bejiihiu (аналитик) / … |
| Состав (roster) | alecsov_ · bejiihiu · -Death- · O7Ritex · kiron11 / кто реально играл |
| Размер пятёрки | 5-stack / 4-stack / 3-stack / соло (для сравнения!) |
| Источник данных | FACEIT Data API v4 / raw / демо / ручной ввод |
| Срез данных | дата + n |
| Общий вердикт | ✅ успех / ⚠️ смешанно / ❌ проблема / нет данных |

## 1. Краткий итог (3–5 строк)

- Что произошло:
- Главный факт [факт]:
- Главный вывод [расчёт]:
- Главное действие [рекомендация]:

## 2. Ключевые метрики

| Метрика | Текущее | n | Прошлый период | Baseline 03.12 | Δ | Определение (см. TEAM_ANALYTICS) |
|---|---|---|---|---|---|---|
| WR | | | | | | W/(W+L) |
| K/D | | | | | | kills/deaths |
| K/R | | | | | | kills/rounds |
| ADR | | | | | | damage/rounds |
| HS% | | | | | | headshots/kills |
| KAST | нет данных | | | нет данных | — | нет в API |
| Rating proxy | | | | | | (kpr−dpr+adr/80+(kd−1)·0.3+1)/2 |
| Entry success | | | | | | EntryWins/EntryCount |
| Clutch | | | | | | clutch wins/situations, n! |
| Pistol WR | нет данных | | | нет данных | — | нет в API |
| Pistol kills | | | | | | pistol kills/match |
| Utility dmg | | | | | | util dmg/rounds |
| Flash | | | | | | flashes/match + success proxy |
| Trade kills | нет данных | | | нет данных | — | нет в API |
| Elo | | | | | | current; peak нет данных |

## 3. Сравнение с прошлым периодом

| Метрика | Прошлый (n) | Текущий (n) | Δ | Комментарий |
|---|---|---|---|---|
| | | | | |

- Что улучшилось:
- Что ухудшилось:
- Шум/малый n (не тренд):
- Состав/карта изменились? (для корректности сравнения):

## 4. Удача vs качество

| Вопрос | Ответ | Данные |
|---|---|---|
| Были ли мы лучше, но проиграли? | | rating in losses, pistol, economy |
| Выиграли «на подборе»? | | avg enemy level, map, WR-top-frag |
| Малый n? | | n |
| Rating vs Elo расхождение? | | rating proxy vs Elo Δ |
| Что повторится / что регрессирует к среднему? | | streaks, CV |

## 5. Проблемы и классификация ошибок

Категории ошибок (5, [рекомендация]; в исходных доках список не раскрыт): **1) экономика** (pistol, force/save, anti-eco); **2) позиционинг/spacing/rotate**; **3) utility/trade** (флеш/смок/трейд); **4) aim/дуэль/техника**; **5) коммуникация/решение/IGL**.

| Категория | Пример (раунд/матч) | Частота | Кто |
|---|---|---|---|
| Экономика | | | |
| Позиционинг/spacing | | | |
| Utility/trade | | | |
| Aim/дуэль | | | |
| Коммуникация/решение | | | |

## 6. Стоп-краны (проверить)

- [ ] Тильт / «3 ошибки» / усталость → стоп
- [ ] loss streak ≥4 (игрок) / ≥4 (команда)
- [ ] WR last5 ≤20% / Bad<0.8 +10п.п. к baseline
- [ ] Shared WR <50% (n≥10) / 5-stack WR <50% (n≥8)
- [ ] anti-синергия (alecsov_+kiron11 на одной точке)
- [ ] Игра без quality gate / без пятёрки / без IGL
- [ ] **S10 placement guard**: не судить по Elo в placement; не жечь Elo; (до 09.12.2026 — не откатывать перед reset)
- [ ] Качество решений/utility/trade падает (демо)
- [ ] Карта вне пула на тильте

**Вердикт по стоп-кранам:** …

## 7. Решения и action items

| # | Действие [рекомендация] | Owner | Срок | Метрика результата | Проверка |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

## 8. «Нет данных» (честно)

- KAST · CT/T-сплит · retake · majority/minority · **trade kills** · **pistol WR** · flash-assists · **Elo per match** + diff · **peak Elo** · R2O/S2O · IGL-scorecard · качество info · FACEIT Rating от API · точный soft-reset S10 · deep-demo (парсинг ненадёжен) · …
- Поля выше, помеченные «нет данных», заполнить вручную в `reports/DEMO_REVIEW.md` / `reports/TRAINING_SESSION.md`, пометив прокси.

## 8b. Связанные доки и источники

- Метрики/формулы/стоп-краны: `team-management/TEAM_ANALYTICS.md`. Стратегия: `TEAM_STRATEGY.md`. Роли: `TEAM_ROLES.md`. Правила: `TEAM_RULES.md`. Капитан: `TEAM_CAPTAIN.md`. Сезон: `SEASON_2026_2027.md`. Baseline: `research/TEAM_BRIEF.md`, `research/DERIVED_STATS.md`, `research/raw/*`, CLI `C:\faceit`.
- **S10 (с 09.12.2026):** soft reset + 10 placements + scrims без Elo → **placement-guard**, S9↔S10 по Elo не сравнивать; не жечь Elo; `TEAM_ANALYTICS`.
- **kron11** — не метрика; ник **kiron11**.

## 8c. Append-only / обновление без переписывания

- Не править старые снимки; новая строка/файл с датой + n; baseline 03.12.2026 не переписывать; Δ считать; **match-log append**; коррекция = новая заметка, не задним числом; не смешивать FACEIT-proxy с ручным/демо; конфликты источников не усреднять молча; не выдумывать; **не обещать Elo**.

## 8d. Однострочный match-log (append; для per-match слоя)

`дата | match_id | карта | состав/режим(5/4/3/solo) | W/L | счёт | pistol W/L | rating proxy | K/D/A | ADR | K/R | HS% | EntryW/C | clutch | util | flash | utildmg | pistol kills | EloΔ(руч/нет) | KAST нет | trade нет | ошибка(кат) | demo`

## 9. Чек-лист заполнения

- [ ] Шапка + состав + размер пятёрки
- [ ] Все цифры с n и источником
- [ ] Пометки [факт/расчёт/гипотеза/рекомендация]
- [ ] Сравнение vs прошлый + baseline
- [ ] Удача vs качество
- [ ] Стоп-краны проверены
- [ ] Action items с owner + метрикой
- [ ] «Нет данных» не заполнено выдумками
- [ ] Не обещан конкретный Elo
- [ ] Append-only: старые снимки не переписаны; дата + n + источник
