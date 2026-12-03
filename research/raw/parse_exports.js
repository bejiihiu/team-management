// Compacts faceit-export MD files into one JSON source of truth.
// Run: bun research/raw/parse_exports.js
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = import.meta.dir;
const NAMES = ["alecsov_", "bejiihiu", "-Death-", "O7Ritex", "kiron11"];

const num = (v) => {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s || s === "—" || s.startsWith("n/a") || s === "unknown") return null;
  const m = s.match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

function section(text, heading) {
  const re = new RegExp(`^## ${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n([\\s\\S]*?)(?=^## |\\Z)`, "m");
  const m = text.match(re);
  return m ? m[1] : "";
}

function twoCol(text) {
  const out = {};
  for (const line of text.split("\n")) {
    const m = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|/);
    if (m && m[1] !== "Metric" && !m[1].startsWith("---")) out[m[1].trim()] = m[2].trim();
  }
  return out;
}

function table(text) {
  const rows = [];
  for (const line of text.split("\n")) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.split("|").slice(1, -1).map((c) => c.trim());
    if (!cells.length || cells.every((c) => /^-+$/.test(c))) continue;
    rows.push(cells);
  }
  return rows;
}

function scoreboard(line) {
  const out = {};
  if (!line) return out;
  const body = line.replace(/^- \*\*Scoreboard my stats:\*\*\s*/, "");
  for (const part of body.split("|")) {
    const i = part.indexOf(":");
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    out[k] = num(v);
  }
  return out;
}

const players = {};
const matchIndex = new Map(); // matchId -> { uuid, players: [nick] }

for (const name of NAMES) {
  const path = join(DIR, `${name}.md`);
  let text;
  try { text = readFileSync(path, "utf8"); } catch (e) { console.error(`MISSING ${path}`); continue; }

  const fm = {};
  for (const line of text.split("\n")) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/);
    if (m) fm[m[1]] = m[2].trim();
  }

  const profile = twoCol(section(text, "Profile"));
  const lifetime = twoCol(section(text, "Lifetime"));
  const agg = twoCol(section(text, /Aggregates over N \(\d+\)/.test(text) ? text.match(/^## (Aggregates over N \(\d+\))/m)[1] : "Aggregates over N (0)"));
  const teamMisc = twoCol(section(text, "Team & Misc"));
  const streaks = twoCol(section(text, "Streaks & Form"));
  const perMap = table(section(text, "Per-Map Breakdown")).filter((r) => r[0]?.startsWith("de_"));

  const summaryRows = table(section(text, "Match Details (summary)")).filter((r) => /^\d+$/.test(r[0]));
  const summary = summaryRows.map((r) => ({
    n: num(r[0]), date: (r[1] || "").slice(0, 10), map: r[2], score: r[3], result: r[4],
    k: num(r[5]), d: num(r[6]), a: num(r[7]), hs: num(r[8]), kd: num(r[9]), kr: num(r[10]),
    adr: num(r[11]), rating: num(r[12]), elo: r[13], eloDiff: r[14],
    uuid: (r[15] || "").match(/1-([a-f0-9-]{36})/)?.[1] || null,
  }));

  const details = {};
  for (const block of text.split(/^### Match /m).slice(1)) {
    const header = block.split("\n")[0] || "";
    const nMatch = header.match(/^(\d+)\s/);
    if (!nMatch) continue;
    const n = Number(nMatch[1]);
    const sbLine = block.split("\n").find((l) => l.includes("Scoreboard my stats:"));
    const d = scoreboard(sbLine || "");
    const dt = block.match(/\*\*Date:\*\*\s*([^\s|]+)/)?.[1] || null;
    const demo = block.match(/\*\*Demo:\*\*\s*(\S+)/)?.[1] || null;
    details[n] = { ...d, date: dt, demo };
  }

  const matches = summary.map((s) => {
    const d = details[s.n] || {};
    const rounds = s.k != null && s.d != null ? null : null;
    return {
      ...s,
      entryCount: d["Entry Count"] ?? null,
      entryWins: d["Entry Wins"] ?? null,
      entryRate: d["Match Entry Rate"] ?? null,
      entrySuccess: d["Match Entry Success Rate"] ?? null,
      firstKills: d["First Kills"] ?? null,
      sniperKills: d["Sniper Kills"] ?? null,
      sniperRate: d["Sniper Kill Rate per Match"] ?? null,
      clutchKills: d["Clutch Kills"] ?? null,
      oneVoneCount: d["1v1Count"] ?? null,
      oneVoneWins: d["1v1Wins"] ?? null,
      oneVtwoCount: d["1v2Count"] ?? null,
      oneVtwoWins: d["1v2Wins"] ?? null,
      flashCount: d["Flash Count"] ?? null,
      enemiesFlashed: d["Enemies Flashed"] ?? null,
      flashSuccesses: d["Flash Successes"] ?? null,
      utilityCount: d["Utility Count"] ?? null,
      utilityDamage: d["Utility Damage"] ?? null,
      utilityPerRound: d["Utility Damage per Round in a Match"] ?? null,
      mvps: d["MVPs"] ?? null,
      pistolKills: d["Pistol Kills"] ?? null,
      damage: d["Damage"] ?? null,
      demo: d.demo || null,
    };
  });
  for (const m of matches) {
    if (!m.uuid) continue;
    if (!matchIndex.has(m.uuid)) matchIndex.set(m.uuid, { uuid: m.uuid, players: [], map: m.map, date: m.date, results: {}, stats: {} });
    const rec = matchIndex.get(m.uuid);
    if (!rec.players.includes(name)) rec.players.push(name);
    rec.results[name] = m.result;
    rec.stats[name] = m;
  }

  players[name] = {
    nickname: name,
    frontmatter: fm,
    profile,
    lifetime,
    aggregates: agg,
    teamMisc,
    streaks,
    perMap: perMap.map((r) => ({ map: r[0], matches: num(r[1]), winRate: num(r[2]), kd: num(r[3]), adr: num(r[4]) })),
    matches,
  };
  console.log(`${name}: ${matches.length} matches, elo ${fm.elo}, level ${fm.level}`);
}

// Derived stats over last N matches (most recent first as exported)
function aggStats(arr, key) {
  const vals = arr.map((m) => m[key]).filter((v) => v != null && Number.isFinite(v));
  if (!vals.length) return null;
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const sd = vals.length > 1 ? Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / (vals.length - 1)) : 0;
  return { mean: +mean.toFixed(3), sd: +sd.toFixed(3), n: vals.length, min: Math.min(...vals), max: Math.max(...vals) };
}

for (const [name, p] of Object.entries(players)) {
  const last20 = p.matches.slice(0, 20);
  const last50 = p.matches.slice(0, 50);
  const sum = (arr, key) => arr.reduce((a, m) => a + (m[key] || 0), 0);
  p.derived = {
    last20: {
      wins: last20.filter((m) => m.result === "W").length,
      winRate: +(100 * last20.filter((m) => m.result === "W").length / Math.max(1, last20.length)).toFixed(1),
      kd: aggStats(last20, "kd"), adr: aggStats(last20, "adr"), hs: aggStats(last20, "hs"),
      rating: aggStats(last20, "rating"), entrySuccess: aggStats(last20, "entrySuccess"),
      entryRate: aggStats(last20, "entryRate"), sniperKills: aggStats(last20, "sniperKills"),
      firstKills: aggStats(last20, "firstKills"), flashCount: aggStats(last20, "flashCount"),
      utilityDamage: aggStats(last20, "utilityDamage"), mvps: aggStats(last20, "mvps"),
      clutchKills: sum(last20, "clutchKills"),
      clutchAttempts: sum(last20, "oneVoneCount") + sum(last20, "oneVtwoCount"),
      clutchWins: sum(last20, "oneVoneWins") + sum(last20, "oneVtwoWins"),
    },
    last50: {
      wins: last50.filter((m) => m.result === "W").length,
      winRate: +(100 * last50.filter((m) => m.result === "W").length / Math.max(1, last50.length)).toFixed(1),
      kd: aggStats(last50, "kd"), adr: aggStats(last50, "adr"), hs: aggStats(last50, "hs"),
      rating: aggStats(last50, "rating"), entrySuccess: aggStats(last50, "entrySuccess"),
      entryRate: aggStats(last50, "entryRate"), sniperKills: aggStats(last50, "sniperKills"),
      firstKills: aggStats(last50, "firstKills"), flashCount: aggStats(last50, "flashCount"),
      utilityDamage: aggStats(last50, "utilityDamage"), mvps: aggStats(last50, "mvps"),
      clutchKills: sum(last50, "clutchKills"),
      clutchAttempts: sum(last50, "oneVoneCount") + sum(last50, "oneVtwoCount"),
      clutchWins: sum(last50, "oneVoneWins") + sum(last50, "oneVtwoWins"),
    },
    all: {
      sniperKillsPerMatch: aggStats(p.matches, "sniperKills"),
      entryCountPerMatch: aggStats(p.matches, "entryCount"),
      entrySuccess: aggStats(p.matches, "entrySuccess"),
      utilityDamagePerMatch: aggStats(p.matches, "utilityDamage"),
      flashCountPerMatch: aggStats(p.matches, "flashCount"),
    },
  };
}

const shared = [...matchIndex.values()].filter((m) => m.players.length >= 2);
const resultOf = (m) => m.results[NAMES.find((n) => m.results[n])];
const pairs = {};
for (let i = 0; i < NAMES.length; i++) {
  for (let j = i + 1; j < NAMES.length; j++) {
    const a = NAMES[i], b = NAMES[j];
    const ms = shared.filter((m) => m.players.includes(a) && m.players.includes(b));
    const wins = ms.filter((m) => resultOf(m) === "W").length;
    pairs[`${a} + ${b}`] = {
      matches: ms.length,
      wins,
      winRate: ms.length ? +(100 * wins / ms.length).toFixed(1) : null,
      maps: [...new Set(ms.map((m) => m.map))],
    };
  }
}
const fiveStacks = shared.filter((m) => m.players.length === 5);
const fourStacks = shared.filter((m) => m.players.length === 4);
const threeStacks = shared.filter((m) => m.players.length === 3);

const out = {
  generatedAt: new Date().toISOString(),
  source: "FACEIT Data API v4 via C:\\faceit CLI; raw exports in research/raw/*.md",
  players,
  sharedMatches: {
    totalWithAtLeastTwo: shared.length,
    fiveStacks: fiveStacks.map((m) => ({ uuid: m.uuid, map: m.map, date: m.date, result: m.results[NAMES.find((n) => m.results[n])], players: m.players, stats: m.stats })),
    fourStacks: fourStacks.map((m) => ({ uuid: m.uuid, map: m.map, date: m.date, result: m.results[NAMES.find((n) => m.results[n])], players: m.players, stats: m.stats })),
    threeStacks: threeStacks.map((m) => ({ uuid: m.uuid, map: m.map, date: m.date, result: m.results[NAMES.find((n) => m.results[n])], players: m.players, stats: m.stats })),
    pairs,
  },
};
writeFileSync(join(DIR, "summary.json"), JSON.stringify(out, null, 2), "utf8");
console.log(`shared: ${shared.length}, 5-stack: ${fiveStacks.length}, 4-stack: ${fourStacks.length}, 3-stack: ${threeStacks.length}`);
console.log("wrote summary.json");

// ---- compact human/agent report ----
const f = (v, d = 2) => (v == null ? "—" : Number(v).toFixed(d));
const lines = [];
lines.push("# COMPACT DATA SUMMARY — FACEIT API (100 последних матчей на игрока)");
lines.push(`Generated: ${new Date().toISOString()} | shared: ${shared.length} | 5-stack: ${fiveStacks.length} | 4-stack: ${fourStacks.length} | 3-stack: ${threeStacks.length}`);
lines.push("");
for (const name of NAMES) {
  const p = players[name];
  if (!p) continue;
  const d = p.derived;
  lines.push(`## ${name} — ELO ${p.frontmatter.elo} (lvl ${p.frontmatter.level}), lifetime ${p.lifetime["Total Matches"]} matches, WR ${p.lifetime["Win Rate Lifetime"]}%, KD ${p.lifetime["Avg K/D Lifetime"]}, ADR ${p.lifetime["ADR Lifetime"]}, HS ${p.lifetime["HS % Lifetime"]}%`);
  lines.push(`- last20: WR ${d.last20.winRate}% | KD ${f(d.last20.kd?.mean)} ±${f(d.last20.kd?.sd)} | ADR ${f(d.last20.adr?.mean, 1)} ±${f(d.last20.adr?.sd, 1)} | HS ${f(d.last20.hs?.mean, 1)}% | rating ${f(d.last20.rating?.mean)} | entryRate ${f(d.last20.entryRate?.mean)} | entrySuccess ${f(d.last20.entrySuccess?.mean)} | firstKills ${f(d.last20.firstKills?.mean)} | sniperKills ${f(d.last20.sniperKills?.mean)} | flash/маtch ${f(d.last20.flashCount?.mean)} | utilDmg ${f(d.last20.utilityDamage?.mean, 1)} | MVP ${f(d.last20.mvps?.mean)} | clutches ${d.last20.clutchWins}/${d.last20.clutchAttempts}`);
  lines.push(`- last50: WR ${d.last50.winRate}% | KD ${f(d.last50.kd?.mean)} | ADR ${f(d.last50.adr?.mean, 1)} | rating ${f(d.last50.rating?.mean)} | entrySuccess ${f(d.last50.entrySuccess?.mean)} | firstKills ${f(d.last50.firstKills?.mean)} | sniperKills ${f(d.last50.sniperKills?.mean)} | utilDmg ${f(d.last50.utilityDamage?.mean, 1)} | clutches ${d.last50.clutchWins}/${d.last50.clutchAttempts}`);
  const mapLines = p.perMap.map((m) => `${m.map.replace("de_", "")} ${m.matches}m WR${f(m.winRate, 0)}% KD${f(m.kd)} ADR${f(m.adr, 0)}`).join(" | ");
  lines.push(`- maps(100): ${mapLines}`);
  lines.push("");
}
lines.push("## SHARED MATCHES");
const fmtMatch = (m) => {
  const rows = NAMES.filter((n) => m.stats[n]).map((n) => {
    const s = m.stats[n];
    return `${n}: ${s.k}/${s.d}/${s.a} KD${f(s.kd)} ADR${f(s.adr, 0)} rtg${f(s.rating)} E${s.entryWins ?? "—"}/${s.entryCount ?? "—"}`;
  });
  return `- ${m.date} ${m.map.replace("de_", "")} — ${resultOf(m)} | ${rows.join(" | ")}`;
};
const pairLine = ([k, v]) => `- ${k}: ${v.matches} игр, WR ${v.winRate}% (${v.wins}W) — ${v.maps.map((x) => x.replace("de_", "")).join(", ")}`;
lines.push(`### 5-stacks (${fiveStacks.length})`);
fiveStacks.forEach((m) => lines.push(fmtMatch(m)));
lines.push(`### 4-stacks (${fourStacks.length})`);
fourStacks.forEach((m) => lines.push(fmtMatch(m)));
lines.push(`### 3-stacks (${threeStacks.length})`);
threeStacks.forEach((m) => lines.push(fmtMatch(m)));
lines.push("");
lines.push("## PAIRS (shared matches count + winrate in those matches)");
Object.entries(pairs).sort((a, b) => b[1].matches - a[1].matches).forEach((p) => lines.push(pairLine(p)));

const teamMaps = {};
for (const m of shared) {
  const key = m.map;
  if (!teamMaps[key]) teamMaps[key] = { matches: 0, wins: 0, kd: [], adr: [] };
  const t = teamMaps[key];
  t.matches++;
  if (resultOf(m) === "W") t.wins++;
  for (const n of m.players) {
    const s = m.stats[n];
    if (s?.kd != null) t.kd.push(s.kd);
    if (s?.adr != null) t.adr.push(s.adr);
  }
}
lines.push("");
lines.push("## SHARED-MATCH MAP BREAKDOWN (во всех совместных матчах, не только 5-stack)");
for (const [map, t] of Object.entries(teamMaps).sort((a, b) => b[1].matches - a[1].matches)) {
  const avg = (a) => a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(2) : "—";
  lines.push(`- ${map.replace("de_", "")}: ${t.matches} игр, WR ${(100 * t.wins / t.matches).toFixed(0)}%, avg KD ${avg(t.kd)}, avg ADR ${avg(t.adr)}`);
}
writeFileSync(join(DIR, "COMPACT_SUMMARY.md"), lines.join("\n"), "utf8");
console.log("wrote COMPACT_SUMMARY.md");
