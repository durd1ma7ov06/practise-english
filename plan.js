"use strict";
/* Kunlik reja, so'z mashqlari, haqiqiy film sahnalari */
DAYS.forEach(d => d.words.forEach(w => { w.day = d.n; WORDS.set(w.en, w); }));
Object.assign(S, { plan: S.plan || null, reels: S.reels || {}, bbc: S.bbc || {} });
const frame = (r, t, w = 330) => { const m = r.file.match(/^(.*\/commons)\/(.\/..)\/([^/]+)$/); return `${m[1]}/thumb/${m[2]}/${m[3]}/${w}px-seek%3D${Math.round(t)}-${m[3]}.jpg`; };
/* Sahnani oldindan tayyorlab turish (server fonida) */
const warmed = new Set(), warm = (i, j, sec) => { if (location.protocol === "file:") return; const L = REELS[i]?.full[j]?.lines, key = i + ":" + j + ":" + (sec || ""); if (!L || warmed.has(key)) return; warmed.add(key); segsOf(L).slice(0, sec ? 1 : 99).forEach(g => { const a = Math.max(0, Math.floor(g[0] - 1)); fetch(`/tayyor/${i}/${a}/${Math.ceil(sec ? a + sec : g[1] + 1)}`).catch(() => {}); }); };
const reelKey = (i, j) => REELS[i].title + "#" + j, fullKey = (i, k) => REELS[i].title + "@" + k;
/* Eski qisqa sahnalardagi natijalar 25 satrli sahnalarga bir marta ko'chiriladi */
S.reelAt ||= {};
if (!S.v25) {
  REELS.forEach((r, i) => r.full.forEach((x, k) => {
    const got = x.from.map((j, n) => [n, S.reels[reelKey(i, j)]]).filter(([n, a]) => x.from[n] >= 0 && a !== undefined); if (!got.length) return;
    const acc = got.reduce((a, g) => a + g[1], 0) / got.length;
    if (got.length === x.from.filter(j => j >= 0).length) S.reels[fullKey(i, k)] = Math.round(acc); else S.reelAt[fullKey(i, k)] = { done: got.map(g => g[0]), hit: Math.round(got.length * acc / 5), miss: Math.round(got.length * (100 - acc) / 5), ms: 0, chars: 0, hard: [] };
  }));
  if (S.plan) Object.entries(S.plan.done).forEach(([d, x]) => { const [a, b] = d % 2 ? ["scene", "bbc"] : ["bbc", "scene"], v = Math.max(x[a] ?? -1, x[b] ?? -1); if (v >= 0) x[a] = v; });
  S.v25 = 1; save();
}

/* ---------- Sahna: eshitib yozish ---------- */
async function showReel(fi, si) {
  room.className = "cinema"; const my = ++visit, alive = () => my === visit; risky = false; keys = null; if (synth) synth.cancel();
  if (!S.modeSet) S.mode = "hear";
  const r = REELS[fi], sc = r.full[si], cues = sc.lines.map(([start, end, text, uz, again], n) => ({ start, end, text, uz, who: again ? "Takrorlash" : n && start - sc.lines[n - 1][1] > 12 ? "Keyingi lavha" : "" })), key = fullKey(fi, si), saved = S.reelAt[key], pos = { i: 0, done: new Set(saved?.done) }; let timer = 0, dead = false;
  const ui = typist(`<video playsinline preload="auto" src="${location.protocol === "file:" ? r.src : "/kino/" + fi}"></video><div class="wait">Video yuklanmoqda...</div>`, cues.length, x => clip(x)), v = $("video", ui.s), note = $(".wait", ui.s);
  while (pos.done.has(pos.i)) pos.i++; if (saved) Object.assign(ui.stat, { hit: saved.hit, miss: saved.miss, ms: saved.ms, chars: saved.chars, hard: [...saved.hard] });
  ui.onLine = () => { pos.done.add(pos.i); const { hit, miss, ms, chars, hard } = ui.stat; S.reelAt[key] = { done: [...pos.done], hit, miss, ms, chars, hard: hard.slice(-20) }; save(); };
  ui.s.classList.add("tube"); v.oncontextmenu = e => e.preventDefault();
  const ready = () => { note.hidden = true; }; v.onplaying = v.oncanplay = ready; v.onwaiting = () => { note.hidden = false; };
  setTimeout(() => { if (alive() && !note.hidden && !dead) note.textContent = "Video birinchi marta yuklanmoqda, biroz kuting. Yozishni boshlashingiz mumkin."; }, 3500);
  setTimeout(() => { if (alive()) { warm(fi, si); if (r.full[si + 1]) warm(fi, si + 1, 14); } }, 2500);
  v.onerror = () => { if (alive()) { dead = true; note.hidden = false; note.textContent = "Video ochilmadi. Internetni tekshirib, \"Qayta ko'rish\"ni bosing."; } };
  const span = (a, b, rate) => new Promise(done => {
    clearInterval(timer); if (dead) { dead = false; note.textContent = "Video yuklanmoqda..."; v.load(); } v.playbackRate = rate; v.currentTime = Math.max(0, a); const p = v.play(); if (p) p.catch(() => {});
    timer = setInterval(() => { if (!alive()) { clearInterval(timer); v.pause(); return done(); } if (!v.seeking && v.currentTime >= b) { clearInterval(timer); v.pause(); done(); } }, 40);
  });
  const clip = (rate = 1) => { const c = cues[pos.i], nx = cues[pos.i + 1]; return span(c.start - (pos.i ? .12 : .8), Math.min(c.end + .2, nx ? Math.max(nx.start - .02, c.end) : 1e9), rate < 1 ? .7 : 1); };
  if (!await dictate(ui, cues, pos, clip, alive)) return;
  // Sahna to'liq, endi matni bilan
  clearInterval(timer); risky = false; progress(1); const typed = ui.stat.lines > 0, all = pos.done.size === cues.length;
  if (typed && all) {
    $(".tools", ui.s).hidden = true; $(".typeline input", ui.s).disabled = true; let skip; const skipped = new Promise(z => skip = z);
    const b = dock(`<p>Endi sahnani to'xtovsiz tomosha qiling.</p><button class="btn">O'tkazib yuborish</button>`); b.onclick = () => skip(); b.focus({ preventScroll: true });
    const show = setInterval(() => { if (!alive()) return clearInterval(show); const c = cues.findLast(x => x.who !== "Takrorlash" && v.currentTime >= x.start - .1); if (c) ui.caption(c.text, c.uz || "", ""); }, 120);
    let over = false; await Promise.race([(async () => { for (const [a, b] of segsOf(sc.lines)) { if (over || !alive()) return; await span(a - .4, b + .4, 1); } })(), skipped]); over = true; clearInterval(show); clearInterval(timer); v.pause(); if (!alive()) return;
  }
  const { acc, cpm } = report(ui.stat); let xp = 0; visit++;
  if (typed) { xp = all ? (key in S.reels ? 15 : 40) + Math.round(acc / 5) : ui.stat.lines; if (all) S.reels[key] = Math.max(S.reels[key] || 0, acc); earn(xp); }
  if (all) { delete S.reelAt[key]; save(); planReport("scene", key, acc); planReport("bbc", key, acc); }
  const hard = [...new Set(ui.stat.hard)].slice(0, 14);
  stage(`<div class="credits"><h2>${typed ? `${acc}% aniqlik` : "Hali satr yozilmadi"}</h2>${typed ? `<ul class="facts"><li>${esc(r.title)}, ${si + 1}-sahna</li><li>Tezlik: daqiqasiga ${cpm} belgi</li><li>+${xp} ball</li>${all ? "" : `<li>${pos.done.size} / ${cues.length} satr yozildi. Keyingi safar qolgan joyidan davom etasiz.</li>`}</ul>` : ""}${hard.length ? `<h3>Qiynalgan so'zlaringiz</h3><div class="miss">${hard.map(w => `<button>${esc(w)}</button>`).join("")}</div>` : ""}<p class="src2">${esc(r.title)} (${r.year}), ${esc(r.by)}. ${esc(r.lic)}. <a href="${r.page}" target="_blank" rel="noopener">Manba</a></p></div>`);
  $$(".miss button", room).forEach(b => b.onclick = () => voiceAs(b.textContent, { v: 0 }, .8)); if (typed) { sfx.win(); if (acc >= 70) sparks($(".credits h2", room)); }
  const same = REELS.map((x, i) => i).filter(i => REELS[i].kind === r.kind), nx = r.full[si + 1] ? [fi, si + 1] : [same[(same.indexOf(fi) + 1) % same.length], 0];
  hub = cinemaHall; const b = dock(`<button class="btn plain" data-hall>Zalga qaytish</button><button class="btn plain" data-re>${all ? "Qayta yozish" : "Davom ettirish"}</button><button class="btn" data-nx>Keyingi sahna</button>`);
  $("[data-hall]", room).onclick = cinemaHall; $("[data-re]", room).onclick = () => showReel(fi, si); $("[data-nx]", room).onclick = () => showReel(...nx); b.blur();
}
function reelPage(fi) {
  visit++; risky = false; keys = null; room.className = "cinema"; const r = REELS[fi];
  const s = stage(`<h2>${esc(r.title)}</h2><p>${r.year}. ${esc(r.uz)}. Video har replikadan keyin to'xtaydi, siz eshitganingizni yozasiz.</p><div class="wallp">${r.full.map((x, j) => `<button class="poster" data-j="${j}"><img src="${frame(r, x.lines[0][0] + 1)}" alt="" loading="lazy" width="330" height="186"><span><b>${j + 1}-sahna</b><span>${x.level}, ${S.reelAt[fullKey(fi, j)] ? `${S.reelAt[fullKey(fi, j)].done.length} / ` : ""}${x.lines.length} satr${fullKey(fi, j) in S.reels ? `. Aniqlik ${S.reels[fullKey(fi, j)]}%` : ""}</span></span></button>`).join("")}</div><p class="src2">${esc(r.by)}. ${esc(r.lic)}. <a href="${r.page}" target="_blank" rel="noopener">Manba</a></p>`);
  r.full.forEach((x, j) => { if (!(fullKey(fi, j) in S.reels) && j < 4) warm(fi, j, 14); });
  s.className = "stage hallwide"; dock(`<button class="btn plain">Zalga qaytish</button>`).onclick = cinemaHall;
  $$("[data-j]", s).forEach(b => b.onclick = () => showReel(fi, +b.dataset.j));
}

/* ---------- So'z mashqi ---------- */
const gapEx = w => { const i = w.ex.toLowerCase().indexOf(w.en.toLowerCase()); return i < 0 ? "" : w.ex.slice(0, i) + "_____" + w.ex.slice(i + w.en.length); };
const allWords = () => [...WORDS.values()];
const near = (w, f) => { const pool = (w.day ? DAYS[w.day - 1].words.concat(DAYS[w.day % 30].words) : allWords()).filter(o => o !== w && o.uz !== w.uz && o.en !== w.en); return pick(pool, 3).map(o => o[f]); };
const qMean = w => ({ k: "choice", q: w.en, say: w.en, auto: true, a: w.uz, opts: [w.uz, ...near(w, "uz")], why: w.ex, w });
const qWord = w => gapEx(w) ? { k: "gap", q: w.ex.slice(0, w.ex.toLowerCase().indexOf(w.en.toLowerCase())) + "___" + w.ex.slice(w.ex.toLowerCase().indexOf(w.en.toLowerCase()) + w.en.length), a: w.en, opts: [w.en, ...near(w, "en")], why: w.uz, w } : qMean(w);
const qType = w => ({ k: "type", uz: w.uz, en: w.en, hint: gapEx(w), w });
function drill(list, end) {
  const queue = [...list], total = list.length; let ok = 0, n = 0, left = total; const bad = new Set(), my = visit; risky = true;
  const next = () => {
    if (my !== visit) return; const q = queue.shift(); if (!q) { risky = false; progress(1); return end(Math.round(ok / total * 100), bad); }
    play(q, r => { if (!q.again) { n++; if (r) ok++; else bad.add(q.w.en); } if (r) left--; else queue.splice(Math.min(4, queue.length), 0, { ...q, again: true }); progress(1 - left / total); next(); });
  };
  progress(0); next();
}
const schedule = (en, good) => { const c = S.cards[en] ||= { box: 0, due: dayStr(1) }; if (good) { c.box = Math.min(c.box + 1, 4); c.due = dayStr([1, 3, 7, 16, 40][c.box]); } else { c.box = 0; c.due = dayStr(1); c.miss = (c.miss || 0) + 1; } };
function finishDrill(title, acc, need, bad, type, id, xp) {
  earn(xp); planReport(type, id, acc);
  stage(`<div class="done"><div class="bigpane">${cat()}</div><div><h2>${title}</h2><ul class="facts"><li>Birinchi urinishda ${acc}% to'g'ri</li><li>+${xp} ball</li>${acc < need ? `<li>Topshiriq bajarilishi uchun kamida ${need}% kerak. Yana bir marta urinib ko'ring.</li>` : ""}</ul></div>${bad.size ? `<div class="chips">${[...bad].map(w => `<span>${esc(w)}: ${esc(WORDS.get(w).uz)}</span>`).join("")}</div>` : ""}</div>`);
  acc >= need ? (sfx.win(), sparks($(".bigpane", room))) : tone([440, 392]);
}
function startWords(d) {
  visit++; room.className = ""; risky = false; keys = null; const W = DAYS[d - 1].words; let i = 0;
  const show = () => {
    if (i === W.length) return drill([...shuffle(W).map(qMean), ...shuffle(W).map((w, k) => k % 2 ? qWord(w) : qType(w)), ...shuffle(W).slice(0, 8).map(qType)], (acc, bad) => {
      W.forEach(w => { S.cards[w.en] ||= { box: 0, due: dayStr(1) }; if (bad.has(w.en)) S.cards[w.en].miss = (S.cards[w.en].miss || 0) + 1; }); finishDrill(`${W.length} ta yangi so'z`, acc, 80, bad, "words", d, 30);
      dock(`<button class="btn plain" data-a>Qayta ishlash</button><button class="btn" data-l>Lug'atga o'tish</button>`); $("[data-a]", room).onclick = () => startWords(d); $("[data-l]", room).onclick = vocabHub;
    });
    const w = W[i], at = w.ex.toLowerCase().indexOf(w.en.toLowerCase()); progress(i / W.length * .3);
    stage(`<div class="word"><p class="task">${esc(DAYS[d - 1].theme)}, ${i + 1} / ${W.length}</p><div class="big${w.en.length > 11 ? " long" : ""}">${esc(w.en)}</div><p class="uz">${esc(w.uz)}</p><div class="row">${sayBtn(w.en)}<div><p class="exline">${esc(w.ex.slice(0, at))}<b>${esc(w.ex.slice(at, at + w.en.length))}</b>${esc(w.ex.slice(at + w.en.length))}</p></div></div></div>`);
    if (!RM.matches) $(".big", room).animate([{ transform: "translateY(.4em) rotate(2deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.3,1.6,.5,1)" });
    speak(w.en, $(".say", room)); dock(`${i ? '<button class="btn plain" data-p>Orqaga</button>' : "<span></span>"}<button class="btn" data-n>${i === W.length - 1 ? "Mashqqa o'tish" : "Keyingi"}</button>`);
    const p = $("[data-p]", room); if (p) p.onclick = () => { i--; show(); }; const n = $("[data-n]", room); n.onclick = () => { i++; show(); }; n.focus({ preventScroll: true });
  };
  show();
}
function startCheck(list, type, id, title, need) {
  visit++; room.className = ""; keys = null; const L = list.map(e => WORDS.get(e)).filter(Boolean);
  drill(L.map((w, i) => (S.cards[w.en]?.box || 0) >= 1 || i % 2 ? qType(w) : qWord(w)), (acc, bad) => {
    L.forEach(w => schedule(w.en, !bad.has(w.en))); save(); finishDrill(title, acc, need, bad, type, id, 5 + L.length); dock(`<span></span><button class="btn" data-l>Lug'atga o'tish</button>`); $("[data-l]", room).onclick = vocabHub;
  });
}
function vocabHub() {
  visit++; risky = false; keys = null; room.className = "study"; progress(0); hub = vocabHub; markNav("vocab"); const C = Object.entries(S.cards).filter(([k]) => WORDS.has(k)), solid = C.filter(([, c]) => c.box >= 3).length, d = due(), hard = C.filter(([, c]) => c.miss).sort((a, b) => b[1].miss - a[1].miss).slice(0, 16).map(x => x[0]);
  const s = stage(`<h2>Lug'atim</h2><p>So'z yozib tekshiriladi. To'g'ri yozsangiz 3, 7, 16 va 40 kundan keyin qaytadi, adashsangiz ertaga.</p>
    <div class="tally"><div><b>${C.length}</b>o'rganilmoqda</div><div><b>${solid}</b>mustahkam</div><div><b>${d.length}</b>bugun takrorlanadi</div></div>
    <div class="acts"><button class="btn" data-r ${d.length ? "" : "disabled"}>${d.length ? `Takrorlash: ${Math.min(24, d.length)} ta so'z` : "Bugun takrorlaydigan so'z yo'q"}</button>${hard.length ? `<button class="btn plain" data-h>Qiyin so'zlar: ${hard.length} ta</button>` : ""}</div>
    <input type="search" class="find" placeholder="So'z qidirish: inglizcha yoki o'zbekcha" aria-label="So'z qidirish"><div class="lex"></div>`); s.className = "stage list"; dock("");
  $("[data-r]", s).onclick = () => startCheck(shuffle(d).slice(0, 24), "review", null, "Takrorlash tugadi", 60); const h = $("[data-h]", s); if (h) h.onclick = () => startCheck(hard, "hard", null, "Qiyin so'zlar", 60);
  const lex = $(".lex", s), row = w => `<li><b>${esc(w.en)}</b><span>${esc(w.uz)}</span><i class="lv${S.cards[w.en] ? S.cards[w.en].box : "-"}" title="${S.cards[w.en] ? `Daraja ${S.cards[w.en].box} / 4` : "Hali boshlanmagan"}"></i></li>`;
  const paint = f => { lex.innerHTML = f ? `<ul>${allWords().filter(w => (w.en + " " + w.uz).toLowerCase().includes(f)).slice(0, 60).map(row).join("") || "<li>Bunday so'z yo'q.</li>"}</ul>` : DAYS.map(x => `<details><summary>${x.n}-kun. ${esc(x.theme)}<span>${x.words.filter(w => S.cards[w.en]).length} / ${x.words.length}</span></summary><ul>${x.words.map(row).join("")}</ul><button class="btn plain" data-d="${x.n}">Shu so'zlarni o'rganish</button></details>`).join(""); $$("[data-d]", lex).forEach(b => b.onclick = () => startWords(+b.dataset.d)); };
  paint(""); $(".find", s).oninput = e => paint(e.target.value.trim().toLowerCase());
}

/* ---------- 30 kunlik reja ---------- */
const TESTS = ["e-bakery", "e-cafe", "e-things", "e-river", "l1-eco-housing", "p1-early-paper", "l1-sports-complex", "p1-indus-civilization", "l2-art-gallery", "p2-decision-fatigue", "l2-nature-reserve", "p1-urban-biodiversity", "p2-bioluminescence"];
const PLAN_LESSONS = LESSONS.filter(x => x.level >= 1 && x.level <= 3);
/* Toq kun: kino, juft kun: podkast */
const podOf = d => { const [i, j] = PLAN_PODS[(d - 1) >> 1]; return { i, j, key: fullKey(i, j), r: REELS[i] }; };
const scene = d => { const [i, j] = PLAN_SCENES[(d - 1) >> 1]; return { i, j, key: fullKey(i, j), r: REELS[i] }; };
const left25 = z => { const n = S.reelAt[z.key]?.done.length; return n ? `. ${n} tasi yozilgan` : ""; };
function dayTasks(d) {
  const D = DAYS[d - 1], sc = scene(d), pd = podOf(d), n = d - 1 - Math.floor(d / 7), L = PLAN_LESSONS[(n >> 1) % PLAN_LESSONS.length], T = TESTS[(n >> 1) % TESTS.length], kind = EXAMS.reading.some(t => t.id === T) ? "reading" : "listening";
  const mid = d === 30 ? { k: "place", id: null, min: 7, need: 0, t: "Yakuniy daraja testi", s: "Bir oyda qayerga yetganingizni ko'ring" } : d % 7 === 0 ? { k: "exam", id: d, min: 7, need: 70, t: "Haftalik imtihon", s: "O'tgan kunlardan 24 ta so'z, kamida 70%" } : n % 2 ? { k: "test", id: T, kind, min: 7, need: 60, t: `${SKILLS[kind].name}: ${EXAMS[kind].find(t => t.id === T).title}`, s: "Kamida 60% to'g'ri javob" } : { k: "lesson", id: L.id, min: 7, need: 0, t: `Qoida: ${L.g.h}`, s: "Darsni oxirigacha tugating" };
  return [
    { k: "review", id: null, min: 6, need: 60, t: "Eski so'zlarni takrorlash", s: "Yozib tekshiriladi, kamida 60%" },
    { k: "words", id: d, min: 14, need: 80, t: `16 ta yangi so'z: ${D.theme}`, s: "O'rganing va kamida 80% to'plang" },
    d % 2 ? { k: "scene", id: sc.key, min: 18, need: 70, t: `Kino eshitib yozish: ${sc.r.title}`, s: `${LINES} ta satr, kamida 70% aniqlik${left25(sc)}` } : { k: "bbc", id: pd.key, min: 18, need: 70, t: `Podkast eshitib yozish: ${pd.r.title}`, s: `${LINES} ta satr, kamida 70% aniqlik${left25(pd)}` }, mid,
    { k: "talk", id: d, min: 7, need: 100, t: "Gapirish: bugungi mavzu", s: "Kamida 40 so'z gapiring, sayt tahlil qiladi" },
    { k: "write", id: "day-" + d, min: 8, need: 100, t: "Yozma topshiriq", s: `${dayWords(d)} so'z, bugungi so'zlardan kamida 5 tasi bilan` }
  ];
}
const dayWords = d => 50 + Math.round((d - 1) * 2.4 / 5) * 5;
const dayDone = d => S.plan.done[d] ||= {};
const taskOk = (d, t) => (dayDone(d)[t.k] ?? -1) >= t.need || t.k === "review" && !due().length && dayDone(d).review === undefined;
let planHit = false;
function planReport(type, id, score) {
  if (!S.plan || S.plan.over) return; const d = S.plan.day, t = dayTasks(d).find(x => x.k === type && (x.id === null || x.id === id)); if (!t) return;
  dayDone(d)[t.k] = Math.max(dayDone(d)[t.k] ?? 0, score); planHit = true; save();
}
function planButton() { const d = $(".dock > div", room); if (!planHit || !d || $("[data-plan]", d)) return; const b = document.createElement("button"); b.className = "btn planback"; b.dataset.plan = ""; b.textContent = "Rejaga qaytish"; b.onclick = () => planScreen(); d.append(b); }
function runTask(t, d) {
  planHit = false;
  if (t.k === "review") return due().length ? startCheck(shuffle(due()).slice(0, 24), "review", null, "Takrorlash tugadi", 60) : planScreen();
  if (t.k === "words") return startWords(d); if (t.k === "scene") { const s = scene(d); return showReel(s.i, s.j); } if (t.k === "bbc") { const s = podOf(d); return showReel(s.i, s.j); } if (t.k === "talk") return startTalk({ q: DAYS[d - 1].task, day: d, level: d < 11 ? "A2" : d < 21 ? "B1" : "B2", starters: ["First of all, ...", "For example, ...", "That is why ..."], vocab: DAYS[d - 1].words.map(w => w.en) });
  if (t.k === "exam") return startCheck(pick(DAYS.slice(0, d).flatMap(x => x.words.map(w => w.en)), 24), "exam", d, "Haftalik imtihon", 70);
  if (t.k === "test") return takeTest(t.kind, [EXAMS[t.kind].find(x => x.id === t.id)], false); if (t.k === "write") return writeTask(dayEssay(d));
  if (t.k === "lesson") { startLesson(LESSONS.find(x => x.id === t.id), null); hub = () => planScreen(); return; } if (t.k === "place") { startPlacement(null); hub = () => planScreen(); }
}
const dayEssay = d => ({ id: "day-" + d, day: d, level: d < 11 ? "A2" : d < 21 ? "B1" : "B2", kind: "Kunlik topshiriq", min: 10, words: dayWords(d), title: DAYS[d - 1].theme.replace(/^\d-hafta: /, ""), prompt: DAYS[d - 1].task, plan: [["Kirish", "Mavzuni bitta-ikkita gapda ayting."], ["Asosiy qism", "Kamida ikkita fikr va ularga misol yozing."], ["Xulosa", "Fikringizni bitta gapda yakunlang."]], vocab: DAYS[d - 1].words.map(w => w.en) });
function startPlan(view) { if (!S.plan) { S.plan = { day: 1, done: {}, end: {}, start: dayStr() }; S.level = Math.max(S.level, 1); S.placed = true; save(); } planScreen(view); }
function planScreen(view) {
  visit++; planHit = false; risky = false; keys = null; if (synth) synth.cancel(); room.className = "study"; hub = () => planScreen(); markNav("plan"); const P = S.plan, d = view || P.day, T = dayTasks(d), now = d === P.day && !P.over, ok = T.map(t => now ? taskOk(d, t) : (dayDone(d)[t.k] ?? -1) >= t.need || t.k === "review"), n = ok.filter(Boolean).length, left = T.reduce((a, t, i) => a + (ok[i] ? 0 : t.min), 0), first = ok.indexOf(false);
  const s = stage(`<div class="planhead"><div><h2>${d}-kun: ${esc(DAYS[d - 1].theme)}</h2><p>${P.over && !view ? "30 kunlik reja tugadi. Istalgan kunni qayta ochib mashq qilishingiz mumkin." : n === T.length ? "Bugungi topshiriqlarning hammasi bajarildi." : `${n} / ${T.length} topshiriq bajarildi, taxminan ${left} daqiqa qoldi.`}</p></div></div>
    <div class="cal" role="group" aria-label="30 kun">${DAYS.map(x => { const st = P.end[x.n] ? "lit" : x.n === P.day && !P.over ? "now" : ""; return `<button class="${st}" data-day="${x.n}" ${x.n > P.day ? "disabled" : ""} ${x.n === d ? 'aria-current="true"' : ""} aria-label="${x.n}-kun${P.end[x.n] ? ", bajarilgan" : ""}">${x.n}</button>`; }).join("")}</div>
    <ol class="todo">${T.map((t, i) => `<li class="${ok[i] ? "ok" : i === first ? "next" : ""}"><span class="tick" aria-hidden="true">${ok[i] ? "✓" : i + 1}</span><div><b>${esc(t.t)}</b><span>${t.k === "review" && now && !due().length && dayDone(d).review === undefined ? "Bugun takrorlaydigan so'z yo'q" : esc(t.s)}${dayDone(d)[t.k] !== undefined && t.need ? `. Natija: ${dayDone(d)[t.k]}%` : ""}</span></div><em>${t.min} daqiqa</em><button class="btn${ok[i] ? " plain" : ""}" data-i="${i}">${ok[i] ? "Qayta" : "Boshlash"}</button></li>`).join("")}</ol>
    ${d === 1 && now ? '<p class="note">Kuniga 1 soatdan 30 kun: 480 ta yangi so\'z, 25 satrdan 15 ta kino sahnasi va 15 ta podkast, 30 ta yozma ish va har kuni gapirish mashqi. A2 dan B2 gacha odatda bir necha yuz soat kerak bo\'ladi, bir oyda siz B1 tomon katta qadam qo\'yasiz. Rejani takrorlab davom ettirsangiz, B2 ga yetasiz.</p>' : ""}`);
  s.className = "stage list"; progress(n / T.length);
  $$("[data-day]", s).forEach(b => b.onclick = () => planScreen(+b.dataset.day)); $$("[data-i]", s).forEach(b => b.onclick = () => runTask(T[b.dataset.i], d));
  if (now && n === T.length) { const b = dock(`<span></span><button class="btn">${d === 30 ? "Rejani yakunlash" : "Kunni yakunlash"}</button>`); b.onclick = () => endDay(d); } else if (!now && !P.over) dock(`<span></span><button class="btn">Bugungi kunga qaytish</button>`).onclick = () => planScreen(); else dock("");
}
function endDay(d) {
  const P = S.plan; P.end[d] = dayStr(); if (d < 30) P.day++; else P.over = true; earn(30); const learned = Object.keys(S.cards).filter(k => WORDS.has(k)).length;
  room.className = ""; visit++; stage(`<div class="done"><div class="bigpane">${cat()}</div><div><h2>${d}-kun bajarildi!</h2><ul class="facts"><li>Lug'atingizda ${learned} ta so'z bor</li><li>${streak()} kun ketma-ket</li><li>+30 ball</li></ul><p style="margin-top:.7rem">${d < 30 ? "Bugunga yetarli. Ertaga avval bugungi so'zlarni eslaysiz." : "Bir oylik reja tugadi. So'zlarni takrorlashni davom ettiring."}</p></div></div>`);
  sfx.win(); setTimeout(() => sparks($(".bigpane", room), 60), 500); const b = dock(`<button class="btn plain" data-p>Rejani ko'rish</button><button class="btn" data-h>Archani ko'rish</button>`); $("[data-p]", room).onclick = () => planScreen(); $("[data-h]", room).onclick = () => { page = "today"; origin = ""; closeRoom(); };
}
