// Deep per-player metrics from summary.json -> PLAYER_METRICS.md
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = import.meta.dir;
const data = JSON.parse(readFileSync(join(DIR, "summary.json"), "utf8"));
const NAMES = ["alecsov_", "bejiihiu", "-Death-", "O7Ritex", "kiron11"];
const f = (v, d = 2) => (v == null || !Number.isFinite(v) ? "—" : Number(v).toFixed(d));
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const sd = (a) => {
  if (a.length < 2) return null;
  const m = mean(a);
  return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1));
};
const vals = (arr, k) => arr.map((m) => m[k]).filter((v) => v != null && Number.isFinite(v));
const pct = (n, d) => (d ? +(100 * n / d).toFixed(1) : null);

const lines = [];
lines.push("# PLAYER METRICS — расширенная статистика (100 последних матчей)");
lines.push("");
lines.push("> Источник: FACEIT Data API v4, экспорт `C:\\faceit` CLI, срез 03.12.2026. Все показатели — по последним 100 матчам, если не указано иное.");
lines.push("> `—` = данных нет. Entry/AWP/utility — proxies из FACEIT match stats, не HLTV-определения.");
lines.push("");

for (const name of NAMES) {
  const p = data.players[name];
  if (!p) continue;
  const ms = p.matches || [];
  const last20 = ms.slice(0, 20);
  const last10 = ms.slice(0, 10);
  const prev10 = ms.slice(10, 20);
  const ratings = vals(ms, "rating");
  const kds = vals(ms, "kd");
  const adrs = vals(ms, "adr");
  const hss = vals(ms, "hs");
  const entryCounts = vals(last20, "entryCount");
  const entryWins = vals(last20, "entryWins");
  const firstKills = vals(last20, "firstKills");
  const kills = vals(last20, "k");
  const sniper = vals(last20, "sniperKills");
  const util = vals(last20, "utilityDamage");
  const flashes = vals(last20, "flashCount");
  const mvps = vals(last20, "mvps");
  const pistol = vals(last20, "pistolKills");
  const clutchAtt = last20.reduce((s, m) => s + (m.oneVoneCount || 0) + (m.oneVtwoCount || 0), 0);
  const clutchWon = last20.reduce((s, m) => s + (m.oneVoneWins || 0) + (m.oneVtwoWins || 0), 0);
  const triple = last20.reduce((s, m) => s + (m.tripleKills || 0), 0);
  const quad = last20.reduce((s, m) => s + (m.quadroKills || 0), 0);
  const ace = last20.reduce((s, m) => s + (m.pentaKills || 0), 0);
  const wins = ms.filter((m) => m.result === "W").length;
  const last20wins = last20.filter((m) => m.result === "W").length;
  const carry = ratings.filter((r) => r >= 1.2).length;
  const bad = ratings.filter((r) => r < 0.8).length;
  const cv = ratings.length > 1 && mean(ratings) ? sd(ratings) / mean(ratings) : null;

  const stat = (arr) => ({ mean: mean(arr), sd: sd(arr), n: arr.length });
  const r10 = stat(vals(last10, "rating"));
  const rPrev = stat(vals(prev10, "rating"));
  const kd10 = stat(vals(last10, "kd"));
  const kdPrev = stat(vals(prev10, "kd"));
  const adr10 = stat(vals(last10, "adr"));
  const adrPrev = stat(vals(prev10, "adr"));

  const mapRows = p.perMap.map((m) => {
    const mm = ms.filter((x) => x.map === m.map);
    return {
      map: m.map.replace("de_", ""),
      matches: mm.length,
      wr: m.winRate,
      kd: m.kd,
      adr: m.adr,
      rating: mean(vals(mm, "rating")),
      entrySuccess: mean(vals(mm, "entrySuccess")),
      firstKills: mean(vals(mm, "firstKills")),
      sniper: mean(vals(mm, "sniperKills")),
      util: mean(vals(mm, "utilityDamage")),
    };
  }).sort((a, b) => b.matches - a.matches);

  lines.push(`## ${name}`);
  lines.push(`**ELO ${p.frontmatter.elo} (lvl ${p.frontmatter.level})** | lifetime: ${p.lifetime["Total Matches"]} матчей, WR ${p.lifetime["Win Rate Lifetime"]}%, K/D ${p.lifetime["Avg K/D Lifetime"]}, ADR ${p.lifetime["ADR Lifetime"]}, HS ${p.lifetime["HS % Lifetime"]}% | за 100: ${ms.length} матчей, WR ${pct(wins, ms.length)}%`);
  lines.push("");
  lines.push("| Показатель | last20 | last50 | все 100 | SD (100) |");
  lines.push("| --- | --- | --- | --- | --- |");
  const row = (label, l20, l50, all, s) => `| ${label} | ${f(l20)} | ${f(l50)} | ${f(all)} | ${f(s)} |`;
  lines.push(row("K/D", mean(vals(last20, "kd")), mean(vals(ms.slice(0, 50), "kd")), mean(kds), sd(kds)));
  lines.push(row("ADR", mean(vals(last20, "adr")), mean(vals(ms.slice(0, 50), "adr")), mean(adrs), sd(adrs)));
  lines.push(row("HS %", mean(vals(last20, "hs")), mean(vals(ms.slice(0, 50), "hs")), mean(hss), sd(hss)));
  lines.push(row("Rating proxy", mean(vals(last20, "rating")), mean(vals(ms.slice(0, 50), "rating")), mean(ratings), sd(ratings)));
  lines.push(row("Entry success", mean(vals(last20, "entrySuccess")), mean(vals(ms.slice(0, 50), "entrySuccess")), mean(vals(ms, "entrySuccess")), sd(vals(ms, "entrySuccess"))));
  lines.push(row("First kills / match", mean(firstKills), mean(vals(ms.slice(0, 50), "firstKills")), mean(vals(ms, "firstKills")), sd(vals(ms, "firstKills"))));
  lines.push(row("AWP kills / match", mean(sniper), mean(vals(ms.slice(0, 50), "sniperKills")), mean(vals(ms, "sniperKills")), sd(vals(ms, "sniperKills"))));
  lines.push(row("Utility dmg / match", mean(util), mean(vals(ms.slice(0, 50), "utilityDamage")), mean(vals(ms, "utilityDamage")), sd(vals(ms, "utilityDamage"))));
  lines.push(row("Flashes / match", mean(flashes), mean(vals(ms.slice(0, 50), "flashCount")), mean(vals(ms, "flashCount")), sd(vals(ms, "flashCount"))));
  lines.push(row("MVP / match", mean(mvps), mean(vals(ms.slice(0, 50), "mvps")), mean(vals(ms, "mvps")), sd(vals(ms, "mvps"))));
  lines.push("");
  lines.push(`- Entry attempts/match: **${f(mean(entryCounts))}**, entry wins/match: **${f(mean(entryWins))}**; first-kill share of kills: **${f(pct(mean(firstKills), mean(kills)))}%**; AWP share of kills: **${f(pct(mean(sniper), mean(kills)))}%**
- Clutch (last20): **${clutchWon}/${clutchAtt}** = ${f(pct(clutchWon, clutchAtt))}%; multi-kills last20: triple ${triple}, quad ${quad}, ace ${ace}; pistol kills/match: ${f(mean(pistol))}
- Win rate last20: **${pct(last20wins, last20.length)}%**; carry games (rating ≥1.20): **${pct(carry, ratings.length)}%**; bad games (rating <0.80): **${pct(bad, ratings.length)}%**; rating CV: **${f(cv)}**
- Trend last10 vs previous10: rating **${f(mean(vals(last10, "rating")))}** vs **${f(mean(vals(prev10, "rating")))}**; K/D **${f(mean(vals(last10, "kd")))}** vs **${f(mean(vals(prev10, "kd")))}**; ADR **${f(mean(vals(last10, "adr")))}** vs **${f(mean(vals(prev10, "adr")))}**
- Form string (100): ${ms.map((m) => m.result).join("")}
`);
  lines.push("### Карты (100 матчей)");
  lines.push("| Карта | Матчи | WR | K/D | ADR | Rating | Entry success | First kills | AWP kills | Utility dmg |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const m of mapRows) {
    lines.push(`| ${m.map} | ${m.matches} | ${f(m.wr, 0)}% | ${f(m.kd)} | ${f(m.adr, 0)} | ${f(m.rating)} | ${f(m.entrySuccess)} | ${f(m.firstKills)} | ${f(m.sniper)} | ${f(m.util, 0)} |`);
  }
  lines.push("");
  lines.push("### Team & Misc (из API)");
  for (const [k, v] of Object.entries(p.teamMisc)) lines.push(`- ${k}: **${v}**`);
  lines.push("");
  lines.push("### Streaks & Form");
  for (const [k, v] of Object.entries(p.streaks)) lines.push(`- ${k}: **${v}**`);
  lines.push("");
  lines.push("---");
  lines.push("");
}

writeFileSync(join(DIR, "PLAYER_METRICS.md"), lines.join("\n"), "utf8");
console.log("wrote PLAYER_METRICS.md");
