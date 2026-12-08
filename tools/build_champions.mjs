// Builds the clue data for "Guess the champion" (guess/data.json) from Riot's Data Dragon:
// a lore passage with the champion's names blanked out, facts from their base stats, their lanes and
// class (from the Draft's own data), and their passive, title and ultimate names.
//   node tools/build_champions.mjs
// Needs internet access to ddragon.leagueoflegends.com, so it runs in .github/workflows/champions.yml.
import fs from "node:fs";
import path from "node:path";
import { loadEngine, ROOT } from "./engine.mjs";

const E = loadEngine();
const get = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} for ${url}`); return r.json(); };
const version = (await get("https://ddragon.leagueoflegends.com/api/versions.json"))[0];
const full = (await get(`https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/championFull.json`)).data;

// ---------- names to blank out of the lore ----------
// every word of the name, plus nicknames and real names the lore uses
const ALIASES = {
  "Nunu & Willump": ["Nunu", "Willump"], "Dr. Mundo": ["Mundo"], "Jarvan IV": ["Jarvan", "Jarvan IV"],
  "Twisted Fate": ["Tobias", "TF"], "Master Yi": ["Yi"], "Lee Sin": ["Lee"], "Xin Zhao": ["Xin", "Zhao"],
  "Tahm Kench": ["Tahm", "Kench"], "Aurelion Sol": ["Aurelion", "Sol"], "Miss Fortune": ["Sarah", "Fortune"],
  "Renata Glasc": ["Renata", "Glasc"], "Kai'Sa": ["Kai'Sa", "Kaisa"], "Kog'Maw": ["Kog'Maw", "Kog"],
  "Rek'Sai": ["Rek'Sai"], "Vel'Koz": ["Vel'Koz"], "Cho'Gath": ["Cho'Gath"], "Kha'Zix": ["Kha'Zix"],
  "K'Sante": ["K'Sante"], "Bel'Veth": ["Bel'Veth"], "Wukong": ["Wukong", "Monkey King"], "LeBlanc": ["LeBlanc", "Leblanc", "Emilia"],
  "Lulu": ["Lulu", "Pix"], "Lux": ["Lux", "Luxanna", "Crownguard"], "Garen": ["Garen"], "Nidalee": ["Nidalee"], "Kindred": ["Kindred", "Lamb", "Wolf"], "Annie": ["Annie", "Tibbers"],
  "Ivern": ["Ivern", "Bramblefoot", "Daisy"], "Yorick": ["Yorick"], "Zilean": ["Zilean"], "Hwei": ["Hwei"],
  "Mordekaiser": ["Mordekaiser", "Mord"], "Fiddlesticks": ["Fiddlesticks", "Fiddle"], "Heimerdinger": ["Heimerdinger", "Heimer", "Cecil"],
  "Blitzcrank": ["Blitzcrank", "Blitz"], "Gangplank": ["Gangplank", "GP"], "Jhin": ["Jhin", "Khada"], "Rell": ["Rell"],
  "Vex": ["Vex"], "Vi": ["Vi"], "Jinx": ["Jinx", "Powder"], "Sion": ["Sion"], "Kled": ["Kled", "Skaarl"],
  "Rammus": ["Rammus"], "Corki": ["Corki"], "Teemo": ["Teemo"], "Shaco": ["Shaco"], "Swain": ["Swain", "Jericho"],
  "Mel": ["Mel", "Medarda"], "Ambessa": ["Ambessa", "Medarda"], "Smolder": ["Smolder"], "Aurora": ["Aurora"],
  "Briar": ["Briar"], "Naafiri": ["Naafiri"], "Milio": ["Milio"], "Nilah": ["Nilah"], "Zeri": ["Zeri"]
};
const words = n => n.replace(/&/g, " ").split(/\s+/).filter(w => w.replace(/[^A-Za-z]/g, "").length >= 3 && !/^(the|and|of|Dr\.)$/i.test(w));
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function redact(text, name){
  const tokens = [...new Set([name, ...words(name), ...(ALIASES[name] || [])])].sort((a, b) => b.length - a.length);
  let out = text;
  for (const t of tokens) out = out.replace(new RegExp(`(?<![A-Za-z'])${escRe(t)}(?:s(?![A-Za-z]))?(?![A-Za-z])`, "gi"), "▢▢▢");
  return {out, leaked: tokens.filter(t => t.length >= 3 && out.toLowerCase().includes(t.toLowerCase()))};
}
const clean = html => html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const sentences = t => t.match(/[^.!?]+[.!?]+["”’)]*\s*/g) || [t];

// a short passage: the first 2 or 3 sentences, at most about 360 characters, starting after any
// sentence that would just be "▢▢▢ is ▢▢▢" noise
function passage(lore, name){
  const {out} = redact(clean(lore), name);
  const ss = sentences(out).map(s => s.trim()).filter(s => s.replace(/▢▢▢/g, "").replace(/[^A-Za-z]/g, "").length > 25);
  let p = "";
  for (const s of ss) { if (p && (p + " " + s).length > 360) break; p = p ? p + " " + s : s; if (p.length > 220) break; }
  return p;
}

// ---------- facts from base stats ----------
const RESOURCE = r => !r || r === "None" ? "uses no resource" : /blood well/i.test(r) ? "uses a Blood Well instead of mana" : `uses ${r}`;
const all = Object.values(full);
const rankOf = (key, c, desc = true) => { const v = all.map(x => x.stats[key]).sort((a, b) => desc ? b - a : a - b); return v.indexOf(c.stats[key]) + 1; };
function facts(c){
  const melee = c.stats.attackrange <= 250, out = [];
  out.push(`${melee ? "Melee" : "Ranged"} (${c.stats.attackrange} attack range), ${RESOURCE(c.partype)}`);
  const ms = rankOf("movespeed", c), hp = rankOf("hp", c), lowHp = rankOf("hp", c, false), range = rankOf("attackrange", c);
  if (!melee && range <= 5) out.push(`one of the 5 longest attack ranges in the game`);
  else if (ms <= 10) out.push(`one of the 10 fastest champions at level 1 (${c.stats.movespeed} move speed)`);
  else if (hp <= 10) out.push(`one of the 10 champions with the most starting health (${c.stats.hp})`);
  else if (lowHp <= 10) out.push(`one of the 10 champions with the least starting health (${c.stats.hp})`);
  return out.join("; ");
}

// ---------- lanes and class, from the Draft's data ----------
const LANE = {top: "top", jungle: "jungle", mid: "mid", adc: "bot (ADC)", support: "support"};
function lanes(name){
  const roles = E.ROLES.map(r => r.key).filter(r => E.POOL[r].includes(name));
  const main = roles.filter(r => E.ROLE_TIER[r][name] && E.ROLE_TIER[r][name] !== "U");
  return (main.length ? main : roles).map(r => LANE[r]);
}
const list = a => a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

// ---------- build ----------
const champs = [], problems = [];
for (const c of Object.values(full).sort((a, b) => a.name.localeCompare(b.name))) {
  const name = c.name, ours = E.CHAMPS[name];
  const lore = passage(c.lore || c.blurb, name);
  const check = redact(lore, name);
  for (const [what, text] of [["passive", c.passive.name], ["ultimate", c.spells[3].name]]) {
    const r = redact(text, name); if (r.leaked.length) problems.push(`${name}: name still visible in ${what}`);
  }
  if (!lore || check.leaked.length) problems.push(`${name}: ${!lore ? "no lore passage" : "name still visible: " + check.leaked.join(", ")}`);
  const ln = lanes(name), cls = ours ? (E.CLASS_NAME[ours.cls] || "") : "";
  champs.push({
    name, id: c.id, title: c.title,
    lore,
    facts: facts(c),
    role: ln.length ? `Plays ${list(ln)}${cls ? ` as ${/^[AEIOU]/.test(cls) ? "an" : "a"} ${cls.toLowerCase()}` : ""}` : (cls ? `${/^[AEIOU]/.test(cls) ? "An" : "A"} ${cls.toLowerCase()}` : c.tags.join(" and ")),
    passive: redact(c.passive.name, name).out,
    ult: redact(c.spells[3].name, name).out,
    // for the hints on wrong guesses
    lanes: ln, cls, ranged: c.stats.attackrange > 250, partype: c.partype || "None"
  });
}
const outFile = path.join(ROOT, "guess", "data.json");
fs.mkdirSync(path.dirname(outFile), {recursive: true});
fs.writeFileSync(outFile, JSON.stringify({version, built: new Date().toISOString().slice(0, 10), champs}));
console.log(`Guess the champion: ${champs.length} champions from Data Dragon ${version} -> guess/data.json (${(fs.statSync(outFile).size / 1024).toFixed(0)} KB)`);
if (problems.length) { console.log("Needs a look:\n  " + problems.join("\n  ")); }
