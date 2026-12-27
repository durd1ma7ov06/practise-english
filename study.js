"use strict";
/* Reading, Listening, Writing */
const SKILLS = {
  reading: { name: "Reading", uz: "O'qish", go: "Matnni o'qing, savollarga javob bering. Tekshirgach, har javob matnning qayeridan olinganini ko'rasiz." },
  listening: { name: "Listening", uz: "Tinglash", go: "Suhbatni tinglang va javoblarni yo'l-yo'lakay belgilang. Transkript tekshirilgandan keyin ochiladi." },
  writing: { name: "Writing", uz: "Yozish", go: "Mavzuni tanlang va yozing. Matningiz o'zi saqlanib boradi." }
};
S.study = Object.assign({ reading: {}, listening: {}, writing: {}, drafts: {} }, S.study);
// 40 ballik shkala (IELTS uchun e'lon qilingan taxminiy jadval)
const BANDS = { reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [6, 3.5], [4, 3], [2, 2.5], [0, 2]], listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 2]] };
const bandOf = (k, right, total) => !right ? 0 : BANDS[k].find(b => Math.round(right / total * 40) >= b[0])[1];
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`;
const words = t => (t.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []);
const skillPct = k => EXAMS[k].filter(t => S.study[k][t.id] !== undefined).length;

function startStudy(kind, from) { openRoom(from); studyMenu(kind); }
let studyLevel = "", listenKind = "real";
function studyMenu(kind) {
  visit++; risky = false; keys = null; if (synth) synth.cancel(); room.className = "study"; progress(0); hub = () => studyMenu(kind); markNav(kind);
  const K = SKILLS[kind], done = S.study[kind], pool = EXAMS[kind].filter(t => kind !== "listening" || !!t.real === (listenKind === "real")), lv = pool.some(t => t.level === studyLevel) ? studyLevel : "";
  const row = t => `<li><button data-id="${t.id}"><span class="lv">${t.level}</span><span class="nm"><b>${esc(t.title)}</b><span>${kind === "writing" ? `${t.kind}, kamida ${t.words} so'z` : `${t.qs.length} ta savol${t.about ? ". " + esc(t.about) : `, ${t.min} daqiqa`}`}</span></span><span class="sc">${done[t.id] === undefined ? "" : kind === "writing" ? done[t.id] + " so'z" : done[t.id] + "%"}</span></button></li>`;
  const s = stage(`<h2>${K.name}</h2><p>${K.go}</p>${kind === "writing" ? "" : `<button class="full" data-full><b>To'liq sinov</b><span>${kind === "listening" ? "4 qism, 40 savol. Har suhbat bir marta eshitiladi." : "3 matn, 60 daqiqa. Vaqt tugasa, javoblar o'zi tekshiriladi."} Oxirida taxminiy ball chiqadi.</span></button>`}${kind === "listening" ? `<div class="tabs" role="group" aria-label="Test turi"><button data-lk="real" aria-selected="${listenKind === "real"}">Haqiqiy ovoz</button><button data-lk="exam" aria-selected="${listenKind === "exam"}">IELTS uslubida</button></div>` : ""}<div class="tabs" role="group" aria-label="Daraja">${["", ...new Set(pool.map(t => t.level).sort())].map(l => `<button data-lv="${l}" aria-selected="${l === lv}">${l || "Barchasi"}</button>`).join("")}</div><ul class="tests">${pool.filter(t => !lv || t.level === lv).sort((a, b) => a.level < b.level ? -1 : a.level > b.level ? 1 : 0).map(row).join("")}</ul>`);
  $$("[data-lv]", s).forEach(b => b.onclick = () => { studyLevel = b.dataset.lv; studyMenu(kind); }); $$("[data-lk]", s).forEach(b => b.onclick = () => { listenKind = b.dataset.lk; studyMenu(kind); });
  s.className = "stage list"; dock("");
  $$("[data-id]", s).forEach(b => b.onclick = () => { const t = EXAMS[kind].find(x => x.id === b.dataset.id); kind === "writing" ? writeTask(t) : takeTest(kind, [t], false); });
  const f = $("[data-full]", s);
  if (f) f.onclick = () => takeTest(kind, (kind === "listening" ? [1, 2, 3, 4] : [1, 2, 3]).map(p => { const o = EXAMS[kind].filter(t => t.part === p); return o.find(t => done[t.id] === undefined) || o[Math.random() * o.length | 0]; }), true);
}

/* ---------- Savollar ---------- */
const normA = s => s.toLowerCase().replace(/[£$,]/g, "").replace(/[’‘]/g, "'").replace(/\b(the|a|an)\b/g, " ").replace(/[.]+$/, "").replace(/\s+/g, " ").trim();
const okAnswer = (q, v) => q.ans ? q.ans.some(a => normA(a) === normA(v || "")) : v === q.a;
function qHtml(q, n, id) {
  if (q.ans) { const [a, b] = q.q.split("___"); return `<li data-q="${id}"><b class="no">${n}</b><div><label>${esc(a)}<input data-in autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${n}-savol javobi">${esc(b)}</label><div class="res"></div></div></li>`; }
  const short = q.o.every(o => o.length < 12);
  return `<li data-q="${id}"><b class="no">${n}</b><fieldset><legend>${esc(q.q)}</legend><div class="${short ? "ch short" : "ch"}">${q.o.map(o => `<label><input type="radio" name="q${id}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</div><div class="res"></div></fieldset></li>`;
}
function mapSvg(pins) {
  return `<svg class="map" viewBox="0 0 300 210" role="img" aria-label="Qo'riqxona xaritasi, A dan G gacha joylar belgilangan"><rect width="300" height="210" rx="8" fill="#CFE8C6"/><ellipse cx="150" cy="58" rx="52" ry="30" fill="#8CC6D9"/><path d="M150 206V122M126 122h48M150 122V62" stroke="#fff" stroke-width="7" fill="none"/><path d="M150 198C110 196 80 182 54 164S38 110 45 82M150 198c44-2 74-20 96-46s14-70 12-106M150 122c26-8 48-24 66-50" stroke="#fff" stroke-width="5" fill="none"/><path d="M146 92h8M146 87h8M146 82h8" stroke="#7B4A2B" stroke-width="2"/><g fill="#0F7A58"><path d="M196 88l6-14 6 14zM206 94l6-14 6 14zM188 98l6-14 6 14z"/></g><text x="150" y="207" text-anchor="middle" font-size="9" font-weight="700" fill="#10264A">South Gate</text>${pins.map(([l, x, y]) => `<circle cx="${x * 3}" cy="${y * 2.1}" r="11" fill="#10264A"/><text x="${x * 3}" y="${y * 2.1 + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${l}</text>`).join("")}<path d="M282 26V10M278 15l4-6 4 6" stroke="#10264A" stroke-width="2" fill="none"/><text x="282" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="#10264A">N</text></svg>`;
}

/* ---------- Reading va Listening ---------- */
function takeTest(kind, tests, full) {
  const my = ++visit, alive = () => my === visit; risky = true; if (synth) synth.cancel(); room.className = "study"; keys = null;
  const list = tests.flatMap((t, ti) => t.qs.map((q, i) => ({ q, ti, id: ti + "-" + i }))), ans = {}; let cur = 0, checked = false, player = null;
  const limit = full && kind === "reading" ? 3600 : 0, t0 = Date.now(); let n = 0;
  const s = stage(`${tests.length > 1 ? `<div class="tabs" role="tablist">${tests.map((t, i) => `<button role="tab" data-t="${i}">${kind === "reading" ? "Matn" : "Qism"} ${i + 1}</button>`).join("")}</div>` : ""}<div class="result" role="status"></div>
    <div class="split"><section class="src" tabindex="0" aria-label="${kind === "reading" ? "Matn" : "Suhbat"}"></section><section class="ask2" tabindex="0" aria-label="Savollar">${tests.map((t, ti) => `<div data-part="${ti}">${kind === "listening" ? `<p class="task">${esc(t.limit)}</p>` : ""}${t.map ? mapSvg(t.map) : ""}<ol>${t.qs.map((q, i) => qHtml(q, ++n, ti + "-" + i)).join("")}</ol></div>`).join("")}</section></div>`);
  s.className = "stage wide"; const src = $(".src", s);
  const btn = dock(`<p><span data-clock></span><span data-count></span></p><button class="btn">Tekshirish</button>`), clock = $("[data-clock]", room), count = $("[data-count]", room);
  const answered = () => list.filter(x => (ans[x.id] || "").trim()).length;
  const upd = () => { const a = answered(); count.textContent = `${a} / ${list.length} javob`; progress(a / list.length); };
  const showPart = i => {
    cur = i; const t = tests[i]; $$("[data-t]", s).forEach((b, j) => b.setAttribute("aria-selected", i === j)); $$("[data-part]", s).forEach((d, j) => d.hidden = i !== j);
    if (kind === "reading") src.innerHTML = `<h2>${esc(t.title)}</h2>${t.paras.map((p, j) => `<p data-para="${"ABCD"[j]}"><b>${"ABCD"[j]}</b>${gloss(p)}</p>`).join("")}`;
    else { player?.stop(); player = (t.reel ? reelPlayer : listenPlayer)(src, t, { once: full && !checked, open: checked, alive, used: t.used }); }
    src.scrollTop = 0; $(".ask2", s).scrollTop = 0;
  };
  $$("[data-t]", s).forEach((b, i) => b.onclick = () => { if (i !== cur) showPart(i); });
  $(".ask2", s).addEventListener("input", e => { const li = e.target.closest("[data-q]"); if (li && !checked) { ans[li.dataset.q] = e.target.value; upd(); } });
  $(".ask2", s).addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-in]")) { const all = $$("[data-in]", s).filter(x => x.offsetParent), nx = all[all.indexOf(e.target) + 1]; nx ? nx.focus() : btn.focus(); } });
  const tick = setInterval(() => { if (!alive() || checked) return clearInterval(tick); const p = (Date.now() - t0) / 1000 | 0; clock.textContent = limit ? mmss(Math.max(0, limit - p)) : mmss(p); if (limit && p >= limit) check(); }, 500);
  clock.textContent = mmss(limit); upd(); tests.forEach(t => delete t.used); showPart(0);
  let sure = false;
  const check = () => {
    checked = true; risky = false; player?.stop(); let right = 0; const per = tests.map(() => 0);
    list.forEach(({ q, ti, id }) => {
      const li = $(`[data-q="${id}"]`, s), ok = okAnswer(q, ans[id]); if (ok) { right++; per[ti]++; }
      li.classList.add(ok ? "good" : "wrong"); $$("input", li).forEach(i => { i.disabled = true; if (i.type === "radio" && i.value === q.a) i.parentNode.classList.add("key"); });
      $(".res", li).innerHTML = `<b>${ok ? "To'g'ri" : ans[id] ? "Noto'g'ri. Javob: " + esc(q.ans ? q.ans[0] : q.a) : "Javob berilmagan. Javob: " + esc(q.ans ? q.ans[0] : q.a)}</b><span>${esc(q.why)}</span>${q.para ? `<button data-show="${q.para}">${q.para} abzasni ko'rsatish</button>` : ""}`;
    });
    $$("[data-show]", s).forEach(b => b.onclick = () => { const p = $(`[data-para="${b.dataset.show}"]`, src); $$(".lit", src).forEach(x => x.classList.remove("lit")); p.classList.add("lit"); p.scrollIntoView({ block: "center", behavior: RM.matches ? "auto" : "smooth" }); });
    tests.forEach((t, i) => { const pc = Math.round(per[i] / t.qs.length * 100); S.study[kind][t.id] = Math.max(S.study[kind][t.id] ?? 0, pc); });
    if (right) earn(right * 2); else save(); tests.forEach((t, i) => planReport("test", t.id, Math.round(per[i] / t.qs.length * 100)));
    $(".result", s).innerHTML = `<h2>${right} / ${list.length} to'g'ri</h2><p>${full ? `Taxminiy ball: <b>${bandOf(kind, right, list.length).toFixed(1)}</b>. Rasmiy imtihon natijasi boshqacha bo'lishi mumkin. ` : ""}${right ? `+${right * 2} ball. ` : ""}Har savol tagida izoh bor.</p>`;
    progress(1); right / list.length >= .6 ? sfx.win() : tone([440, 523]); if (right / list.length >= .6) sparks($(".result h2", s)); showPart(0); room.scrollTop = 0;
    const b = dock(`<button class="btn plain" data-again>Qayta ishlash</button><button class="btn" data-list>Boshqa test</button>`);
    $("[data-again]", room).onclick = () => takeTest(kind, tests, full); $("[data-list]", room).onclick = () => studyMenu(kind);
  };
  btn.onclick = () => { const left = list.length - answered(); if (left && !sure) { sure = true; count.textContent = `${left} ta savol javobsiz qoldi`; btn.textContent = "Baribir tekshirish"; return; } check(); };
}

/* Matndagi lug'atda bor so'zlar: bosilsa tarjimasi chiqadi */
const gloss = p => esc(p).replace(/[A-Za-z]+/g, w => { const x = WORDS.get(w.toLowerCase()); return x && w.length > 3 ? `<button class="gl" data-uz="${esc(x.uz)}">${w}</button>` : w; });
document.addEventListener("click", e => { const g = e.target.closest?.(".gl"), on = $(".gl.on"); if (on && on !== g) on.classList.remove("on"); if (g) { g.classList.toggle("on"); if (g.classList.contains("on")) speak(g.textContent); } });
/* Haqiqiy ovozli test: film sahnasi */
function reelPlayer(el, t, o) {
  const r = REELS[t.reel[0]], L = r.scenes[t.reel[1]].lines, end = L.at(-1)[1] + .3, start = Math.max(0, L[0][0] - .4); let stopAt = end, timer = 0;
  el.innerHTML = `<h2>${esc(t.title)}</h2><p>${esc(t.about)}</p><div class="screen"><video playsinline preload="auto" src="${location.protocol === "file:" ? r.src : "/kino/" + t.reel[0]}"></video><div class="wait">Video yuklanmoqda...</div></div><div class="play"><button class="say" data-p aria-label="Tinglash">${I.say}</button><div class="track2"><i></i></div><button class="btn plain" data-b>5 soniya orqaga</button><button class="btn plain" data-s aria-pressed="false">Sekinroq</button></div>${o.open ? `<div class="script2">${L.map((l, i) => `<p><button class="lineplay" data-i="${i}">${esc(l[2])}</button>${esc(l[3] || "")}</p>`).join("")}</div>` : '<p class="note">Avval butun sahnani tinglang, keyin har gapni qayta eshitib, tushib qolgan so\'zni yozing.</p>'}`;
  const v = $("video", el), b = $("[data-p]", el), note = $(".wait", el); v.currentTime = start; v.onplaying = () => { note.hidden = true; }; v.onwaiting = () => { note.hidden = false; }; v.oncanplay = () => { note.hidden = true; };
  v.onerror = () => { note.hidden = false; note.textContent = "Video ochilmadi. Internetni tekshiring."; };
  const stop = () => { v.pause(); clearInterval(timer); b.innerHTML = I.say; b.setAttribute("aria-label", "Tinglash"); };
  const go = (from, to) => { stopAt = to; if (from !== null) v.currentTime = from; v.play().catch(() => {}); b.innerHTML = svg('<path d="M8 5v14M16 5v14"/>'); b.setAttribute("aria-label", "To'xtatish"); clearInterval(timer); timer = setInterval(() => { if (!o.alive() || !v.isConnected) return stop(); $(".track2 i", el).style.transform = `scaleX(${Math.max(0, Math.min(1, (v.currentTime - start) / (end - start)))})`; if (!v.seeking && v.currentTime >= stopAt) stop(); }, 60); };
  b.onclick = () => v.paused ? go(v.currentTime >= end - .2 || v.currentTime < start - .5 ? start : null, end) : stop();
  $("[data-b]", el).onclick = () => go(Math.max(start, v.currentTime - 5), end); $("[data-s]", el).onclick = e => { const on = v.playbackRate === 1; v.playbackRate = on ? .75 : 1; e.currentTarget.setAttribute("aria-pressed", on); };
  $$("[data-i]", el).forEach(x => x.onclick = () => { const l = L[x.dataset.i]; go(l[0] - .1, l[1] + .15); });
  return { stop };
}

/* ---------- Suhbat pleyeri ---------- */
const CAST = { SARAH: "f", RECEPTIONIST: "f", CURATOR: "f", CHLOE: "f", AISHA: "f", "PROFESSOR ROSTOVA": "f", EMMA: "f", HOST: "f" };
const LOOK = { f: [{ skin: "#F2C19B", hair: "#8A3B1F", style: "long", shirt: "#C8243B" }, { skin: "#8D5A3B", hair: "#22130E", style: "bun", shirt: "#FFCB3D" }], m: [{ skin: "#C98E62", hair: "#2A1B16", style: "short", shirt: "#2B5A9B" }, { skin: "#F2C19B", hair: "#6B5B53", style: "short", shirt: "#0F7A58" }, { skin: "#8D5A3B", hair: "#22130E", style: "short", shirt: "#E58B4A" }] };
const sayable = t => t.replace("07700 900452", "0 7 7 0 0, 9 0 0, 4 5 2").replace("07700 900452", "0 7 7 0 0, 9 0 0, 4 5 2").replace("S-94821", "S, 9 4 8 2 1").replace("+44, then 7911", "plus 4 4, then 7 9 1 1").replace("david.chen98@campus.ac.uk", "david dot chen 98, at campus dot A C dot U K").replace("24/7", "24 7").replace(/£(\d+)/g, "$1 pounds").replace("CCTV", "C C T V");
function listenPlayer(el, t, o) {
  const people = [...new Set(t.turns.map(x => x[0]))], idx = { f: 0, m: 0 }, who = {};
  people.forEach(p => { const g = CAST[p] || "m", i = idx[g]++; who[p] = { g, look: LOOK[g][i % LOOK[g].length], pitch: g === "f" ? 1.05 + i * .2 : [.95, .7, 1.2][i % 3], v: g === "f" ? 0 : 1 }; });
  const bits = t.turns.flatMap(([p, x]) => (x.match(/.*?[.!?]+["']?(?=\s+[A-Z"]|$)|.+$/g) || [x]).map(z => ({ p, text: z.trim() })).filter(z => z.text));
  const nice = p => p.toLowerCase().replace(/(^|[ .])\w/g, c => c.toUpperCase());
  let i = 0, on = false, take = 0, rate = t.level === "A2" ? .8 : .92;
  const slow = () => rate * (el.dataset.slow === "1" ? .8 : 1), locked = o.once && t.used;
  const step = 300 / (people.length + 1);
  el.innerHTML = `<h2>${esc(t.title)}</h2><p>${esc(t.about)}</p><svg class="film talkers" viewBox="0 0 300 120" aria-hidden="true"><rect width="300" height="120" fill="#173A6E"/><rect x="18" y="14" width="54" height="40" fill="#2B5A9B"/><rect x="228" y="14" width="54" height="40" fill="#2B5A9B"/>${people.map((p, k) => actor(p, step * (k + 1), 122, who[p].look)).join("")}</svg>
    <div class="play">${voice ? `<button class="say" data-play aria-label="Tinglash" ${locked ? "disabled" : ""}>${I.say}</button><div class="track2"><i></i></div>${o.once ? "" : `<button class="btn plain" data-back>Oldingi gap</button><button class="btn plain" data-slow aria-pressed="false">Sekinroq</button>`}` : ""}</div>
    <p class="note">${!voice ? "Bu qurilmada inglizcha ovoz topilmadi, shuning uchun suhbat matni ochiq." : locked ? "Bu qism eshitib bo'lindi." : o.once ? "Bir marta eshitiladi, to'xtatib bo'lmaydi. Avval savollarni o'qib chiqing." : ""}</p>
    ${o.open || !voice ? `<div class="script2">${t.turns.map(([p, x]) => `<p><b>${esc(nice(p))}</b>${esc(x)}</p>`).join("")}</div>` : ""}`;
  const btn = $("[data-play]", el), bar = $(".track2 i", el), talk = p => $$(".actor", el).forEach(a => a.classList.toggle("talk", a.dataset.a === p));
  const draw = () => { if (bar) bar.style.transform = `scaleX(${i / bits.length})`; btn?.classList.toggle("on", on); btn?.setAttribute("aria-label", on ? "To'xtatish" : "Tinglash"); if (btn) btn.innerHTML = on && !o.once ? svg('<path d="M8 5v14M16 5v14"/>') : I.say; };
  const run = async () => {
    const my = ++take; on = true; if (o.once) { t.used = true; btn.disabled = true; } draw();
    while (i < bits.length) { talk(bits[i].p); await voiceAs(sayable(bits[i].text), who[bits[i].p], slow()); if (my !== take || !o.alive()) return; i++; draw(); await wait(i < bits.length && bits[i].p !== bits[i - 1].p ? 420 : 180); if (my !== take || !o.alive()) return; }
    on = false; i = 0; talk(); draw(); if (o.once) { bar.style.transform = "scaleX(1)"; $(".note", el).textContent = "Bu qism eshitib bo'lindi. Javoblaringizni yakunlang."; }
  };
  const stop = () => { take++; on = false; if (synth) synth.cancel(); talk(); draw(); };
  if (btn) btn.onclick = () => on ? stop() : run();
  const back = $("[data-back]", el); if (back) back.onclick = () => { stop(); i = Math.max(0, i - 1); run(); };
  const sl = $("[data-slow]", el); if (sl) { el.dataset.slow = "0"; sl.onclick = () => { const v = el.dataset.slow !== "1"; el.dataset.slow = v ? "1" : "0"; sl.setAttribute("aria-pressed", v); if (on) { stop(); run(); } }; }
  return { stop };
}

/* ---------- Writing ---------- */
const LINKS = ["however", "for example", "for instance", "first of all", "firstly", "secondly", "in addition", "furthermore", "moreover", "although", "whereas", "while", "because", "therefore", "as a result", "consequently", "on the other hand", "by contrast", "in contrast", "in conclusion", "overall", "despite", "finally", "meanwhile", "nevertheless", "such as", "unfortunately"];
const SLIPS = [
  [/\bi\b(?!\.e)/g, "\"I\" (men) har doim katta harf bilan yoziladi."],
  [/\b(informations|advices|furnitures|homeworks|knowledges|equipments|peoples|childrens|researches|luggages)\b/gi, "Bu so'zga ko'plik -s qo'shilmaydi: information, advice, people, children..."],
  [/\b(he|she|it) (don't|have|go|want|need|like|make|work|live|say)\b/gi, "He, she, it bilan fe'l o'zgaradi: doesn't, has, goes, wants..."],
  [/\b(people|they|we|you) (is|was|has|does)\b/gi, "Ko'plik bilan are, were, have, do ishlatiladi."],
  [/\b(didn't|did not|doesn't|does not|don't) ((?!need|feed|speed|succeed|proceed|exceed|bleed|breed)\w+ed|went|saw|had|was|were|came|made|took)\b/gi, "didn't / doesn't dan keyin fe'l asl shaklida keladi: didn't go."],
  [/\bmore (better|worse|bigger|smaller|easier|cheaper|faster|happier|healthier)\b/gi, "Ikki marta taqqoslash: \"more\" ortiqcha, better yoki easier o'zi yetadi."],
  [/\bdiscuss(es|ed)? about\b/gi, "discuss dan keyin about kerak emas: discuss the problem."],
  [/\bin the other hand\b/gi, "To'g'risi: on the other hand."],
  [/\baccording to (me|my opinion)\b/gi, "To'g'risi: in my opinion."],
  [/\bdepends? of\b/gi, "To'g'risi: depend on."],
  [/\b(can|must|should|will|would|could|may|might) to\b/gi, "Modal fe'ldan keyin to qo'yilmaydi: can go, should do."],
  [/\b(must|should|can|will|would) (goes|has|is|does|makes|went)\b/gi, "Modal fe'ldan keyin fe'l asl shaklida: should be, can have."],
  [/\bi am (agree|disagree)\b/gi, "To'g'risi: I agree / I disagree."],
  [/\b(although|even though)\b[^.!?]*, but\b/gi, "Bitta gapda although va but birga kelmaydi, bittasini qoldiring."],
  [/\b(recieve|beleive|goverment|enviroment|becouse|wich|definately|tommorow|begining|untill|seperate|accomodation|benifit|oppotunity)\b/gi, "Imlo xatosi bor so'z."],
  [/\b(?!(?:had|that)\b)(\w+) \1\b/gi, "So'z ikki marta yozilgan."],
  [/ ,| \.(?!\d)/g, "Vergul va nuqtadan oldin bo'sh joy qo'yilmaydi."],
  [/(?<!\b(?:e\.g|i\.e|etc|vs|a\.m|p\.m))[.!?] +[a-z]/g, "Yangi gap katta harf bilan boshlanadi."]
];
const FORMAL = [/\b(don't|can't|won't|isn't|aren't|doesn't|didn't|it's|i'm|they're)\b/gi, "Rasmiy inshoda qisqartma ishlatilmaydi: do not, cannot, it is."];
function findSlips(text, formal) {
  const hits = [];
  [...SLIPS, ...(formal ? [FORMAL] : [])].forEach(([re, why]) => { for (const m of text.matchAll(re)) hits.push({ a: m.index, b: m.index + m[0].length, why }); });
  hits.sort((x, y) => x.a - y.a); let end = -1; return hits.filter(h => h.a >= end && (end = h.b));
}
const vocabHit = (text, v) => text.toLowerCase().includes(v.toLowerCase().replace("’", "'").replace(/(e|y)$/, ""));
function reviewText(text, t) {
  const w = words(text), low = text.toLowerCase(), paras = text.split(/\n+/).filter(p => p.trim()).length, sents = text.split(/[.!?]+/).filter(x => words(x).length > 1);
  const has = x => new RegExp("\\b" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(low), links = LINKS.filter(has), vocab = t.vocab.filter(v => vocabHit(text, v)), avg = Math.round(w.length / Math.max(1, sents.length));
  const common = new Set("the a an and or but to of in on at for with is are was were be been it this that they their there we you i my your he she his her as by from not have has can will would should more most some many people which who what when than also if so do does about all other one".split(" ")), freq = {};
  w.forEach(x => { x = x.toLowerCase(); if (x.length > 3 && !common.has(x)) freq[x] = (freq[x] || 0) + 1; });
  const rep = Object.entries(freq).filter(([, n]) => n >= Math.max(5, w.length / 35)).sort((a, b) => b[1] - a[1]).slice(0, 3), wantP = t.words >= 100 ? 4 : 3, wantL = t.words >= 200 ? 5 : t.words >= 100 ? 3 : 1;
  return [
    [w.length >= t.words, `Hajm: ${w.length} so'z`, w.length >= t.words ? `Kerakli ${t.words} so'zdan kam emas.` : `Yana ${t.words - w.length} ta so'z kerak. Har fikrga bitta misol qo'shing.`],
    [paras >= wantP, `Tuzilma: ${paras} abzas`, paras >= wantP ? "Abzaslar soni yetarli." : `Kamida ${wantP} abzasga bo'ling. Topshiriq yonidagi rejaga qarang.`],
    [links.length >= wantL, `Bog'lovchilar: ${links.length} xil`, links.length ? "Ishlatganingiz: " + links.slice(0, 6).join(", ") + "." + (links.length < wantL ? " Yana qo'shing: however, for example, as a result." : "") : "Fikrlarni ulang: first of all, however, for example."],
    [avg >= 7 && avg <= 26, `O'rtacha gap: ${avg} so'z`, avg < 7 ? "Gaplar juda qisqa. because, which yoki although bilan birlashtiring." : avg > 26 ? "Gaplar juda uzun. Ba'zilarini ikkiga bo'ling." : "Uzunligi o'qishga qulay."],
    [vocab.length >= 2, `Mavzu iboralari: ${vocab.length} / ${t.vocab.length}`, vocab.length ? "Ishlatganingiz: " + vocab.join(", ") + "." : "Tavsiya qilingan iboralardan kamida ikkitasini kiriting."],
    [!rep.length, "Takror so'zlar", rep.length ? rep.map(([x, n]) => `${x} (${n} marta)`).join(", ") + ". Sinonim toping." : "Bitta so'z haddan tashqari takrorlanmagan."]
  ];
}
const SERIES = ["#2B5A9B", "#D0532B", "#0E8FA8"];
function figure(c) {
  if (!c) return "";
  if (c.k === "steps") return `<ol class="steps">${c.rows.map(r => `<li>${esc(r)}</li>`).join("")}</ol>`;
  const table = (h, rows) => `<table><thead><tr>${h.map(x => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${esc(x)}</td>` : `<th scope="row">${esc(x)}</th>`).join("")}</tr>`).join("")}</tbody></table>`;
  if (c.k === "table") return table(c.head, c.rows);
  if (c.k === "bar") return `<figure><div class="legend">${c.series.map((x, i) => `<span><i style="background:${i ? "#173A6E" : "#8DB6E3"}"></i>${x}</span>`).join("")}</div><div class="bars">${c.rows.map(r => `<b>${r[0]}</b><div>${r.slice(1).map((v, i) => `<span title="${r[0]}, ${c.series[i]}: ${v}%"><i style="width:${v / 80 * 100}%;background:${i ? "#173A6E" : "#8DB6E3"}"></i>${v}%</span>`).join("")}</div>`).join("")}</div></figure>`;
  const X = i => 30 + i * 62, Y = v => 150 - v * 4.4;
  return `<figure><svg viewBox="0 0 350 178" role="img" aria-label="Uch brendning bozor ulushi, foizda"><g stroke="#D5E3F1">${[0, 10, 20, 30].map(v => `<path d="M30 ${Y(v)}h248"/>`).join("")}</g><g font-size="10" fill="#45628A">${[0, 10, 20, 30].map(v => `<text x="24" y="${Y(v) + 3}" text-anchor="end">${v}%</text>`).join("")}${c.x.map((x, i) => `<text x="${X(i)}" y="168" text-anchor="middle">${x}</text>`).join("")}</g>${c.rows.map((r, k) => `<path d="M${r.slice(1).map((v, i) => X(i) + " " + Y(v)).join("L")}" fill="none" stroke="${SERIES[k]}" stroke-width="2"/>${r.slice(1).map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="${SERIES[k]}" stroke="#fff" stroke-width="2"/><circle cx="${X(i)}" cy="${Y(v)}" r="13" fill="transparent"><title>${r[0]}, ${c.x[i]}: ${v}%</title></circle>`).join("")}<text x="288" y="${Y(r.at(-1)) + (k === 0 ? 5 : k === 1 ? -1 : 4)}" font-size="11" font-weight="700" fill="#10264A">${r[0]}</text>`).join("")}</svg><details><summary>Jadval ko'rinishi</summary>${table(["", ...c.x], c.rows.map(r => r.map((v, i) => i ? v + "%" : v)))}</details></figure>`;
}
function writeTask(t) {
  const my = ++visit; risky = false; keys = null; room.className = "study"; const t0 = Date.now();
  const s = stage(`<div class="split"><section class="src" tabindex="0" aria-label="Topshiriq"><h2>${esc(t.title)}</h2><p>${esc(t.prompt)}</p>${figure(t.chart)}<h3>Reja</h3><dl>${t.plan.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl><h3>Foydali iboralar</h3><div class="phr">${t.vocab.map(v => `<span data-v="${esc(v.toLowerCase().replace("’", "'"))}">${esc(v)}</span>`).join("")}</div></section>
    <section class="pad"><div class="lamps" aria-hidden="true">${"<i></i>".repeat(10)}</div><textarea aria-label="Matningiz" spellcheck="false" placeholder="Shu yerga inglizcha yozing..."></textarea><div class="review"></div></section></div>`);
  s.className = "stage wide"; const ta = $("textarea", s), lamps = $$(".lamps i", s); ta.value = S.study.drafts[t.id] || ""; let timer;
  const btn = dock(`<p><span data-clock></span><span data-count></span></p><button class="btn">Tahlil qilish</button>`);
  const upd = () => {
    const n = words(ta.value).length, low = ta.value.toLowerCase(); $("[data-count]", room).textContent = `${n} / ${t.words} so'z`; progress(Math.min(1, n / t.words));
    lamps.forEach((l, i) => l.classList.toggle("on", n >= t.words / 10 * (i + 1))); $$(".phr span", s).forEach(x => x.classList.toggle("on", vocabHit(low, x.dataset.v))); btn.disabled = n < 10;
  };
  ta.oninput = () => { upd(); clearTimeout(timer); timer = setTimeout(() => { S.study.drafts[t.id] = ta.value; save(); }, 300); };
  upd(); ta.focus({ preventScroll: true });
  const tick = setInterval(() => { if (my !== visit) return clearInterval(tick); const c = $("[data-clock]", room); if (c) c.textContent = `${mmss((Date.now() - t0) / 1000 | 0)} (tavsiya: ${t.min} daqiqa)`; }, 500);
  btn.onclick = () => {
    const text = ta.value, n = words(text).length, list = reviewText(text, t), slips = findSlips(text, t.words >= 150), usedV = t.vocab.filter(v => vocabHit(text, v)).length, dayNeed = !t.day ? [] : [n < t.words && `Yana ${t.words - n} ta so'z yozing.`, usedV < 5 && `Bugungi so'zlardan yana ${5 - usedV} tasini ishlating.`, slips.length > 2 && `Xatolarni tuzating: ko'pi bilan 2 tasi qolishi mumkin, hozir ${slips.length} ta.`].filter(Boolean), dayOk = !dayNeed.length; let html = "", p = 0;
    slips.forEach((h, i) => { html += esc(text.slice(p, h.a)) + `<mark>${esc(text.slice(h.a, h.b))}<sup>${i + 1}</sup></mark>`; p = h.b; }); html += esc(text.slice(p));
    S.study.drafts[t.id] = text; const old = S.study.writing[t.id], pass = n >= t.words; S.study.writing[t.id] = Math.max(old || 0, n); if (pass && !(old >= t.words)) earn(Math.min(60, Math.round(t.words / 5))); else save();
    const r = $(".review", s); r.innerHTML = `<h2>Tahlil</h2><ul class="checks">${list.map(([ok, a, b]) => `<li class="${ok ? "ok" : "todo"}"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>
      <h3>${slips.length ? `Tekshirib ko'ring: ${slips.length} joy` : "Ko'p uchraydigan xatolar topilmadi"}</h3>${slips.length ? `<p class="marked">${html}</p><ol class="slips">${slips.map(h => `<li>${esc(h.why)}</li>`).join("")}</ol>` : ""}
      <p class="note">Bu avtomatik tekshiruv faqat tuzilma va keng tarqalgan xatolarni ko'radi. U mazmunni baholamaydi va IELTS balini bermaydi.</p>
      ${t.day ? `<div class="verdict"><h3>${dayOk ? "Topshiriq qabul qilindi!" : "Hali qabul qilinmadi"}</h3><ul>${dayNeed.map(x => `<li>${x}</li>`).join("")}</ul></div>` : ""}${!t.model ? "" : `<details><summary>Namuna javobni ko'rish</summary><div class="model">${t.model.split(/\n+/).map(x => `<p>${esc(x)}</p>`).join("")}</div></details>`}`;
    if (t.day) { if (dayOk) planReport("write", t.id, 100); planButton(); }
    r.scrollIntoView({ block: "start", behavior: RM.matches ? "auto" : "smooth" }); pass ? sfx.win() : sfx.tap(); if (pass) sparks($(".review h2", s), 24);
  };
  const nav = document.createElement("button"); nav.className = "btn plain"; nav.textContent = "Mavzular"; nav.onclick = () => { clearTimeout(timer); S.study.drafts[t.id] = ta.value; save(); studyMenu("writing"); }; btn.before(nav);
}
