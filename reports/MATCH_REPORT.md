# MATCH REPORT — разбор одного матча

> После каждого матча ≤24ч. База — `REPORT_TEMPLATE.md`. Метрики — `TEAM_ANALYTICS.md`. Цифры — FACEIT (`/matches/stats`) + raw CLI; **не выдумывать**. Сокращённый вариант — одна строка в match-log. Демо → `DEMO_REVIEW.md`.

---

## 0. Шапка

| Поле | Значение |
|---|---|
| Match ID / комната | FACEIT room URL / match_id |
| Дата/время (UTC/CET) | |
| Карта | Anubis / Mirage / Dust2 / Ancient / Inferno / Nuke / Cache / cbble |
| Формат | BO1; MR12; overtime |
| Наша команда / состав | alecsov_ · bejiihiu · -Death- · O7Ritex · kiron11 / кто играл |
| Размер пятёрки | 5 / 4 / 3 / соло |
| Pick/ban (карта) | кто выбрал карту, bans |
| Счёт | : (наши : их) |
| Результат | W / L |
| Пистолетные раунды | 1-й: W/L · после OT: W/L |
| Elo Δ (наши) | **нет данных** в API per match; вписать вручную после матча, если видно на faceit.com (`n/a*`) |
| Демо | ссылка FACEIT CDN (.dem.zst); **deep-parse не гарантируется** |
| Средний enemy level | (API `team.avg_enemy_level`) |

## 1. Командный итог

- **Результат + счёт + пистолеты + экономика-итог** (кратко):
- **Почему W/L** (не «нас разыграли»; классификация ниже):
- **WR-контекст:** наш match-WR → …; место в форме:

**Командные метрики матча (сумма по пятёрке):**

| Метрика | Наши | Противник | Δ |
|---|---|---|---|
| Kills / Deaths | | | |
| Rounds won pistol | | | |
| ADR среднее | | | |
| Utility dmg Σ | | | |
| Flash Σ / Enemies flashed | | | |
| Entry (team) | | | |
| K/D команды | | | |

## 2. Пер-игрок (из FACEIT; `—`/нет данных если нет)

| Игрок | Роль | K | D | A | HS% | K/D | K/R | ADR | Rating proxy | Entry W/C | 1stK | AWP | Util | Flash | Clutch | Pistol | MVP |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| alecsov_ | Entry | | | | | | | | | | | | | | | | |
| bejiihiu | Support | | | | | | | | | | | | | | | | |
| -Death- | AWP+IGL | | | | | | | | | | | | | | | | |
| O7Ritex | Anchor | | | | | | | | | | | | | | | | |
| kiron11 | Lurker | | | | | | | | | | | | | | | | |

**KAST — нет данных · trade kills — нет данных · CT/T — нет данных · pistol WR (раунд) — нет данных** (ручной учёт в DEMO_REVIEW).

## 3. Раунды и экономика

| Раунд | Сторона (наша) | Экономика (eco/force/full/anti-eco) | Исход | Ключевое событие | Ошибка |
|---|---|---|---|---|---|
| pistol | | | | | |
| … | | | | | |

- **Economy-решения IGL (-Death-/kiron11):** force/save/anti-eco; стоп-краны:
- **Pistol-разбор:**

## 4. Entry / Trade / Utility / Clutch

- **Entry (alecsov_ + kiron11; flash bejiihiu; support kiron11/-Death-):** attempts, wins, 1st kills; не дублировать точку; trade-окно.
- **Trade discipline (нет числовых данных API; ручной учёт):** были ли незатрейженные смерти; «traded vs not»:
- **Utility-координация (kiron11/-Death-/bejiihiu):** smokes/flash/molotov под execute/retake; utildmg Σ; util success:
- **Clutch-лог (1vX, n=1 матч):** кто, ситуация, исход; post-plant kiron11; anchor O7Ritex:

## 5. Карты/стороны

- **CT / T сплит — нет данных в API** (нет round-level); заполнить вручную по демо:
- **Site split (A/B; Mirage A/Mid/B; Anubis A/B; Dust2 Long/Short/Mid; Ancient A/B; Inferno Banana/A; Nuke Site/A/Outside; Cache A/B):** **нет данных API**; вручную:
- **Retake — нет данных**; ручной учёт:

## 6. Классификация ошибок (5 категорий, [рекомендация]; список в источнике не раскрыт)

| Категория | Наши ошибки | Сколько | Контр-действие |
|---|---|---|---|
| **1. Экономика** | pistol, force, save, anti-eco | | |
| **2. Позиционинг/spacing/rotate** | | | |
| **3. Utility/trade** | флеш/смок/молотов/трейд | | |
| **4. Aim/дуэль/техника** | | | |
| **5. Коммуникация/решение/IGL** | коллы, info, mid-round | | |

**«3 ошибки» за матч у кого-то → стоп-кран.**

## 7. Сильные стороны и слабые стороны (матч)

- **Сильные:**
- **Слабые:**
- **Противник сильнее/слабее, чем baseline (почему):**

## 8. Стоп-краны (проверить после матча)

- [ ] Тильт/«3 ошибки» · loss streak · качество падает
- [ ] anti-синергия alecsov_+kiron11 · игра без пятёрки
- [ ] **S10 placement guard** (если S10/placement: Elo не смотреть)
- [ ] WR last5/Bad<0.8/shared WR проверены на слое weekly

## 9. Удача vs качество

- Лучше играли, но проиграли? (rating in losses ~0.95 kiron11…; pistol; economy)
- Подбор/карта/регулярность сыграли? n=1 матч — **не тренд**.
- **Rating proxy vs итог:** …

## 10. Решения + action items (см. MATCH_REPORT → weekly)

| # | Действие | Owner | Срок | Метрика |
|---|---|---|---|---|
| 1 | | | | |

## 10b. Маржа / R2O-S2O / Elo-заметка / append-only / ссылки

- **Маржа:** счёт-разница; close match (±2); blowout; pistol→result; economy→result; **margin ≠ качество**.
- **R2O / S2O (rounds-to-open / second-to-open; прокси):** **нет данных API**; ручной по демо; `DEMO_REVIEW`; **CT/T-сплит нет**; site split ручной.
- **Elo per match + diff: `n/a*`, нет данных API**; вписать вручную только если видно; **peak Elo нет**; **S10 placement-guard** (не судить по Elo; scrim без Elo; soft reset); **не обещать Elo**.
- **KAST нет; trade kills нет; pistol WR (раунд) нет; flash-assists `—`; CT/T нет; retake нет** — ручной/`DEMO_REVIEW`; прокси помечать.
- **Append-only:** не править прошлые матчи; коррекция новой заметкой; match-log append; baseline не трогать; **n=1 матч не тренд**.
- **Ссылки:** `TEAM_ANALYTICS`, `REPORT_TEMPLATE`, `WEEKLY_REPORT`, `DEMO_REVIEW`, `TEAM_RULES`, `TEAM_ROLES`, `team-management/training/DEMO_REVIEW.md`, `SEASON_2026_2027`, `research/raw`, match room + demo CDN.

## 11. Чек-лист

- [ ] match id + карта + счёт + состав + размер пятёрки
- [ ] пер-игрок таблица (FACEIT-поля; «нет данных» где нет)
- [ ] пометки [факт/расчёт/гипотеза/рекомендация]
- [ ] классификация ошибок + «3 ошибки»
- [ ] KAST/trade/pistol WR/CT-T помечены «нет данных» или вручную
- [ ] стоп-краны · демо ссылка → DEMO_REVIEW
- [ ] **n=1 матч: не выводить тренд; не обещать Elo**
