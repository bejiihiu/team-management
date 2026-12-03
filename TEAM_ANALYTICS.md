# TEAM ANALYTICS — система регулярной оценки

> Команда: 5 игроков, FACEIT CS2 (EU), lvl 2–4, Elo 746–911 [факт]. Источник — **FACEIT Data API v4 через CLI `C:\faceit`, срез **03.12.2026**, **100 последних матчей на игрока**; не HLTV, не профи. Детали `research/TEAM_BRIEF.md`, `research/DERIVED_STATS.md`, `research/raw/`. Шаблоны `reports/`. Цели `TEAM_STRATEGY.md`. Не выдумываем; нет данных → «нет данных».

## Система регулярной оценки

**Слои.** **per-match** (`reports/MATCH_REPORT.md` + match-log) → **weekly** (`reports/WEEKLY_REPORT.md`, Δ к неделе + baseline) → **monthly** (`reports/MONTHLY_REPORT.md`, пересмотр ролей/карт/правил/стоп-кранов/капитана 30д). Верхний слой агрегирует нижний; данные не удаляются. **Каденция:** per-match ≤24ч; weekly фикс. слот; monthly 1-го; демо `reports/DEMO_REVIEW.md` ≥1×/нед; тренировки `reports/TRAINING_SESSION.md`. **Кто заполняет:** **bejiihiu** (аналитик, демо, отчёты) + **-Death-** (IGL/капитан; co-IGL kiron11) + каждый вносит факты [рекомендация]. **Пометки:** [факт]/[расчёт]/[гипотеза]/[рекомендация]; «нет данных»; **n**.

## Обновление статистики без переписывания документации

1. **Данные отделены от текста** (формулы/стоп-краны не меняются при обновлении цифр).
2. **Append-only:** новый срез = новая строка/файл с датой+n; старые не править; **baseline 03.12.2026 фикс.**; Δ vs baseline, не переписывать.
3. **Один источник:** регенерация raw CLI `C:\faceit`; обновляются только data-секции.
4. **Не выдумывать:** нет поля — «нет данных»; малые n помечаются, не округляются.

## Сравнение с прошлыми периодами

- **Игрок:** last10 vs prev10; last20 vs last50 vs 100; WR last5/10/20 vs WR100; форма; streaks; rating CV; карта n≥4; **соло vs команда (n!)**. (last10 у всех сейчас ниже prev10.)
- **Команда:** неделя/месяц; **S9 vs S10 по Elo НЕ сравнивать**: S10 **09.12.2026**, **soft reset**, **10 placements, Elo скрыт, сильнее**, корректировка [факт TEAM_BRIEF §4]; после placements сравнивать с пост-placement S10. **сравнение только при одинаковом размере пятёрки** (3/4/5-stack); пары vs baseline.
- **Δ:** `текущее − прошлое`; rate в п.п.; +n обоих периодов.

## Удача vs качество

- **n и дисперсия:** Rating **SD ~0.34–0.39** (alecsov_ 0.39 макс); **CV 0.32–0.38**; n<10 (пары, Cache, Inferno, Nuke) — не тренд; `Bad<0.8`+`Carry≥1.2`, не только среднее.
- **Elo-разрыв от игры:** `Rating in losses` высокий при L (k11 .95, -D .96) = играли хорошо, проиграли по составу/пистолету/экономике [расчёт]; k11 WR-top-frag 38.5% (top 26%) = не конвертирует фраг в W [факт].
- **Карта/состав/регулярность:** WR зависит от карты/режима; команда слабее в shared; -D 20.6ч/85дн vs 3.9ч alecsov_; регрессия (O7 6×L→W).
- **Прокси «удачи»:** pistol (WR **нет данных**); close rate; blowout; clutch n мал; R2O/S2O **нет данных**. Решения по **тренду серии**. **Rating proxy vs Elo:** рост Elo без rating≥baseline = «лёгкий подбор» [гипотеза], сверять avg enemy level + демо.

## Метрики (определения + формулы + доступность + baseline, 03.12.2026)

Per-match FACEIT (raw): `Kills, Assists, Deaths, Headshots, Headshots %, K/D Ratio, K/R Ratio, ADR, MVPs, D/T/Q/Penta, Pistol Kills, First Kills, Entry Count, Entry Wins, Entry Rate, Entry Success Rate, Sniper Kills + rates, Flash Count/Successes, Flashes/Round, Enemies Flashed(+/Round), Flash Success Rate, Utility Count/Successes/Success Rate, Utility Damage(+/Round,Success Rate), Usage per Round, Enemies, 1v1/1v2 Wins+Counts + Win Rate, Clutch Kills` [факт]. **Round-level, CT/T, KAST, trade — не в API.**

### Индивидуальные

| Метрика | Определение / формула | API | Baseline |
|---|---|---|---|
| **Elo current** | FACEIT Elo `/players`; Δ=Elo−прошлый; avg ~851, спред 165 | да (текущее) | 862/746/892/845/911 (a/b/-D/O7/k11) |
| **Elo peak** | max Elo за период/сезон | **нет данных** (JS-скрейп/другой auth) | нет данных |
| **WR** | `W/(W+L)`; last5/10/20; карта; 3/4/5-stack; pistol; с командой | да | 51/47/51/52/46%; last20 35/40/55/50/35% |
| **K/D** | `kills/deaths`; avg kills/avg deaths; σ; in wins/losses | да | 1.22/1.02/1.15/0.99/1.09; σ .44–.58 |
| **K/R** | `kills/rounds`; per-match + среднее | да | 0.86/0.69/0.79/0.72/0.78 |
| **ADR** | `damage/rounds`; per-match + среднее; in W/L; по карте | да | 91.5/73.6/85.4/75.2/86.4 |
| **HS%** | `headshots/kills`; per-match + среднее; по карте | да | 45.0/37.5/41.6/52.0/38.7 |
| **KAST** | % раундов с Kill ИЛИ Assist ИЛИ Survived ИЛИ Traded | **нет данных** (no round-level; assists≠KAST) | нет данных |
| **Rating proxy** | `(kpr − dpr + adr/80 + (kd−1)·0.3 + 1)/2`; kpr=kills/rounds; dpr=deaths/rounds; rounds=`Rounds` или 24; среднее; формула CLI `C:\faceit`, не официальный FACEIT [расчёт] | нет; считает CLI | 1.20/0.97/1.12/0.98/1.10; SD~.34 |
| **Entry success** | `Entry Wins/Entry Count`; +**Entry rate** `Entry Count/rounds`; 1stK отдельно | да | att 5.45/3.07/5.68/4.10/4.50; win 57.4/45.3/54.8/47.6/54.0% |
| **Clutch** | `clutch wins/clutch situations` (1vX, X≥1, последний живой); FACEIT≠HLTV proxy; **kills≠win**; 1v1/1v2; n! | да + агрегат | 24.2/27.5/33.6/30.7/31.5% (n128–167); last20 26.1/30.3/30.3/40.9/30.8 |
| **Pistol WR** | `pistol rounds won/pistol rounds` (start+OT; per match + среднее; по карте/стороне) | **нет данных**; есть **Pistol kills/match** | kills 1.98/2.12/2.19/3.07/2.54; команда сильна [факт]; **WR нет данных** |
| **Utility dmg** | `util dmg/rounds`; `Utility Success Rate`, `Usage per Round`, `Enemies`; per match + среднее; Σ команда | да | 8.8/36.9/48.9/38.0/89.9; Σ~222 |
| **Flash** | **Flash count**(+/round); **success** `Flash Successes/Flash Count`; `Enemies Flashed(+/round)`; **flash-assists нет данных** | частично(`—`) | flashes 3.25/5.21/8.70/5.12/1.96; success agg: нет данных |
| **Trade kills** | kill противника, недавно убившего союзника (окно ~2–4с proxy; trade rate=traded/team kills) | **нет данных**(`agg.trade_proxy` `—`); демо-парсинг | нет данных |
| **Assists / MVP** | `assists`, `MVPs` per match + среднее; KAST-proxy | да | ast 4.79/4.90/4.61/4.25/5.42; MVP ~2.0–2.6 |
| **kron11** | **такой метрики нет**; «kron11»≠данные; вероятно опечатка **kiron11** [факт] | — | kiron11: Elo 911, lvl4, K/D 1.09, ADR 86.4, r1.10, K/R .78, HS 38.7, util 89.9, clutch 31.5, Δteam −0.08 |

**Стабильность/форма:** rating SD/CV; `Bad<0.8` 15/33/18/36/22%; `Carry≥1.2` 51/20/39/23/31%; `Rating in wins/losses`; `WR top-frag`; streaks; last10/20; форма; **kill participation proxy** CLI 29.38/25.45/26.83/25.07/28.11 (**не KAST**) [факт]. **Ролевые z-score** (`DERIVED §8`): Entry/EntryWR/1stK/AWP/Util/Flash/Clutch/Assists/Rating/ADR; k11 util +1.54/ast +1.46, -D AWP +1.7, a rating +1.31, b rating −1.05/ADR −1.14, O7 clutch +.33.

### Командные + Synergy

| Метрика | Определение | Baseline |
|---|---|---|
| **Shared WR** | WR совместных; 3/4/5-stack; n | n=47; 5-stack 2–1 n=3; **4-stack 4-4 n=8** (`DERIVED`); 3-stack 9–11 n=20; **команда слабее в совместных** |
| **Team rating vs solo** | rating с командой vs соло | a1.06/1.24 b.92/.99 -D1.16/1.11 O1.10/.96 k1.04/1.12 |
| **Team-delta** | `rating с командой − rating соло` | a−.18 b−.07 -D+.05 O+.14 k−.08 |
| **Map team WR** | shared по карте n! | Mir50 n14 Anu62.5 n8 Anc20 n5 D2 50 n2 Inf0 n1 Cache shared n=0; cbble100 n1 |
| **Combined utility** | Σ utildmg + flash + success + /round | Σ~222 + ~24 flash |
| **Team pistol** | Σ pistol kills; pistol WR **нет данных** | Σ~11.9; O7 3.07; **WR нет** |
| **Pair WR** | shared WR пары n! | -D+O 66.7 n9; a+-D 71.4 n7; -D+k 58.3 n12; O+k 53.8 n13; b+O 61.5 n13; b+-D 57.9 n19; a+b 44.4 n27; b+k 43.3 n30; a+O 40 n5; **a+k 31.6 n19 anti** |
| **Synergy score** (proxy [реком.]) | `shared WR пары − expected` / `rating pair − avg`; n≥8 | — |
| **Role-coverage synergy** | роли без пересечений (`TEAM_ROLES`); замены (`TEAM_BRIEF`§3) | a-Entry -D-AWP+IGL+cap k-Lurker+co-IGL O-Anchor+Support b-Support+analyst |

## Стоп-краны (стоп=не играть/не гриндить/разобрать)

**Индив.** тильт; **«3 ошибки»**; loss streak **≥4**; WR last5≤20%; `Bad<0.8`+10п.п.; rating Δ≤−0.10; усталость; пинг; без пятёрки/IGL; не тильт-карты; токсичность. **Сейчас 03.12:** O7Ritex **6×L**+last5 0%; alecsov_ L3/last5 20%; -D L4; k11 L3+WR-top 38.5; **все last10 Δ<0**.
**Команда.** shared WR<50% n≥10; 5-stack<50% n≥8; anti-синергия не чинится; **a+k на одной точке**; combined streak≥4; гринд при спаде; no IGL/replacement; **S10 placement guard**; **не жечь Elo перед reset** (до 09.12); не откатывать перед reset; качество решений/utility/trade↓; **Quality gate перед матчем**.

## «Нет данных» (явно; не выдумывать)

KAST · CT/T-сплит · retake · majority/minority · **trade kills**(`—`) · **pistol WR** · flash-assists(`—`) · **Elo per match + diff**(`n/a*`) · **peak Elo** · R2O/S2O · IGL-scorecard · качество info/calls · **FACEIT Rating от API** · **точный soft-reset S10** · **deep demo** (CDN есть; парсинг упал; ручной) · **kron11**(**kiron11**) · realtime доступность. Основания `TEAM_BRIEF`, `TEAM_OVERVIEW`, `players/*`, raw. Ручной сбор `DEMO_REVIEW`/`TRAINING_SESSION`; прокси помечать. **Не обещать конкретный Elo — диапазоны + измеримые проверки.**

## Baseline 03.12.2026 (canonical; n=100/игрок)

| Игрок | Elo | Lvl | WR | K/D | K/R | ADR | HS% | Rating | Bad | Carry | EntryA | EntryW% | 1stK | AWP | Util | Flash | Ast | Pistol | Clutch | last10Δ | WR20 | Δteam |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| alecsov_ | 862 | 3 | 51% | 1.22 | .86 | 91.5 | 45.0 | 1.20 | 15% | 51% | 5.45 | 57.4 | 3.20 | 1.17 | 8.8 | 3.25 | 4.79 | 1.98 | 24.2 | −.14 | 35% | −.18 |
| bejiihiu | 746 | 2 | 47% | 1.02 | .69 | 73.6 | 37.5 | 0.97 | 33% | 20% | 3.07 | 45.3 | 1.40 | 1.75 | 36.9 | 5.21 | 4.90 | 2.12 | 27.5 | −.05 | 40% | −.07 |
| -Death- | 892 | 3 | 51% | 1.15 | .79 | 85.4 | 41.6 | 1.12 | 18% | 39% | 5.68 | 54.8 | 3.14 | 6.36 | 48.9 | 8.70 | 4.61 | 2.19 | 33.6 | −.09 | 55% | +.05 |
| O7Ritex | 845 | 3 | 52% | 0.99 | .72 | 75.2 | 52.0 | 0.98 | 36% | 23% | 4.10 | 47.6 | 1.97 | 2.91 | 38.0 | 5.12 | 4.25 | 3.07 | 30.7 | −.14 | 50% | +.14 |
| kiron11 | 911 | 4 | 46% | 1.09 | .78 | 86.4 | 38.7 | 1.10 | 22% | 31% | 4.50 | 54.0 | 2.44 | 2.02 | 89.9 | 1.96 | 5.42 | 2.54 | 31.5 | −.06 | 35% | −.08 |

**Конфликты:** 4-stack `DERIVED` 4-4(50) n=8; alecsov_ pistol 1.98/1.80; O7Ritex K/D .99/1.04; k11 pistol 2.54/2.45. Сверять, не усреднять молча. Baseline не переписывать; срезы датой.


