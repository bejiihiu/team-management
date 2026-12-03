# team-management — система управления FACEIT-командой

Полноценная документация команды из 5 игроков Counter-Strike 2 / FACEIT. Главный документ — **[TEAM_OVERVIEW.md](TEAM_OVERVIEW.md)**. Язык — русский, никнеймы и термины — в оригинале.

**Состав:** alecsov_, bejiihiu, -Death-, O7Ritex, kiron11. **Роли:** Entry / Main AWP+IGL+Капитан(-Death-) / Lurker-Closer+co-IGL / Anchor / Support+Аналитик. **Карты:** Anubis, Mirage + Dust2 + отработка Ancient/Inferno/Nuke/Cache. **Сезон:** FACEIT Season 10 с 09.12.2026.

**Данные:** FACEIT Data API v4, срез 03.12.2026, 100 матчей/игрок + совместные матчи. Ничего не выдумано; [факт]/[расчёт]/[гипотеза]/[рекомендация]; «нет данных» где данных нет. См. `research/DATA_LIMITATIONS.md`.

## Карта документации

| Файл | Что это |
| --- | --- |
| `README.md` | этот индекс |
| `TEAM_OVERVIEW.md` | центральный документ: состав, ситуация, роли, капитан, сильные/слабые стороны, цели, сезон |
| `TEAM_ROLES.md` | полная раскладка ролей, обязанности, замены, эволюция |
| `TEAM_CAPTAIN.md` | анализ всех 5 как капитанов, scorecard, выбор IGL, испытательный срок |
| `TEAM_COMPATIBILITY.md` | совместимость стилей/ролей/карт, синергии, пары, коммуникация, совместная статистика |
| `TEAM_STRATEGY.md` | долгосрочная стратегия Elo, этапы, показатели, Match/Win-Loss, трекинг |
| `TEAM_TRAINING.md` | полная система тренировок: individual + team + demo |
| `TEAM_SCHEDULE.md` | реалистичное недельное расписание, короткий/расширенный вариант |
| `TEAM_MAP_POOL.md` | актуальный пул, приоритеты, тактика по картам, map pool, источники пула |
| `TEAM_RULES.md` | командные правила, коммуникация, токсичность, дисциплина, конфликты |
| `TEAM_ANALYTICS.md` | система оценки, шаблоны метрик, определения, как обновлять без переписывания |
| `SEASON_2026_2027.md` | FACEIT Season 10, soft reset, placements, Scrims, цели, подготовка |
| `players/alecsov_.md` | персональный профиль alecsov_ |
| `players/bejiihiu.md` | персональный профиль bejiihiu |
| `players/-Death-.md` | персональный профиль -Death- |
| `players/O7Ritex.md` | персональный профиль O7Ritex |
| `players/kiron11.md` | персональный профиль kiron11 |
| `training/AIM_TRAINING.md` | аим, crosshair, counter-strafing, spray, movement, prefire, recoil |
| `training/TEAM_PRACTICE.md` | командные тренировки: execute, retake, trading, crossfire, utility, default, mid-round |
| `training/DEMO_REVIEW.md` | система разбора демок: категории, процесс, шаблон |
| `training/PROFESSIONAL_STUDY.md` | как изучать про-сцену CS2, кого смотреть, список про, источники демок |
| `training/WEEKLY_PLAN.md` | недельный план (ссылка на `TEAM_SCHEDULE.md`) |
| `strategies/MIRAGE.md` | Mirage |
| `strategies/ANUBIS.md` | Anubis |
| `strategies/DUST2.md` | Dust II |
| `strategies/ANCIENT.md` | Ancient |
| `strategies/INFERNO.md` | Inferno |
| `strategies/NUKE.md` | Nuke |
| `strategies/CACHE.md` | Cache |
| `reports/README.md` | отчётность, каденция |
| `reports/REPORT_TEMPLATE.md` | единый шаблон отчёта |
| `reports/MATCH_REPORT.md` | шаблон match report |
| `reports/WEEKLY_REPORT.md` | шаблон weekly report |
| `reports/MONTHLY_REPORT.md` | шаблон monthly report |
| `reports/PLAYER_PERFORMANCE.md` | шаблон player performance |
| `reports/TEAM_PERFORMANCE.md` | шаблон team performance |
| `reports/DEMO_REVIEW.md` | шаблон demo review |
| `reports/TRAINING_SESSION.md` | шаблон training session |
| `research/SOURCES.md` | источники с датой доступа |
| `research/RESEARCH_NOTES.md` | методология, согласование агентов, что проверено, открытые вопросы |
| `research/DATA_LIMITATIONS.md` | честные ограничения данных |
| `research/TEAM_BRIEF.md` | внутренняя координация агентов |
| `research/DERIVED_STATS.md` | вычисленные метрики, пары, совместные матчи |
| `research/raw/` | сырые выгрузки FACEIT API (по игроку + summary.json + анализаторы) |
| `research/FINAL_AUDIT.md` | результат финального аудита |

## Правила ведения

1. Не выдумывать статистику. Источник каждой цифры — `research/raw/` или `research/SOURCES.md`.
2. Обновлять точечно, не переписывать всё. Меняющиеся цифры — только в `research/` + `TEAM_ANALYTICS.md`, константы ролей/правил — в `TEAM_ROLES.md`/`TEAM_RULES.md`.
3. Индекс (этот файл) обновляется при добавлении/удалении файла. Нет висячих ссылок.
4. Карта `team-management/` уже исключена из VCS / не коммитить.
