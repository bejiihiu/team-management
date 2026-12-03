# WEEKLY REPORT — еженедельный отчёт

> Раз в неделю (фикс. слот; TEAM_STRATEGY §6, §7 стоп-кран). База `REPORT_TEMPLATE.md`. Метрики `TEAM_ANALYTICS.md`. Агрегирует per-match (`MATCH_REPORT`). Сравнение vs прошлая неделя + **baseline 03.12.2026**. **n!** Нет данных — «нет данных». bejiihiu заполняет; -Death- проверяет.

---

## 0. Шапка

| Поле | Значение |
|---|---|
| Неделя | с ___ по ___ (нед. №) |
| Автор | bejiihiu / |
| Источник | FACEIT raw / CLI срез дата |
| Сыграно матчей (всего) | |
| Расклад по размеру пятёрки | 5-stack _ · 4-stack _ · 3-stack _ · соло _ |
| Shared на этой неделе | n; WR совместных |
| Общий вердикт | ✅/⚠️/❌ |

## 1. Командный KPI недели (vs прошлая неделя + baseline)

| Метрика | Неделя | n | Прошлая нед. | Baseline | Δ нед | Δ base |
|---|---|---|---|---|---|---|
| Shared WR | | | | ~45–62% (n мал!) | | |
| 5-stack WR | | | | 66.7% (n=3) | | |
| 4-stack WR | | | | 50% (n=8) | | |
| 3-stack WR | | | | 45% (n=20) | | |
| Combined K/D | | | | ~1.07 | | |
| Combined ADR | | | | ~84 | | |
| Avg rating proxy | | | | ~1.07 | | |
| team-delta (Σ) | | | | −0.18..+0.14 | | |
| Combined utility dmg | | | | ~222/матч | | |
| Flash Σ + success | | | | ~24 + n/a | | |
| Team pistol WR | **нет данных** | | | нет данных | — | — |
| Trade kills | **нет данных** | | | нет данных | — | — |
| KAST | **нет данных** | | | нет данных | — | — |
| Elo avg Δ (пятёрка) | | | | | | **S10 reset!** |

## 2. Пер-игрок за неделю (vs baseline + прошлая неделя)

| Игрок | Матчи | WR | K/D | ADR | Rating | Δrating last10 | EntryW% | Clutch | Util | Flash | Pistol kills | Elo Δ | loss streak |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| alecsov_ | | | base 1.22 | base 91.5 | base 1.20 | −0.18 | base 57.4 | base 24.2 | base 8.8 | base 3.25 | base 1.98 | | |
| bejiihiu | | | base 1.02 | base 73.6 | base 0.97 | −0.05 | base 45.3 | base 27.5 | base 36.9 | base 5.21 | base 2.12 | | |
| -Death- | | | base 1.15 | base 85.4 | base 1.12 | −0.09 | base 54.8 | base 33.6 | base 48.9 | base 8.70 | base 2.19 | | |
| O7Ritex | | | base 0.99 | base 75.2 | base 0.98 | +0.14 | base 47.6 | base 30.7 | base 38.0 | base 5.12 | base 3.07 | | текущ. 6! |
| kiron11 | | | base 1.09 | base 86.4 | base 1.10 | −0.06 | base 54.0 | base 31.5 | base 89.9 | base 1.96 | base 2.54 | | |

## 3. Synergy недели

- **Кто в каком режиме играл** (размер пятёрки — иначе сравнение некорректно):
- **Пары недели vs baseline-пары** (n!): -Death-+O7Ritex 66.7 · alecsov_+kiron11 31.6 anti …
- **anti-синергия alecsov_+kiron11:** была ли на одной точке?
- **Роли соблюдены?** (Entry/-Death- AWP+IGL/kiron11 Lurker/O7Ritex Anchor/bejiihiu Support) + замены:

## 4. Карты недели

| Карта | Матчей | WR | K/D | ADR | vs baseline команды | пул |
|---|---|---|---|---|---|---|
| Anubis | | | | | 62.5% shared / ~50% | core |
| Mirage | | | | | 50% shared | core |
| Dust2 | | | | | 50% shared | 3 |
| Ancient | | | | | 20% shared | 4, работа |
| Inferno | | | | | 0% shared n=1; ~33% | 5, слабая |
| Nuke | | | | | 50% n=2; deprioritet | |
| Cache | | | | | новая, учить | |
| cbble | | | | | S9 optional | не тактика |

Пул актуален на дек.2026: 7 active duty (вкл. Cache) + опциональная 8-я; Overpass/Train удалены [факт].

## 5. Пистолеты / экономика (частично «нет данных»)

- **Pistol rounds WR команды — нет данных API**; вручную: 1-е пистолеты W/_ L/_; OT-pistol W/_ L/_.
- **Pistol kills Σ:** baseline ~11.9/матч; O7Ritex 3.07 лидер…
- **Economy-решения:** pistol→half-buy; force/save/anti-eco; ошибки экономики (категория 1) n=_; вердикт IGL (-Death-/kiron11):
- **KAST — нет данных.**

## 6. Utility / Trade

- **Combined utility dmg Σ** (kiron11 ~89.9, -Death- ~48.9 baseline): _; **flash success proxy** (EnemiesFlashed; flash-assists нет): _
- **Utility-координация** kiron11/-Death-/bejiihiu; flash под entry alecsov_/kiron11: _
- **Trade kills — нет данных API**; ручной учёт в демо недели: незатрейженные смерти n=_; trade-discipline вердикт:

## 7. Удача vs качество (неделя)

- Серии (W/L streaks) vs качество; **rating in losses** наши; **WR top-frag**; n мал?
- **Подбор** (avg enemy level vs ~3.0; карты); **регулярность** (интервал; -Death- нерегулярен baseline 20.6ч/85дн):
- **Регрессия к среднему:** экстремальные матчи недели → ожидаемый возврат:
- **Rating proxy vs Elo Δ:** Elo вырос без качества? [гипотеза]:

## 8. Повторяющиеся ошибки недели (5 категорий)

| Категория | n | Кто | Тренд vs прошлая нед. |
|---|---|---|---|
| Экономика | | | |
| Позиционинг/spacing/rotate | | | |
| Utility/trade | | | |
| Aim/дуэль | | | |
| Коммуникация/решение | | | |

**Из демо-разборов недели** (`DEMO_REVIEW`, bejiihiu): …

## 9. Стоп-краны — статус недели

- [ ] Тильт/«3 ошибки»; усталость; связь → стоп
- [ ] loss streak ≥4 игрок / ≥4 команда (**O7Ritex сейчас 6!**)
- [ ] WR last5 ≤20%; Bad<0.8 +10п.п.; rating Δ≤−0.10
- [ ] Shared WR <50% (n≥10); 5-stack WR<50% (n≥8)
- [ ] anti-синергия не чинится; игра без quality gate/пятёрки/IGL
- [ ] **S10 placement guard** (с 09.12.2026: placement-Elo не судить; не жечь Elo)
- [ ] **Стоп-кран недели:** …

**Кто на паузе / что остановить на след. неделю:** …

## 10. Решения + action items (ровно что меняем)

| # | Действие | Owner | Срок | Метрика результата |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

## 11. Тренировки недели (`TRAINING_SESSION`, Scrims S10)

- Проведено сессий / Scrims; фокус (карта/utility/trade/pistol/retake/role): _
- Метрика результата (до→после): _

## 12. Чек-лист

- [ ] Размер пятёрки учтён в каждом сравнении
- [ ] n показан; малые выборки не как тренд
- [ ] baseline vs прошлая неделя; append-only
- [ ] KAST/trade/pistol WR/CT-T = «нет данных»/ручной
- [ ] **S10 reset caveat** для Elo
- [ ] стоп-краны · action items · owner · метрика
- [ ] не обещан конкретный Elo




