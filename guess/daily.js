/* "Guess the champion" daily answer. Shared by the puzzle, the homepage and the answer archive.
   One champion a day, the same for everyone. Champions come from a fixed shuffled rotation,
   so nobody repeats until every champion has had a day. */
(function(){
  const LAUNCH = "2026-12-08"; // Guess the champion #1
  const MAX_GUESSES = 6;       // one clue is shown at the start and another after each wrong guess
  function hashStr(s){ let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const dailyNumber = d => Math.max(1, Math.round((Date.parse(d + "T00:00:00Z") - Date.parse(LAUNCH + "T00:00:00Z")) / 864e5) + 1);
  function rotation(data){
    const list = data.champs.map(c => c.name).sort(), rng = mulberry32(hashStr("guess-rotation"));
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }
  const byName = (data, n) => data.champs.find(c => c.name === n);
  function daily(data, date){ const rot = rotation(data); return byName(data, rot[(dailyNumber(date) - 1) % rot.length]); }
  function random(data){ return data.champs[Math.floor(Math.random() * data.champs.length)]; }
  // the clues, from hardest to easiest
  function clues(c){
    return [
      {label: "From their lore", text: c.lore},
      {label: "Facts", text: c.facts.charAt(0).toUpperCase() + c.facts.slice(1) + "."},
      {label: "On the Rift", text: c.role + "."},
      {label: "Passive", text: c.passive},
      {label: "Title", text: c.title.charAt(0).toUpperCase() + c.title.slice(1)},
      {label: "Ultimate", text: c.ult}
    ];
  }
  window.GuessDaily = {daily, random, clues, dailyNumber, byName, LAUNCH, MAX_GUESSES};
})();
