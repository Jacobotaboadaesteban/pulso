import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { weeklyProgress } from "../lib/focus.ts";

// Example records only. Render the real weeklyProgress function's result.
const workout = (date) => ({ kind: "workout", data: { date } });
const workouts = ["2026-12-01", "2026-12-01", "2026-12-02", "2026-12-04"].map(workout);
const monday = "2026-11-30";
const result = weeklyProgress(workouts, monday, "2026-12-06");
const next = weeklyProgress(workouts, "2026-12-07", "2026-12-07");
assert.equal(result.days, 3);
assert.equal(result.left, 1);
assert.equal(next.days, 0);
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const boxes = days.map((d, i) => {
  const x = 68 + i * 95;
  const date = new Date(Date.parse(monday) + i * 86400000).toISOString().slice(0, 10);
  const count = workouts.filter(r => r.data.date === date).length;
  return `<g transform="translate(${x} 203)"><rect width="83" height="84" rx="12" fill="${count ? "#d8ead8" : "#f1f3ee"}"/>
  <text x="41.5" y="23" text-anchor="middle" font-size="16" fill="#46634d">${d}</text>
  <text x="41.5" y="51" text-anchor="middle" font-size="25" font-weight="700" fill="#173f32">${count ? count : "–"}</text>
  <text x="41.5" y="72" text-anchor="middle" font-size="11.5" fill="#547460">${count === 1 ? "session" : count > 1 ? "sessions" : ""}</text></g>`;
}).join("");
const segments = Array.from({length: 4}, (_, i) =>
  `<rect x="${810 + i * 76}" y="254" width="62" height="12" rx="6" fill="${i < result.days ? "#d4eaa7" : "#597566"}"/>`
).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="478" viewBox="0 0 1200 478" role="img" aria-labelledby="title">
<title id="title">Pulso computed example. Four sessions on three distinct days count as three of four days. The next week starts at zero.</title>
<rect width="1200" height="478" rx="18" fill="#eef2ed"/>
<g font-family="system-ui, Arial, sans-serif">
<rect x="26" y="26" width="1148" height="86" rx="13" fill="#16392f"/>
<text x="55" y="61" fill="#d4eaa7" font-size="16" font-weight="700" letter-spacing="2">PULSO    /    WEEKLY GOALS</text>
<text x="55" y="91" fill="#fffdf3" font-size="24" font-weight="700">A week in motion</text>
<text x="1139" y="62" fill="#dbe9df" text-anchor="end" font-size="14">Computed example · sample records</text>
<rect x="26" y="128" width="730" height="324" rx="14" fill="#ffffff"/>
<text x="55" y="169" fill="#13392e" font-size="25" font-weight="700">Workout records</text>
<text x="722" y="169" fill="#5a7365" text-anchor="end" font-size="15">30 Nov – 6 Dec 2026</text>
${boxes}
<path d="M204 292V318H344" fill="none" stroke="#698b69" stroke-width="2"/>
<circle cx="204" cy="292" r="4" fill="#698b69"/>
<rect x="55" y="332" width="674" height="95" rx="10" fill="#f3f6f1"/>
<text x="76" y="363" fill="#173f32" font-weight="700" font-size="19">Tuesday has two sessions.</text>
<text x="76" y="393" fill="#4a6255" font-size="18">The weekly goal counts Tuesday only once.</text>
<rect x="774" y="128" width="400" height="324" rx="14" fill="#23493c"/>
<text x="810" y="169" fill="#d4eaa7" font-size="17" font-weight="700">WEEKLY PROGRESS</text>
<text x="810" y="234" fill="#fffdf3" font-size="57" font-weight="700">${result.days}<tspan font-size="26" fill="#bed4c3"> / 4 days</tspan></text>
${segments}
<text x="810" y="301" fill="#e1eddf" font-size="18">${result.left} day to reach the goal</text>
<path d="M810 326H1136" stroke="#608273"/>
<text x="810" y="360" fill="#c6d9cd" font-size="15">NEXT MONDAY · NEW WEEK</text>
<text x="810" y="409" fill="#fffdf3" font-size="32" font-weight="700">${next.days} / 4 days</text>
<text x="1136" y="409" fill="#c6d9cd" font-size="14" text-anchor="end">History retained</text>
</g></svg>`;
writeFileSync(new URL("./weekly-demo.svg", import.meta.url), svg);
