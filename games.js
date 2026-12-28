/* LaneLock's daily puzzles, and today's progress in each one (read from this browser's saved results).
   Used by the results screens ("Still to play today") so every puzzle links to the others. */
(function(){
  const today = () => new Date().toISOString().slice(0, 10);
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e) { return null; } };
  const count = a => Array.isArray(a) ? a.length : 0;
  const right = a => Array.isArray(a) ? a.filter(Boolean).length : 0;
  // status(): {done, started, text}
  const GAMES = [
    {id: "draft", name: "Draft", href: "/play/", desc: "Counter today's five enemies.",
     status(){ const d = read("leaguesim:daily"); return d && d.date === today() && typeof d.win === "boolean"
       ? {done: true, text: d.win ? "You won today's draft" : "You lost today's draft"} : {done: false, text: "Today's draft is waiting"}; }},
    {id: "matchups", name: "Who wins the lane?", href: "/matchups/", desc: "Pick the winner of five matchups, one per lane.",
     status(){ const r = read("wwl:daily:" + today()), s = r && r.n === 5 ? r : null, n = count(s && s.answers);
       return n >= 5 ? {done: true, text: `You scored ${right(s.answers)}/5 today`} : {done: false, started: n > 0, text: n ? `${n} of 5 answered today` : "Five matchups are ready"}; }},
    {id: "guess", name: "Guess the champion", href: "/guess/", desc: "Name the champion from their lore and facts.",
     status(){ const s = read("gtc:daily:" + today()), n = count(s && s.guesses);
       if (s && s.solved) return {done: true, text: `Solved in ${n} of 6 today`};
       if (n >= 6) return {done: true, text: "Not solved today"};
       return {done: false, started: n > 0, text: n ? `${n} of 6 guesses used today` : "Today's champion is waiting"}; }},
    {id: "counter", name: "Counter pick", href: "/counter/", desc: "Counter five enemies, one per lane.",
     status(){ const s = read("cp:daily:" + today()), n = count(s && s.picks), pts = Math.max(0, Math.floor(Number(s && s.score) || 0));
       return n >= 5 ? {done: true, text: `You scored ${pts}/500 today`} : {done: false, started: n > 0, text: n ? `${n} of 5 rounds played today` : "Five enemies are waiting"}; }}
  ];
  // Days in a row with at least one daily puzzle finished, shared by all four puzzles.
  // Worked out from the saved results, so days played before this existed count too.
  // Kept as {cur, best, last}: a run of `cur` days ending on `last`.
  const DAY = 864e5, isDay = d => typeof d === "string" && /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d));
  const shift = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * DAY).toISOString().slice(0, 10);
  function finishedDays(){
    const days = new Set(), t = today();
    const run = r => { if (r && isDay(r.last)) for (let i = 0, n = Math.min(3650, Math.floor(Number(r.cur) || 0)); i < n; i++) days.add(shift(r.last, -i)); };
    run(read("lanelock:streak")); run(read("leaguesim:dstreak"));
    const d = read("leaguesim:daily"); if (d && isDay(d.date) && typeof d.win === "boolean") days.add(d.date);
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const m = /^(wwl|gtc|cp):daily:(.+)$/.exec(localStorage.key(i));
        if (!m || !isDay(m[2]) || days.has(m[2])) continue;
        const r = read(m[0]); if (!r) continue;
        // the first lane sets had ten matchups and didn't save a size
        const done = m[1] === "wwl" ? count(r.answers) >= (Number(r.n) || 10) : m[1] === "gtc" ? !!r.solved || count(r.guesses) >= 6 : count(r.picks) >= 5;
        if (done) days.add(m[2]);
      }
    } catch(e) {}
    days.forEach(x => { if (x > t) days.delete(x); });
    return days;
  }
  // {cur, best, today}: today says whether a puzzle has been finished today
  function streak(){
    const days = finishedDays(), t = today(), old = read("lanelock:streak"), ds = read("leaguesim:dstreak");
    let best = Math.max(0, Math.floor(Number(old && old.best) || 0), Math.floor(Number(ds && ds.best) || 0)), cur = 0, prev = "", last = "";
    [...days].sort().forEach(d => { cur = prev && shift(prev, 1) === d ? cur + 1 : 1; best = Math.max(best, cur); prev = last = d; });
    if (last && !(old && old.cur === cur && old.best === best && old.last === last)) try { localStorage.setItem("lanelock:streak", JSON.stringify({cur, best, last})); } catch(e) {}
    return {cur: last === t || last === shift(t, -1) ? cur : 0, best, today: last === t};
  }
  function streakText(s){
    if (!s.cur) return "";
    if (!s.today) return "Finish any puzzle today to keep it going.";
    return s.cur === 1 ? "Finish any puzzle tomorrow to make it two." : s.cur >= s.best ? "That's your longest yet. Come back tomorrow to extend it." : `Your longest is ${s.best} days. Come back tomorrow to extend it.`;
  }
  function streakHTML(){
    const s = streak(); if (!s.cur) return "";
    return `<p class="dstreak${s.today ? " on" : ""}"><b>${s.cur}-day streak</b> <span>${streakText(s)}</span></p>`;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  // Cards for the games you haven't finished today (never the current one).
  // Once every game is done, a short note instead.
  function moreHTML(currentId){
    const left = GAMES.filter(g => g.id !== currentId).map(g => ({g, s: g.status()})).filter(x => !x.s.done);
    if (!left.length) return `<section class="moregames" aria-label="More daily puzzles">${streakHTML()}<h3>That's every puzzle for today</h3>`
      + `<p class="alldone">You've played all of LaneLock's daily puzzles. New ones start at midnight UTC.</p></section>`;
    return `<section class="moregames" aria-label="More daily puzzles">${streakHTML()}<h3>Still to play today</h3>${left.map(({g, s}) =>
      `<a class="xgame" href="${g.href}"><span class="xg-t">${ICON[g.id]}${esc(g.name)}</span><span class="xg-d">${esc(g.desc)}</span>`
      + `<span class="xg-s">${esc(s.text)}</span><span class="xg-go">${s.started ? "Keep going" : "Play"}</span></a>`).join("")}</section>`;
  }
  // Small icons matching the homepage buttons (each has a dark outline so it reads on gold too).
  const ICON = {
    draft: `<svg class="pz-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E7B53C" stroke="#0F1D2C" stroke-width="1.5"/><path d="M9 11V9.2a3 3 0 0 1 6 0V11" fill="none" stroke="#1a1405" stroke-width="1.8" stroke-linecap="round"/><rect x="7.6" y="10.6" width="8.8" height="6.6" rx="1.6" fill="#1a1405"/></svg>`,
    matchups: `<svg class="pz-ic" viewBox="0 0 30 24" aria-hidden="true"><circle cx="9.5" cy="12" r="8" fill="#1C3249" stroke="#4EA1DF" stroke-width="2.4"/><circle cx="20.5" cy="12" r="8" fill="#1C3249" stroke="#E35B4F" stroke-width="2.4"/></svg>`,
    guess: `<svg class="pz-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1C3249" stroke="#E7B53C" stroke-width="2"/><path d="M9.2 9.3a2.9 2.9 0 1 1 4.2 2.6c-.9.5-1.4 1.1-1.4 2.1v.6" fill="none" stroke="#E7B53C" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.35" fill="#E7B53C"/></svg>`,
    counter: `<svg class="pz-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E7B53C" stroke="#0F1D2C" stroke-width="1.5"/><circle cx="12" cy="12" r="5" fill="none" stroke="#1a1405" stroke-width="2"/><path d="M12 4.5v4M12 15.5v4M4.5 12h4M15.5 12h4" stroke="#1a1405" stroke-width="2" stroke-linecap="round"/></svg>`
  };

  // A row of all four puzzles at the top of each puzzle page, so you can switch at any point.
  const SHORT = {draft: "Draft", matchups: "Who wins the lane?", guess: "Guess the champion", counter: "Counter pick"};
  function switcherHTML(currentId){
    return GAMES.map(g => {
      const s = g.status(), cur = g.id === currentId;
      const mark = s.done ? `<span class="pz-done" aria-label="done today">✓</span>` : s.started ? `<span class="pz-dot" aria-label="in progress"></span>` : "";
      return `<a href="${g.href}"${cur ? ' aria-current="page"' : ""}>${ICON[g.id]}<span>${esc(SHORT[g.id])}</span>${mark}</a>`;
    }).join("");
  }
  function mountSwitcher(){
    document.querySelectorAll("[data-puzzles]").forEach(el => { el.innerHTML = switcherHTML(el.dataset.puzzles); });
  }
  mountSwitcher();
  streak(); // record any finished day from saved results
  // keep the ticks current when a puzzle is finished on this page or in another tab
  addEventListener("storage", mountSwitcher);
  window.LaneLockGames = {streak, streakHTML, GAMES, ICON, moreHTML, switcherHTML, refreshSwitcher: mountSwitcher, status: id => GAMES.find(g => g.id === id).status()};
})();
