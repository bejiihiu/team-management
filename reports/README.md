# reports/ — аналитика и отчёты

> Команда FACEIT CS2 (EU), 5 игроков. Система метрик и стоп-кранов — `team-management/TEAM_ANALYTICS.md`. Baseline — **FACEIT Data API v4, срез 03.12.2026, n=100/игрок** (`research/TEAM_BRIEF.md`, `research/DERIVED_STATS.md`). Стратегия — `TEAM_STRATEGY.md`. Роли — `TEAM_ROLES.md`. **Не выдумывать; «нет данных»; пометки [факт/расчёт/гипотеза/рекомендация]; n.**

## Файлы

| Файл | Назначение | Каденция |
|---|---|---|
| `REPORT_TEMPLATE.md` | единый каркас для любого отчёта | — |
| `MATCH_REPORT.md` | per-match | после каждого матча ≤24ч + match-log |
| `WEEKLY_REPORT.md` | неделя | раз в неделю, фикс. слот |
| `MONTHLY_REPORT.md` | месяц | 1-го числа; пересмотр ролей/карт/правил; **пересмотр капитана 30д** |
| `PLAYER_PERFORMANCE.md` | индивидуальный | по запросу / после weekly / для 1:1 |
| `TEAM_PERFORMANCE.md` | командный | по запросу / после weekly-monthly |
| `DEMO_REVIEW.md` | разбор демки | ≥1/нед команда + свой каждый; см. `team-management/training/DEMO_REVIEW.md` |
| `TRAINING_SESSION.md` | тренировка/scrim | каждая сессия; **S10 Scrims без Elo** |

Слои: **per-match → weekly → monthly**. **DEMO_REVIEW → action → TRAINING_SESSION.** TEAM_PERFORMANCE/PLAYER_PERFORMANCE агрегируют период.

## Каденция (компактно)

| Когда | Что | Кто |
|---|---|---|
| После матча ≤24ч | `MATCH_REPORT` + строка match-log + размер пятёрки | игрок → bejiihiu |
| + демо | `DEMO_REVIEW` (+ training/DEMO_REVIEW) | bejiihiu + игрок |
| Раз в неделю | `WEEKLY_REPORT`; стоп-краны; actions; что на Scrims | bejiihiu + -Death- |
| Каждая тренировка | `TRAINING_SESSION` | owner + bejiihiu |
| 1-го числа | `MONTHLY_REPORT`; роли/карты/правила; **капитан 30д**; **S10 reset** | -Death- + bejiihiu |
| По запросу | `PLAYER_PERFORMANCE` / `TEAM_PERFORMANCE` | bejiihiu |
| **S10 (с 09.12.2026)** | placement-guard; scrims; не судить по Elo | -Death- + kiron11 |

## Кто заполняет

- **bejiihiu** — аналитик; **разбор демок**; отчёты; статистика; подготовка тактик (с kiron11); сверка [факт/расчёт]; «нет данных». 
- **-Death-** — IGL + **капитан**; проверяет решения/экономику/выводы; пересмотр капитана 30д; **заместитель O7Ritex**; экономика-проверка kiron11. 
- **kiron11** — co-IGL; **mid-round calls**; utility; экономика-проверка; подготовка тактик; подтверждает факты. 
- **Каждый игрок** — вносит свои факты/ошибки/контекст в пер-игрок секцию; не редактирует чужие; не выдумывает. 
- **Owner action items** — указан в таблице.

## Как обновлять (без переписывания документации)

1. **Копировать `REPORT_TEMPLATE.md` / нужный шаблон**; заполнять поля; пустые — «нет данных», не удалять строки.
2. **Данные отделены от текста**; определения/формулы/стоп-краны (`TEAM_ANALYTICS`) не трогать при обновлении цифр.
3. **Append-only:** новый срез = новая строка/файл с датой + n; **baseline 03.12.2026 не переписывать**; сравнение vs прошлый + baseline через Δ; старые отчёты не редактировать задним числом (коррекция = новая заметка/строка).
4. **Один источник:** FACEIT raw/CLI `C:\faceit`; **регенерировать raw**, обновлять только data-секции; не смешивать FACEIT-proxy с ручным/демо (помечать прокси); **не усреднять конфликтные источники молча** (pistol kills; O7Ritex K/D…).
5. **Не выдумывать** статистику/демки/турниры/цитаты/Elo; **не обещать конкретный Elo** (диапазоны + измеримые проверки); **«нет данных»** где нет; **n** и дисперсия; малые выборки не как тренд.
6. **Пометки** [факт/расчёт/гипотеза/рекомендация]; **match-log append**; **сверка стоп-кранов**; **S10 reset caveat**; формат ДД.ММ.ГГГГ + n + источник.
7. **Не менять зафиксированные решения координатора** (состав/роли/карты/капитан; `TEAM_BRIEF` §3) — только пересмотр через monthly + капитана.

## Именование и формат

- Файлы `REPORT_TEMPLATE`+тип; дата `ДД.ММ.ГГГГ`; срез датой + n + источник; пустые поля = «нет данных», не удалять строки; match-log append; **kron11** не метрика — **kiron11**.
- **Append-only пример:** новый срез строкой; коррекция новой заметкой; baseline не переписывать; Δ считать; не редактировать старые отчёты; scrim S10 без Elo; placement-guard; не обещан Elo.

## Чего НЕТ в FACEIT API (явно «нет данных»; не заполнять выдумками)

**KAST** · **CT/T-сплит** · **retake** · **majority/minority** · **trade kills** (`agg.trade_proxy` `—`; ручной/демо) · **pistol WR** (есть pistol kills + ручной) · **flash-assists** (`—`; ручной) · **Elo per match + diff** (`n/a*`) · **peak Elo** + season peak · **R2O/S2O** · **IGL-scorecard** · качество info/calls · **FACEIT Rating от API** (есть только proxy `(kpr−dpr+adr/80+(kd−1)·0.3+1)/2`) · **точный soft-reset S10** · **deep demo** (демки есть CDN; парсинг одной упал) · **kron11** (не метрика; **kiron11** ник) · real-time доступность игроков. Ручной сбор — `DEMO_REVIEW`/`TRAINING_SESSION`; прокси помечать. Полный список + основания — `TEAM_ANALYTICS.md`, `TEAM_OVERVIEW.md`, `research/TEAM_BRIEF.md`, `players/*`. `research/DATA_LIMITATIONS.md` существует и индексируется.

## Привязка к baseline (n=100/игрок, 03.12.2026; `TEAM_ANALYTICS.md`)

Команда lvl 2–4 Elo 746–911 avg ~851. **Shared: команда слабее в совместных** 5-stack 2–1 n=3; 4-stack 4–4 n=8; 3-stack 9–11 n=20; n=47. **team-delta** alecsov_ −0.18 / bejiihiu −0.07 / -Death- +0.05 / O7Ritex +0.14 / kiron11 −0.08. **anti-синергия alecsov_+kiron11 31.6 n=19**; лучшая -Death-+O7Ritex 66.7 n=9. **Текущие стоп-триггеры:** O7Ritex 6×L + last5 WR 0%; все last10 Δ<0; -Death- L4 + нерегулярность; alecsov_ L3/last5 20%; kiron11 L3/WR-top 38.5%. **S10 с 09.12.2026** + soft reset + 10 placements + scrims. **Не обещать Elo.**

## Связанные доки

`TEAM_ANALYTICS.md` · `REPORT_TEMPLATE.md` · `TEAM_STRATEGY.md` · `TEAM_RULES.md` · `TEAM_ROLES.md` · `TEAM_COMPATIBILITY.md` · `TEAM_CAPTAIN.md` · `SEASON_2026_2027.md` · `research/TEAM_BRIEF.md` · `research/DERIVED_STATS.md` · `research/raw/*` · `players/*` · `team-management/training/DEMO_REVIEW.md` (ссылка из `DEMO_REVIEW.md`). CLI `C:\faceit`.


