# PLAYER PERFORMANCE — индивидуальный отчёт

> По игроку, период. База `REPORT_TEMPLATE.md`. Метрики `TEAM_ANALYTICS.md`. Роли `TEAM_ROLES.md`, цели `players/*.md`, `TEAM_STRATEGY.md` §4. Сравнение vs **свою baseline** + прошлый период + **team average** + роль. **n!** «нет данных». Профили не взаимозаменяемы. Автор bejiihiu + игрок.

---

## 0. Шапка

| Поле | Значение |
|---|---|
| Игрок | |
| Роль (TEAM_BRIEF §3) | Entry / AWP+IGL+капитан / Lurker+Closer+co-IGL / Anchor+Support / Support+аналитик |
| Период | с ___ по ___; n |
| Elo current / lvl | ; **Elo peak — нет данных** |
| Baseline (своя + 03.12.2026) | см. TEAM_ANALYTICS |
| Размер пятёрки в матчах | shared n vs solo n (для team-delta!) |
| Вердикт | растёт / стабилен / спад / мало данных |

## 1. Ключевые метрики (vs своя baseline + прошлый период + среднее команды)

| Метрика | Текущее | n | Своя baseline | Прошлый период | Среднее команды | Δ |
|---|---|---|---|---|---|---|
| WR | | | | | ~49% | |
| K/D | | | | | ~1.10 | |
| K/R | | | | | ~0.77 | |
| ADR | | | | | ~82.4 | |
| HS% | | | | | ~43% | |
| KAST | **нет данных** | | нет | нет | нет | — |
| Rating proxy | | | | | ~1.07 | |
| Entry success | | | | | ~51% | |
| Entry rate / 1stK | | | | | | |
| Clutch | | | | | ~29.5% n! | |
| Pistol WR | **нет данных** | | нет | нет | нет | — |
| Pistol kills | | | | | ~2.6 | |
| Utility dmg | | | | | ~44.3 | |
| Utility success proxy | | | | | | |
| Flash + success proxy | | | | | | |
| Trade kills | **нет данных** | | нет | нет | нет | — |
| Assists | | | | | ~4.86 | |
| MVP | | | | | | |

## 2. Стабильность и форма

| Показатель | Значение | Baseline | Комментарий |
|---|---|---|---|
| last10 rating vs prev10 | | −0.14..−0.05..+0.05 спад | |
| Δ (last10−prev10) | | все <0 baseline | |
| last20 WR / last5 / last10 | | | |
| Rating SD / CV | | SD~0.34, CV~0.32–0.38 | |
| **Bad<0.8** | | 15/33/18/36/22% | |
| **Carry≥1.2** | | 51/20/39/23/31% | |
| Rating in wins / losses | | см. своя baseline | |
| WR top-frag + top-frag rate | | | kiron11 38.5% WR-top! |
| Current streak / longest | | | |
| Form string | | | |
| Kill participation proxy (не KAST) | | ~25–29 | |

## 3. Роль-метрики (z-score внутри пятёрки, `DERIVED_STATS` §8; проверить роль)

| Индикатор | z | Ожидание роли | ОК? |
|---|---|---|---|
| Entry att / EntryWR / 1stK | | Entry↑ | |
| AWP kills | | AWP↑(-Death-) / support↓ | |
| Utility dmg | | Support/IGL/Lurker↑ | |
| Flash | | Support↑(-Death-/bejiihiu) | |
| Clutch% | | Anchor/Lurker↑ | |
| Assists | | Support/Lurker↑ | |
| Rating / ADR | | по роли | |

**Подтверждает роль?** … **anti-синергия** (alecsov_+kiron11)? **Замена** (из TEAM_BRIEF §3)?

## 4. Карты (n!; только n≥4; pool дек.2026)

| Карта | n | WR | K/D | ADR | Rating | EntryW% | Тренд | Рекомендация |
|---|---|---|---|---|---|---|---|---|
| Anubis | | base | | | | | | |
| Mirage | | base | | | | | | |
| Dust2 | | base | | | | | | |
| Ancient | | base | | | | | | |
| Inferno | | base (n мало!) | | | | | | |
| Nuke | | base (n мало!) | | | | | | |
| Cache | | новая | | | | | | |

## 5. С командой vs соло (n!)

| Режим | n | WR | Rating | K/D | ADR |
|---|---|---|---|---|---|
| Соло | | | | | |
| 3-stack | | | | | |
| 4-stack | | | | | |
| 5-stack | | | | | |

- **team-delta = rating с командой − rating соло:** baseline alecsov_ −0.18 / bejiihiu −0.07 / -Death- +0.05 / O7Ritex +0.14 / kiron11 −0.08 [факт]; текущее: _
- **Пары игрока (n≥5):** … anti-синергия? **KAST/trade нет данных.**

## 6. Сильные / слабые стороны (данные + ручной разбор; [факт/расчёт/гипотеза])

- **Сильные (что уже работает; цифры):**
- **Слабые / зоны роста (что тянет вниз; цифры):**
- **Систематические ошибки (5 категорий из MATCH_REPORT; из демо bejiihiu):**
- **Отдельно: что уже хорошо и НЕ надо ломать** (анти-рекомендации; см. players/*):

## 7. Удача vs качество (личное)

- WR/L vs rating; **rating in losses**; **n**; **подбор**; **карта**; **регулярность** (интервал! -Death- 20.6ч/85дн); **регрессия** (O7Ritex 6×L→W); **WR top-frag** vs конверсия; **регулярность формы**; Elo Δ vs rating Δ; **S10 reset caveat**; **KAST/trade/pistol WR нет данных**:

## 8. Сравнение с прошлым периодом + baseline (явно)

| Метрика | Прошлый | Текущий | Δ | Baseline | Вывод |
|---|---|---|---|---|---|
| | | | | | |

- **n обоих периодов**; не тренд при n<10 игрок; **append-only**; не переписывать baseline; Δ; **S10 reset caveat**; не обещан Elo.

## 9. Программа игрока (из `players/`, не выдумывать; частота/длительность/метрика)

| Блок | Что | Частота | Метрика результата (цель, не гарантия Elo) |
|---|---|---|---|
| | | | |

**Привязка к роли** + не ломать командный слой + не строить всё на alecsov_/kiron11.

## 10. Стоп-краны (игрок)

- [ ] Тильт / «3 ошибки» / усталость / связь → стоп
- [ ] loss streak ≥4; WR last5 ≤20%; Bad<0.8 +10п.п.; rating Δ≤−0.10
- [ ] Не играть без quality gate; не тильт-карты; **S10 placement guard**
- [ ] Качество падает при «хороших» цифрах (демо) → разбор
- [ ] **Стоп-кран:** …

## 11. «Нет данных»

KAST · CT/T · retake · trade · pistol WR · flash-assists · Elo-per-match · **peak Elo** · FACEIT Rating от API · R2O/S2O · качество info · deep-demo → ручной сбор, прокси помечать.

## 11b. История срезов (append-only; не переписывать)

| Срез (дата) | n | WR | K/D | ADR | Rating | Elo | RatingSD | Bad/Carry | last10Δ | режим | Источник |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline 03.12.2026 | 100 | | | | | | | | | | `TEAM_ANALYTICS` |
| … | | | | | | | | | | | |

## 12. Чек-лист

- [ ] роль + baseline + период + n + режим пятёрки
- [ ] все метрики TEAM_ANALYTICS; «нет данных» где нет
- [ ] форма/streaks/CV/Bad/Carry; карты n≥4; соло vs команда + team-delta
- [ ] z-score роль; anti-синергия; удача vs качество
- [ ] сравнение явно; append-only; S10 caveat
- [ ] программа с метрикой; стоп-краны; не обещан Elo
