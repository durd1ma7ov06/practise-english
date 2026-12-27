"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const home = $("#home"), room = $("#room");
const RM = matchMedia("(prefers-reduced-motion: reduce)");
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const norm = s => s.toLowerCase().replace(/[‘’ʻʼ`]/g, "'").replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Mazmun ---------- */
LEVELS.forEach((L, li) => L.lessons.forEach((x, i) => {
  x.id = L.id + "-" + (i + 1); x.level = li;
  x.words = x.w.map(s => { const [en, uz, ex, exUz] = s.split("|"); return { en, uz, ex, exUz }; });
  x.sents = x.s.map(s => { const [en, uz] = s.split("|"); return { en, uz }; });
}));
const LESSONS = LEVELS.flatMap(L => L.lessons);
const WORDS = new Map(LESSONS.flatMap(x => x.words.map(w => [w.en, w])));

/* ---------- Saqlash ---------- */
const KEY = "qavat-1", GOAL = 60;
const S = Object.assign({ level: 0, placed: false, done: {}, xp: 0, streak: 0, last: "", day: { d: "", xp: 0 }, cards: {}, films: {}, tubes: {}, plan: null, reels: {}, bbc: {}, best: 0, sound: true },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* xotira yopiq bo'lsa ham dars ishlaydi */ } };
const dayStr = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const todayXp = () => S.day.d === dayStr() ? S.day.xp : 0;
const streak = () => S.last >= dayStr(-1) ? S.streak : 0;
function earn(xp) {
  const t = dayStr();
  if (S.last !== t) { S.streak = streak() + 1; S.last = t; }
  S.day = { d: t, xp: todayXp() + xp }; S.xp += xp; save();
}
const due = () => Object.keys(S.cards).filter(k => WORDS.has(k) && S.cards[k].due <= dayStr());
const floorDone = i => LEVELS[i].lessons.every(x => S.done[x.id]);
const nextLesson = () => LEVELS[S.level].lessons.find(x => !S.done[x.id]) || LESSONS.find(x => x.level <= S.level && !S.done[x.id]);

/* ---------- Ovoz ---------- */
let audio;
function tone(notes, type = "triangle") {
  if (!S.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    notes.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .09;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .28);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .3);
    });
  } catch { /* ovozsiz davom etadi */ }
}
const sfx = { yes: () => tone([523, 784]), no: () => tone([220, 175]), win: () => tone([523, 659, 784, 1047]), tap: () => tone([440]) };
let voice = null;
const synth = window.speechSynthesis;
function findVoice() { const v = synth ? synth.getVoices() : []; voice = v.find(x => /en[-_]GB/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; }
findVoice(); if (synth) synth.onvoiceschanged = findVoice;
function speak(text, btn, rate = .9) {
  if (!voice) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice.lang; u.rate = rate;
  $$(".say.on").forEach(b => b.classList.remove("on"));
  if (btn) { btn.classList.add("on"); u.onend = u.onerror = () => btn.classList.remove("on"); }
  synth.speak(u);
}
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- Rasmlar ---------- */
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  x: svg('<path d="M5 5l14 14M19 5L5 19"/>'),
  say: svg('<path d="M4 9.5v5h3.5L13 19V5L7.500 9.500z"/><path d="M16.500 9a4.500 4.500 0 010 6M19 6.500a8 8 0 010 11"/>'),
  mute: svg('<path d="M4 9.5v5h3.5L13 19V5L7.500 9.500z"/><path d="M17 9.500l5 5M22 9.500l-5 5"/>'),
  reading: svg('<path d="M12 6c-2-2-5-2.500-9-2.500v14c4 0 7 .5 9 2.500 2-2 5-2.500 9-2.500v-14c-4 0-7 .5-9 2.500zM12 6v14"/>'),
  listening: svg('<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4.500" height="7" rx="2"/><rect x="16.500" y="14" width="4.500" height="7" rx="2"/>'),
  writing: svg('<path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4"/>'),
  film: svg('<path d="M3 9h18v11H3zM3 9l17-4M8 4.500l2 3.500M14 3.200l2 3.500"/>'),
  card: svg('<rect x="7" y="7" width="14" height="13" rx="2"/><path d="M17 4H5a2 2 0 00-2 2v10"/>'),
  lift: svg('<path d="M7 10l5-6 5 6M7 14l5 6 5-6"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0013 0M12 18v3"/>')
};
const cat = () => `<svg class="cat" viewBox="0 -8 100 112" aria-hidden="true"><path class="tail" d="M76 94c16 0 18-14 12-24" fill="none" stroke="#10264A" stroke-width="8" stroke-linecap="round"/><path d="M22 104c0-26 10-38 28-38s28 12 28 38z" fill="#10264A"/><path d="M18 14l18 12h28l18-12v34c0 17-13 28-32 28S18 65 18 48z" fill="#10264A"/><g class="lids"><circle cx="37" cy="46" r="9" fill="#fff"/><circle cx="63" cy="46" r="9" fill="#fff"/><g class="eye" fill="#10264A"><circle cx="37" cy="46" r="4.500"/><circle cx="63" cy="46" r="4.500"/></g></g><path d="M46 57h8l-4 5z" fill="#CFE6FB"/><path d="M22 22C26 2 50-6 74 6L66 24c-12-6-30-7-44-2z" fill="#C8243B"/><path d="M18 26c14-8 40-9 56 0l-3 8c-16-7-34-7-50 0z" fill="#fff"/><circle cx="77" cy="8" r="7" fill="#fff"/><path d="M40 104V92M60 104V92" stroke="#2B5A9B" stroke-width="3" stroke-linecap="round"/></svg>`;
const DECO = [
  '<svg class="deco" viewBox="0 0 30 32" aria-hidden="true"><path d="M8 32l-2-10h18l-2 10zM14 22C4 20 4 10 5 7c7 2 10 8 10 13 0-7 3-14 10-16 1 9-3 16-9 18z"/></svg>',
  '<svg class="deco" viewBox="0 0 30 32" aria-hidden="true"><path d="M5 12l5 4h9l5-4v11c0 3-1 5-3 6v3H8v-3c-2-1-3-3-3-6z"/></svg>',
  '<svg class="deco" viewBox="0 0 30 32" aria-hidden="true"><path d="M8 4h14l5 12H3zM13.500 16h3v13h-3zM8 29h14v3H8z"/></svg>',
  '<svg class="deco" viewBox="0 0 30 32" aria-hidden="true"><path d="M3 8h6v24H3zM11 4h6v28h-6zM19 11l6-2 4 22-6 1z"/></svg>'
];
document.addEventListener("pointermove", e => {
  const c = $(room.hidden ? ".shaft .cat" : "#room .cat"); if (!c) return;
  const r = c.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .44, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120) * 4;
  c.style.setProperty("--ex", dx / d * k + "px"); c.style.setProperty("--ey", dy / d * k + "px");
}, { passive: true });
function sparks(el, n = 34) {
  if (RM.matches || !el) return;
  const r = el.getBoundingClientRect(), colors = ["#fff", "#173A6E", "#CFE6FB", "#0F7A58"];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i"); s.className = "spark"; s.style.background = colors[i % 4];
    s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px"; document.body.append(s);
    const a = Math.random() * 6.283, v = 90 + Math.random() * 230, x = Math.cos(a) * v, y = Math.sin(a) * v - 90;
    s.animate([{ transform: "none" }, { transform: `translate(${x}px,${y}px) rotate(200deg)`, opacity: 1, offset: .45 }, { transform: `translate(${x * 1.2}px,${y + 330}px) rotate(520deg)`, opacity: 0 }],
      { duration: 1300 + Math.random() * 600, easing: "cubic-bezier(.15,.7,.5,1)" }).onfinish = () => s.remove();
  }
}

/* ---------- Bosh sahifa: Bugun va Darslar ---------- */
let shownLevel = S.level, page = "today", hub = null;
const wood = [[2, 13], [4, 25], [5, 39], [6, 53], [6, 67], [7, 82]]; // archa qatorlari: o'yinchoqlar soni, balandligi (%)
const ballSpots = wood.flatMap(([n, y], r) => Array.from({ length: n }, (_, k) => [50 + (k - (n - 1) / 2) * [13, 12, 12, 12, 13.4, 12.8][r], y + (k % 2 ? 1.6 : 0) + Math.abs(k - (n - 1) / 2) * 1.1]));
const garland = () => `<svg class="garland" viewBox="0 0 1200 46" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 4${Array.from({ length: 8 }, (_, i) => `Q${i * 150 + 75} 44 ${i * 150 + 150} 4`).join("")}" fill="none" stroke="#0C3B33" stroke-width="3"/>${Array.from({ length: 32 }, (_, i) => { const t = (i % 4 + .5) / 4, x = (i >> 2) * 150 + t * 150, y = 4 + 80 * t * (1 - t); return `<g class="bulb b${i % 4}"><rect x="${x - 2.5}" y="${y}" width="5" height="5" fill="#0C3B33"/><ellipse cx="${x}" cy="${y + 10}" rx="5" ry="7"/></g>`; }).join("")}</svg>`;
const newYear = () => { const n = new Date(), m = n.getMonth(), d = n.getDate(); if (m === 0 && d < 15) return "Yangi yil muborak!"; if (m < 10) return ""; const k = Math.round((new Date(n.getFullYear() + 1, 0, 1) - new Date(n.getFullYear(), m, d)) / 864e5); return `Yangi yilga ${k} kun qoldi`; };
const village = `<svg class="village" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="672" cy="72" r="25" fill="#FFF3C9"/>${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 197 + 31) % 1200}" cy="${(i * 83 + 17) % 230}" r="${i % 4 ? 1.3 : 2.2}" fill="#fff" opacity="${.4 + i % 3 * .2}"/>`).join("")}<path d="M0 300c140-70 260-60 400-10s260 20 420-30 260-40 380 20v140H0z" fill="#2B5A9B"/><g fill="#0F4F48" transform="translate(90 106) scale(.72)">${[70, 118, 356, 402, 640, 690, 736].map((x, i) => `<path d="M${x} ${238 + i % 3 * 12}l26 44h-14l20 34h-64l20-34h-14z"/>`).join("")}</g><g transform="translate(196 142) scale(.62)"><path d="M196 286h92v74h-92z" fill="#9B2B34"/><path d="M182 290l60-48 60 48z" fill="#fff"/><path d="M214 306h20v22h-20zM250 306h20v22h-20z" fill="#FFCB3D"/><path d="M270 262v-24h14v34" fill="#6E1C24"/></g><g transform="translate(236 140) scale(.62)"><path d="M474 300h74v62h-74z" fill="#C98A3C"/><path d="M462 304l49-40 49 40z" fill="#fff"/><path d="M490 316h16v18h-16zM518 316h16v18h-16z" fill="#FFF3C9"/></g><path d="M0 356c180-40 330-20 520 0s420 24 680-14v78H0z" fill="#EAF4FD"/></svg>`;
const treeSvg = `<svg viewBox="0 0 400 460" aria-hidden="true"><path d="M182 404h36v44h-36z" fill="#6B3F22"/><path d="M200 34l70 100h-30l66 88h-34l84 108H44l84-108H94l66-88h-30z" fill="#0F6B52"/><path d="M200 210l116 140h-26l74 66H36l74-66H84z" fill="#0B5643"/><path d="M200 34l70 100c-24-10-34 8-52-2s-32 10-48 0-22 6-40 2zM94 222c22-10 34 8 54 0s34 8 52 0 36 8 54 0 32 8 52 0l-28-38H122zM36 416c30-14 48 6 76-2s52 8 88 0 58 8 88 0 46 10 76 2l-40-36H76z" fill="#fff" opacity=".93"/></svg>`;
function renderHome(flick) { home.innerHTML = page === "lessons" ? lessonsPage(flick) : todayPage(); if (page === "lessons") moveLift(shownLevel, false); else { startSnow($(".hero canvas", home)); if (typeof warm === "function") { if (S.plan && !S.plan.over) { const z = scene(S.plan.day); if (S.plan.day % 2) warm(z.i, z.j); const q = podOf(S.plan.day); if (S.plan.day % 2 === 0) warm(q.i, q.j); } $$("[data-reel]", home).forEach(b => warm(...b.dataset.reel.split(",").map(Number), 14)); } } if (typeof drawSide === "function") drawSide(); }
function todayPage() {
  const P = S.plan, ready = typeof dayTasks === "function", T = P && !P.over && ready ? dayTasks(P.day) : null, xp = todayXp(), ends = P ? Object.keys(P.end).length : 0, left = T ? T.filter(t => !taskOk(P.day, t)) : [];
  const quick = !ready ? [] : ["A1", "A2", "B1", "B2"].map(l => { const all = REELS.flatMap((r, i) => r.full.map((x, j) => ({ r, i, j, x }))).filter(z => z.x.level === l && (l > "B" || z.r.kind !== "pod")), fresh = all.filter(z => !(fullKey(z.i, z.j) in S.reels)), L = fresh.length ? fresh : all; return { l, n: all.length, ...L[Math.random() * L.length | 0] }; });
  return `<section class="hero">${village}<canvas aria-hidden="true"></canvas>${garland()}
    <div class="say1">${newYear() ? `<p class="count1">${newYear()}</p>` : ""}<h1>${!P ? "Yangi yilni yangi ingliz tili bilan boshlang" : P.over ? "Archa to'liq yondi!" : `${P.day}-kun: ${esc(DAYS[P.day - 1].theme)}`}</h1>
      <p>${!P ? "30 kun, kuniga 1 soat. Har bajarilgan kun archadagi bitta o'yinchoqni yoqadi." : P.over ? "30 kunning hammasini bajardingiz. Kino va so'zlar bilan davom eting." : left.length ? `Bugun ${T.length - left.length} / ${T.length} topshiriq bajarildi, taxminan ${left.reduce((a, t) => a + t.min, 0)} daqiqa qoldi.` : "Bugungi topshiriqlar tayyor. Kunni yakunlang, o'yinchoq yonadi."}</p>
      <div class="acts"><button class="btn" id="plan-go" data-nav="plan">${!P ? "Rejani boshlash" : P.over ? "Rejani ko'rish" : left.length ? "Davom ettirish" : "Kunni yakunlash"}</button>${!S.placed ? '<button class="btn plain" data-do="place">Darajani aniqlash</button>' : ""}</div></div>
    <div class="tree" role="group" aria-label="30 kunlik reja archasi">${treeSvg}<svg class="star${ends === 30 ? " on" : ""}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2l5 12 13 1-10 8 3 13-11-7-11 7 3-13L2 15l13-1z"/></svg>${ballSpots.map(([x, y], i) => { const d = 30 - i, on = P && P.end[d], now = P && !P.over && P.day === d; return `<button class="ball c${d % 3}${on ? " on" : ""}${now ? " now" : ""}" style="left:${x}%;top:${y}%" data-day="${d}" ${!P || d > P.day ? "disabled" : ""} aria-label="${d}-kun${on ? ", bajarilgan" : now ? ", bugun" : ""}">${d}</button>`; }).join("")}</div></section>
  <section class="block"><h2>Darajangizni tanlang, film darhol boshlanadi</h2><div class="quick">${quick.map(z => `<button data-reel="${z.i},${z.j}"><img src="${frame(z.r, z.x.lines[1][0], 500)}" alt="" loading="lazy" width="500" height="281"><span class="lvl l${z.l}">${z.l}</span><b>${esc(z.r.title)}</b><span>${{ A1: "Juda sodda", A2: "Sodda", B1: "O'rtacha", B2: "Qiyin" }[z.l]}, ${z.n} ta sahna</span></button>`).join("")}</div></section>
  <section class="block two"><div class="card"><h2>${T ? "Bugungi topshiriqlar" : "Reja nimalardan iborat?"}</h2>${T ? `<ul class="mini">${T.map(t => `<li class="${taskOk(P.day, t) ? "ok" : ""}"><i aria-hidden="true"></i><span>${esc(t.t)}</span><em>${t.min} daqiqa</em></li>`).join("")}</ul>` : `<ul class="mini"><li><i></i><span>16 ta yangi so'z</span><em>15 daqiqa</em></li><li><i></i><span>Kino yoki podkastdan 25 satr yozish</span><em>20 daqiqa</em></li><li><i></i><span>Takrorlash, test va yozma ish</span><em>25 daqiqa</em></li></ul>`}<button class="btn plain" data-nav="plan">Rejani ochish</button></div>
    <div class="card"><h2>O'z videongizni yozing</h2><p>YouTube'dagi qo'shiq, podkast yoki kino havolasini joylang.</p><form class="paste1"><input name="u" inputmode="url" placeholder="https://youtu.be/..." aria-label="YouTube havolasi" autocomplete="off"><button class="btn">Ochish</button></form><p class="err" role="alert"></p>
      <div class="goal"><span>Bugungi ball: ${Math.min(xp, GOAL)} / ${GOAL}</span><div><i style="transform:scaleX(${Math.min(1, xp / GOAL)})"></i></div></div></div></section>`;
}
function lessonsPage(flick) {
  const n = nextLesson(), lit = LESSONS.filter(x => S.done[x.id]).length;
  return `<div class="scene"><section class="pitch"><h1>Darslar uyi</h1><p>${n ? `Har dars bitta derazani yoqadi. ${lit} / ${LESSONS.length} tasi yongan, siz ${LEVELS[S.level].id} qavatidasiz.` : "Butun uy yorug'! Istalgan derazani qayta ochishingiz mumkin."}</p><div class="acts">${n ? `<button class="btn" data-lesson="${n.id}">Dars: ${esc(n.t)}</button>` : ""}<button class="btn plain" data-do="place">Darajani aniqlash</button></div></section>
    <section class="house" aria-label="Darslar"><div class="shaft"><div class="lift">${cat()}</div></div>
    ${[4, 3, 2, 1, 0].map(i => { const L = LEVELS[i], k = L.lessons.filter(x => S.done[x.id]).length; return `<div class="floor" data-floor="${i}"><h2><b>${L.id}</b> ${L.name}<small>${i > S.level ? "yopiq" : k + " / 4"}</small></h2><div class="panes">
      ${L.lessons.map((x, j) => { const on = S.done[x.id]; return `<button class="pane${on ? " lit" : ""}${x === n && !on ? " next" : ""}${flick === x.id ? " flick" : ""}" data-lesson="${x.id}" ${i > S.level ? "disabled" : ""} aria-label="${esc(x.t)}${on ? ", tugatilgan" : i > S.level ? ", yopiq" : ""}">${esc(x.t)}${on ? DECO[(i + j) % 4] : ""}</button>`; }).join("")}</div></div>`; }).join("")}<div class="foot"></div></section></div>`;
}
/* Qor: faqat bosh sahifada, sahifa ko'rinib turganda */
let snowId = 0;
function startSnow(c) {
  cancelAnimationFrame(snowId); if (!c || RM.matches) return; const x = c.getContext("2d"), F = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, v: .02 + Math.random() * .045, s: Math.random() * 6 })); let last = performance.now();
  const step = t => { if (!c.isConnected) return; const dt = Math.min(.05, (t - last) / 1000); last = t; const w = c.clientWidth, h = c.clientHeight; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } x.clearRect(0, 0, w, h); x.fillStyle = "#fff"; for (const f of F) { f.y += f.v * dt * (1 + f.r * .5); if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } x.globalAlpha = .35 + f.r * .2; x.beginPath(); x.arc((f.x + Math.sin(t / 2600 + f.s) * .012) * w, f.y * h, f.r, 0, 7); x.fill(); } snowId = requestAnimationFrame(step); };
  snowId = requestAnimationFrame(step);
}
function moveLift(level, smooth = true) {
  const f = $(`[data-floor="${level}"]`), l = $(".shaft .lift"); if (!f || !l) return;
  if (!smooth) l.style.transition = "none";
  l.style.transform = `translateY(${f.offsetTop - 14 + f.offsetHeight - 14 - 78}px)`;
  if (!smooth) { l.offsetWidth; l.style.transition = ""; }
  shownLevel = level;
}
addEventListener("resize", () => moveLift(shownLevel, false));
home.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  if (b.dataset.nav) return nav(b.dataset.nav);
  if (b.dataset.day) return nav("plan", +b.dataset.day);
  if (b.dataset.reel) { const [i, j] = b.dataset.reel.split(",").map(Number); openRoom(b); return showReel(i, j); }
  if (b.dataset.lesson) return startLesson(LESSONS.find(x => x.id === b.dataset.lesson), $(`.pane[data-lesson="${b.dataset.lesson}"]`));
  if (b.dataset.skill) return startStudy(b.dataset.skill, b);
  const act = b.dataset.do;
  if (act === "sound") { S.sound = !S.sound; save(); b.innerHTML = S.sound ? I.say : I.mute; b.setAttribute("aria-pressed", S.sound); sfx.tap(); }
  if (act === "place") startPlacement(b);
  if (act === "review") { openRoom(b); vocabHub(); }
  if (act === "plan") startPlan(b);
  if (act === "race") startRace(b);
  if (act === "cinema") startCinema(b);
});

/* ---------- Xona: ochilish va yopilish ---------- */
let origin = null, visit = 0, keys = null, risky = false, moving = false;
const clipFrom = el => { const r = el.getBoundingClientRect(), o = room.getBoundingClientRect(), c = v => Math.max(0, v) + "px"; return `inset(${c(r.top - o.top)} ${c(o.right - r.right)} ${c(o.bottom - r.bottom)} ${c(r.left - o.left)} round 6px)`; };
function openRoom(from) {
  hub = null; origin = !from ? "" : from.id ? "#" + from.id : from.dataset.reel ? `[data-reel="${from.dataset.reel}"]` : from.dataset.lesson ? `.pane[data-lesson="${from.dataset.lesson}"]` : `[data-do="${from.dataset.do}"]`;
  visit++; keys = null; risky = false; room.className = ""; room.hidden = false; room.scrollTop = 0; home.inert = true; document.body.classList.add("locked");
  dropVideos();
  room.innerHTML = `<div class="bar"><button class="icon" data-x aria-label="Yopish">${I.x}</button><div class="track"><i></i></div></div><div class="stage"></div><div class="dock" aria-live="polite"><div></div></div>`;
  $("[data-x]", room).onclick = askClose;
  if (from && !RM.matches) room.animate([{ clipPath: clipFrom(from) }, { clipPath: "inset(0 0 0 0 round 0)" }], { duration: 520, easing: "cubic-bezier(.7,0,.2,1)" });
}
function askClose() {
  const away = () => hub ? hub() : closeRoom(); if (!risky) return away();
  const d = $("#leave"); d.returnValue = "stay"; d.showModal();
  d.onclose = () => { if (d.returnValue === "leave") { risky = false; away(); } };
}
async function closeRoom(flick) {
  if (room.hidden || moving) return;
  moving = true; visit++; keys = null; if (synth) synth.cancel();
  renderHome(flick); document.body.classList.remove("locked");
  const back = origin && $(origin, home) || $(".house", home) || home;
  if (back.classList.contains("pane")) back.scrollIntoView({ block: "nearest" });
  if (!RM.matches && back !== home) await room.animate([{ clipPath: "inset(0 0 0 0 round 0)" }, { clipPath: clipFrom(back) }], { duration: 420, easing: "cubic-bezier(.7,0,.2,1)" }).finished.catch(() => {});
  dropVideos(); room.hidden = true; room.innerHTML = ""; home.inert = false; moving = false; back.focus?.({ preventScroll: true });
  if (page === "lessons" && shownLevel !== S.level) { sfx.win(); moveLift(S.level); $(`[data-floor="${S.level}"]`).scrollIntoView({ block: "center", behavior: RM.matches ? "auto" : "smooth" }); }
}
document.addEventListener("keydown", e => {
  if (room.hidden || $("#leave").open) return;
  if (e.key === "Escape") { e.preventDefault(); return askClose(); }
  if (keys && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== "INPUT") keys(e);
});
const progress = v => { const i = $(".track i", room); if (i) i.style.transform = `scaleX(${v})`; };
/* Yopilgan video fonda yuklanib, keyingisiga xalaqit bermasin */
const dropVideos = () => $$("video", room).forEach(v => { v.pause(); v.onerror = null; v.removeAttribute("src"); v.load(); });
function stage(html) {
  dropVideos(); const s = $(".stage", room); s.className = "stage"; s.innerHTML = html; room.scrollTop = 0;
  if (!RM.matches) s.animate([{ transform: "translateX(46px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
  $$(".say[data-say]", s).forEach(b => b.onclick = () => speak(b.dataset.say, b));
  return s;
}
function dock(html, cls = "") { const d = $(".dock", room); d.className = "dock " + cls; d.firstElementChild.innerHTML = html; const b = $(".btn", d); if (typeof planButton === "function") planButton(); return b; }
const sayBtn = t => voice ? `<button class="say" data-say="${esc(t)}" aria-label="Tinglash">${I.say}</button>` : "";

/* ---------- Mashqlar dvijogi ---------- */
const TASK = { choice: "To'g'ri javobni tanlang", listen: "Tinglang va ma'nosini tanlang", gap: "Bo'sh joyni to'ldiring", build: "Inglizcha gap tuzing", hear: "Eshitganingizni tuzing", type: "Inglizcha yozing", match: "Juftini toping", speak: "Ovoz chiqarib ayting" };
const ask = (k, inner) => `<p class="task">${TASK[k]}</p><div class="ask">${cat()}<div>${inner}</div></div>`;
const optsHtml = o => `<div class="opts${o.every(x => x.length < 14) ? " short" : ""}">${o.map((x, i) => `<button class="opt" data-v="${esc(x)}"><kbd>${i + 1}</kbd>${esc(x)}</button>`).join("")}</div>`;
const wordHead = t => `<h2>${esc(t)}</h2>`;

/* Har bir mashq: answer(to'g'rimi, to'g'ri javob, izoh) ni bir marta chaqiradi */
const PLAY = {
  options(q, answer) {
    const o = shuffle(q.opts);
    const head = q.k === "gap" ? wordHead(q.q).replace("___", '<span class="gap">&nbsp;</span>') : q.k === "listen" ? sayBtn(q.say) : `${wordHead(q.q)}`;
    const s = stage(ask(q.k, head) + optsHtml(o)), btns = $$(".opt", s);
    if (q.say && (q.k === "listen" || q.auto)) speak(q.say, $(".say", s));
    const go = b => {
      if (b.disabled) return;
      const ok = b.dataset.v === q.a; btns.forEach(x => x.disabled = true);
      if (q.exam) b.classList.add("sel");
      else { b.classList.add(ok ? "good" : "wrong"); btns.find(x => x.dataset.v === q.a).classList.add("good"); }
      const g = $(".gap", s); if (g) { g.textContent = q.exam ? b.dataset.v : q.a; g.classList.add("in"); }
      if (q.k === "gap" && !q.exam) speak(q.q.replace("___", q.a));
      answer(ok, q.k === "listen" ? `${q.say}: ${q.a}` : q.a, q.why);
    };
    btns.forEach(b => b.onclick = () => go(b));
    keys = e => { const b = btns[+e.key - 1]; if (b) go(b); };
  },
  build(q, answer) {
    const words = q.en.split(" "), extra = pick(q.extra, 2);
    const all = shuffle([...words, ...extra]);
    const s = stage(ask(q.k, q.k === "hear" ? sayBtn(q.en) : wordHead(q.uz)) + `<div class="line" aria-label="Javobingiz"></div><div class="tiles">${all.map(w => `<button class="tile">${esc(w)}</button>`).join("")}</div>`);
    if (q.k === "hear") speak(q.en, $(".say", s));
    const line = $(".line", s), tray = $(".tiles", s), check = dock('<span></span><button class="btn" disabled hidden>Tekshirish</button>');
    const upd = () => { check.hidden = check.disabled = !line.children.length; };
    $$(".tile", s).forEach(t => t.onclick = () => {
      const tiles = $$(".tile", s), old = tiles.map(x => x.getBoundingClientRect());
      (t.parentNode === line ? tray : line).append(t); sfx.tap(); upd(); t.focus({ preventScroll: true });
      if (!RM.matches) tiles.forEach((x, i) => { const r = x.getBoundingClientRect(), dx = old[i].left - r.left, dy = old[i].top - r.top; if (dx || dy) x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1.1)" }); });
    });
    check.onclick = () => {
      const got = $$(".tile", line).map(x => x.textContent).join(" "); $$(".tile", s).forEach(x => x.disabled = true);
      const ok = norm(got) === norm(q.en); if (q.k === "build") speak(q.en); answer(ok, q.en, q.k === "hear" ? q.uz : "");
    };
  },
  type(q, answer) {
    const s = stage(ask("type", wordHead(q.uz) + (q.hint ? `<p class="hint">${esc(q.hint)}</p>` : "")) + `<form><input class="type" aria-label="Inglizcha javob" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(q.en[0])}..."></form>`);
    const inp = $("input", s), check = dock('<span></span><button class="btn">Tekshirish</button>'); inp.focus({ preventScroll: true });
    const go = e => { e?.preventDefault(); if (inp.disabled || !inp.value.trim()) return inp.focus(); inp.disabled = true; speak(q.en); answer(norm(inp.value) === norm(q.en), q.en); };
    $("form", s).onsubmit = go; check.onclick = go;
  },
  match(q, answer) {
    const L = shuffle(q.words), R = shuffle(q.words); let sel = null, miss = 0, left = L.length;
    const s = stage(`<p class="task">${TASK.match}</p><div class="opts" style="grid-template-columns:1fr 1fr">${L.map((w, i) => `<button class="opt" data-s="en" data-id="${esc(w.en)}">${esc(w.en)}</button><button class="opt" data-s="uz" data-id="${esc(R[i].en)}">${esc(R[i].uz)}</button>`).join("")}</div>`);
    $$(".opt", s).forEach(b => b.onclick = () => {
      if (b.classList.contains("gone")) return;
      if (b.dataset.s === "en") speak(b.dataset.id);
      if (!sel || sel.dataset.s === b.dataset.s) { sel?.classList.remove("sel"); sel = sel === b ? null : b; sel?.classList.add("sel"); return; }
      const a = sel; sel = null; a.classList.remove("sel");
      if (a.dataset.id === b.dataset.id) { sfx.yes(); [a, b].forEach(x => { x.classList.add("good", "gone"); }); if (!--left) setTimeout(() => answer(miss < 2, "", miss ? `${miss} marta adashdingiz.` : "Birorta xatosiz."), RM.matches ? 0 : 500); }
      else { miss++; sfx.no(); [a, b].forEach(x => { x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 450); }); }
    });
  },
  speak(q, answer) {
    const s = stage(ask("speak", wordHead(q.en) + `<p>${esc(q.uz)}</p>`) + `<div class="word"><div class="row">${sayBtn(q.en)}<button class="say" data-mic aria-label="Gapirish">${I.mic}</button><p data-heard role="status">Mikrofonni bosing va gapni o'qing.</p></div></div>`);
    const mic = $("[data-mic]", s), out = $("[data-heard]", s), my = visit; let over = false;
    dock('<span></span><button class="btn plain">Hozir gapira olmayman</button>').onclick = () => { over = true; answer(null); };
    mic.onclick = () => {
      if (synth) synth.cancel();
      const r = new Rec(); r.lang = "en-GB"; r.maxAlternatives = 3; mic.classList.add("on"); out.textContent = "Eshityapman...";
      r.onresult = e => {
        if (over || my !== visit) return;
        const want = norm(q.en).split(" "), score = Math.max(...[...e.results[0]].map(a => { const h = norm(a.transcript).split(" "); return want.filter(w => h.includes(w)).length / want.length; }));
        out.textContent = "Eshitildi: " + e.results[0][0].transcript;
        if (score >= .7) { over = true; answer(true, "", "Talaffuzingiz tushunarli."); } else out.textContent += ". Yana bir bor urinib ko'ring.";
      };
      r.onerror = e => { if (!over) out.textContent = e.error === "not-allowed" ? "Mikrofonga ruxsat berilmagan. Brauzer sozlamasidan ruxsat bering." : "Ovoz eshitilmadi. Mikrofonga yaqinroq gapiring."; };
      r.onend = () => { mic.classList.remove("on"); if (!over && out.textContent === "Eshityapman...") out.textContent = "Ovoz eshitilmadi. Yana bosing."; };
      try { r.start(); } catch { mic.classList.remove("on"); }
    };
  }
};
const HANDLER = { choice: "options", listen: "options", gap: "options", build: "build", hear: "build", type: "type", match: "match", speak: "speak" };
const PRAISE = ["To'g'ri!", "Zo'r!", "Barakalla!", "Aniq!"];

function play(q, onNext) {
  dock(""); keys = null; let answered = false; const my = visit;
  PLAY[HANDLER[q.k]](q, (ok, right, why) => {
    if (answered || my !== visit) return; answered = true; keys = null;
    if (ok === null) return onNext(null);
    if (q.exam) { sfx.tap(); setTimeout(() => my === visit && onNext(ok), 420); return; }
    (ok ? sfx.yes : sfx.no)(); $("#room .cat")?.classList.add(ok ? "yes" : "no");
    const text = ok ? `<b>${PRAISE[Math.random() * 4 | 0]}</b>${esc(why || "")}` : `<b>${right ? "To'g'risi: " + esc(right) : "Yana mashq kerak"}</b>${esc(why || "")}`;
    const b = dock(`<p>${text}</p><button class="btn">Davom etish</button>`, ok ? "good" : "wrong");
    b.onclick = () => { b.disabled = true; onNext(ok); }; b.focus({ preventScroll: true });
  });
}

/* ---------- Dars ---------- */
function makeExercises(x) {
  const W = shuffle(x.words), others = (w, f) => pick(x.words.filter(o => o !== w), 3).map(o => o[f]);
  const enUz = w => ({ k: "choice", q: w.en, say: w.en, auto: true, a: w.uz, opts: [w.uz, ...others(w, "uz")] });
  const uzEn = w => ({ k: "choice", q: w.uz, a: w.en, opts: [w.en, ...others(w, "en")] });
  const listen = w => voice ? { k: "listen", say: w.en, a: w.uz, opts: [w.uz, ...others(w, "uz")] } : enUz(w);
  const gap = f => ({ k: "gap", q: f[0], a: f[1][0], opts: f[1], why: f[2] });
  const build = (i, k) => { const s = x.sents[i], has = norm(s.en).split(" "); return { k: k === "hear" && !voice ? "build" : k, ...s, extra: x.sents.filter(o => o !== s).flatMap(o => o.en.split(" ")).filter((w, j, a) => /^[a-z']{2,}$/.test(w) && !has.includes(w) && a.indexOf(w) === j) }; };
  return [enUz(W[0]), listen(W[1]), uzEn(W[2]), { k: "match", words: W.slice(3, 8) }, gap(x.f[0]), build(0, "build"), listen(W[3]), gap(x.f[1]),
    build(1, "hear"), { k: "type", uz: W[4].uz, en: W[4].en }, gap(x.f[2]), build(2, "build"), { k: "type", uz: W[0].uz, en: W[0].en },
    ...(Rec ? [{ k: "speak", ...x.sents[0] }] : [])];
}
function startLesson(x, from) {
  openRoom(from);
  const ex = makeExercises(x), total = x.words.length + 1 + ex.length; let step = 0, i = 0;
  const showWord = () => {
    if (i === x.words.length) return showRule();
    const w = x.words[i], again = S.done[x.id];
    stage(`<div class="word"><p class="task">${again ? "So'zni eslang" : "Yangi so'z"}, ${i + 1} / ${x.words.length}</p><div class="big${w.en.length > 11 ? " long" : ""}" aria-label="${esc(w.en)}">${w.en.split(" ").map(p => `<span>${[...p].map(c => `<span>${esc(c)}</span>`).join("")}</span>`).join(" ")}</div><p class="uz">${esc(w.uz)}</p><div class="row">${sayBtn(w.en)}<div><b>${esc(w.ex)}</b><p>${esc(w.exUz)}</p></div></div></div>`);
    if (!RM.matches) $$(".big span span", room).forEach((c, j) => c.animate([{ transform: "translateY(.7em) rotate(12deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, delay: j * 28, fill: "backwards", easing: "cubic-bezier(.3,1.6,.5,1)" }));
    speak(w.en, $(".say", room));
    const b = dock(`${i ? '<button class="btn plain" data-back>Orqaga</button>' : "<span></span>"}<button class="btn" data-next>Keyingi</button>`);
    const back = $("[data-back]", room); if (back) back.onclick = () => { i--; progress(--step / total); showWord(); };
    const nx = $("[data-next]", room); nx.onclick = () => { i++; progress(++step / total); showWord(); }; nx.focus({ preventScroll: true });
  };
  const showRule = () => {
    stage(`<p class="task">Qoida</p><h2>${esc(x.g.h)}</h2><p>${esc(x.g.p).replace(/(^|\s)(-[a-z]+)/g, '$1<span style="white-space:nowrap">$2</span>')}</p><div class="exs">${x.g.ex.map(e => { const [a, b] = e.split("|"); return `<div><b>${esc(a)}</b>${esc(b)}</div>`; }).join("")}</div>`);
    const b = dock(`<span></span><button class="btn">Mashqqa o'tish</button>`); b.focus({ preventScroll: true });
    b.onclick = () => { risky = true; progress(++step / total); run(); };
  };
  const queue = [...ex]; let good = 0, graded = 0;
  const run = () => {
    const q = queue.shift(); if (!q) return finish();
    play(q, ok => {
      if (ok !== null && !q.again) { graded++; if (ok) good++; }
      if (ok === false && q.k !== "match") queue.push({ ...q, again: true }); else step++;
      progress(step / total); run();
    });
  };
  const finish = () => {
    risky = false; progress(1);
    const first = !S.done[x.id], acc = Math.round(good / graded * 100), xp = (first ? 20 : 10) + good;
    S.done[x.id] = Math.max(S.done[x.id] || 0, acc);
    x.words.forEach(w => S.cards[w.en] ||= { box: 0, due: dayStr(1) });
    S.level = Math.max(S.level, S.plan ? x.level : 0); let up = false; if (floorDone(S.level) && S.level < 4) { S.level++; up = true; }
    earn(xp); if (typeof planReport === "function") planReport("lesson", x.id, acc);
    stage(`<div class="done"><div class="bigpane">${cat()}</div><div><h2>${first ? "Chiroq yondi!" : "Yana bir bor mustahkamlandi"}</h2><ul class="facts"><li>Birinchi urinishda ${acc}% to'g'ri</li><li>+${xp} ball</li>${up ? `<li><b>Lift ${LEVELS[S.level].id} qavatiga chiqadi</b></li>` : ""}</ul></div><div class="chips">${x.words.map(w => `<span>${esc(w.en)}</span>`).join("")}</div><p style="grid-column:1/-1">Bu so'zlar ertaga takrorlash uchun keladi.</p></div>`);
    sfx.win(); const my = visit; setTimeout(() => my === visit && sparks($(".bigpane", room)), 650);
    const b = dock(`<span></span><button class="btn">Binoga qaytish</button>`); b.focus({ preventScroll: true }); b.onclick = () => closeRoom(x.id);
  };
  showWord();
}

/* ---------- Daraja testi ---------- */
function startPlacement(from) {
  openRoom(from); risky = true; let lv = 0, i = 0, ok = 0, n = 0, set;
  const total = 15;
  const next = () => {
    if (i === 0) { set = PLACEMENT[lv]; ok = 0; }
    const [q, opts] = set[i];
    play({ k: "gap", q, a: opts[0], opts, exam: true }, r => {
      if (r) ok++; n++; i++; progress(n / total);
      if (i < 3) return next();
      if (ok >= 2 && lv < 4) { lv++; i = 0; return next(); }
      finish(lv);
    });
    const b = dock('<span></span><button class="btn plain">Bilmayman</button>');
    b.onclick = () => { const x = $$(".opt", room); if (x[0].disabled) return; x.forEach(y => y.disabled = true); b.disabled = true; n++; i++; progress(n / total); if (i < 3) return next(); if (ok >= 2 && lv < 4) { lv++; i = 0; return next(); } finish(lv); };
  };
  const finish = l => {
    risky = false; progress(1); S.placed = true; const kept = S.level > l; S.level = Math.max(S.level, l); save(); if (typeof planReport === "function") planReport("place", null, 100);
    stage(`<div class="done"><div class="bigpane">${cat()}</div><div><h2>Sizning qavatingiz: ${LEVELS[l].id}</h2><p style="margin-top:.7rem">${kept ? `Avval ochilgan qavatlar saqlanadi, siz ${LEVELS[S.level].id} qavatida davom etasiz.` : l ? "Pastki qavatlar ham ochiq, xohlagan darsni takrorlashingiz mumkin." : "Eng muhim so'z va qoidalardan boshlaymiz."}</p><p style="margin-top:.7rem">Bu qisqa test, natijasi taxminiy.</p></div></div>`);
    sfx.win(); const b = dock(`<span></span><button class="btn">Liftga chiqish</button>`); b.focus({ preventScroll: true }); b.onclick = () => { page = "lessons"; origin = ".house"; closeRoom(); };
  };
  next();
}

/* ---------- Lift poygasi ---------- */
function startRace(from) {
  openRoom(from); const pool = LESSONS.filter(x => x.level <= S.level).flatMap(x => x.words), T = 60000; let h, wrong, end, last, my = visit;
  const intro = () => {
    keys = null; stage(`<div class="ask">${cat()}<div><h2>Lift poygasi</h2></div></div><p>60 soniya vaqtingiz bor. To'g'ri javob liftni bir qavat ko'taradi, xato bir qavat tushiradi. Ketma-ket beshta to'g'ri javob qo'shimcha qavat beradi.</p>`);
    const b = dock(`<span>${S.best ? "Rekord: " + S.best + "-qavat" : ""}</span><button class="btn">Boshlash</button>`); b.focus({ preventScroll: true }); b.onclick = go;
  };
  const go = () => {
    h = wrong = 0; let run = 0; end = performance.now() + T; dock("");
    stage(`<div class="race"><div class="well"><div class="strip"></div><div class="lift">${cat()}</div></div><div class="quiz"><p class="score"></p><h2 data-w></h2><div class="opts"></div></div></div>`);
    const c = $(".well .cat", room), strip = $(".strip", room), score = $(".score", room), box = $(".quiz .opts", room);
    const paint = () => { score.textContent = `${h}-qavat`; strip.style.backgroundPosition = `0 ${h * 76}px`; };
    const q = () => {
      let w; do w = pool[Math.random() * pool.length | 0]; while (w === last); last = w;
      const o = shuffle([w, ...pick(pool.filter(x => x !== w), 2)]); $("[data-w]", room).textContent = w.en;
      box.innerHTML = o.map((x, i) => `<button class="opt"><kbd>${i + 1}</kbd>${esc(x.uz)}</button>`).join(""); const btns = $$(".opt", box);
      btns.forEach((b, i) => b.onclick = () => {
        if (b.disabled || performance.now() > end) return;
        const ok = o[i] === w; btns.forEach(x => x.disabled = true); btns[o.indexOf(w)].classList.add("good");
        if (ok) { run++; h += run % 5 ? 1 : 2; sfx.yes(); } else { run = 0; wrong++; h = Math.max(0, h - 1); b.classList.add("wrong"); sfx.no(); }
        c.classList.remove("yes", "no"); c.getBoundingClientRect(); c.classList.add(ok ? "yes" : "no"); paint();
        setTimeout(() => my === visit && performance.now() < end && q(), ok ? 260 : 950);
      });
      keys = e => btns[+e.key - 1]?.click();
    };
    paint(); q();
    const tick = setInterval(() => { if (my !== visit) return clearInterval(tick); const l = end - performance.now(); progress(Math.max(0, l / T)); if (l <= 0) { clearInterval(tick); over(); } }, 200);
  };
  const over = () => {
    keys = null; const rec = h > S.best; if (rec) S.best = h; if (h) earn(h); 
    stage(`<div class="done"><div class="bigpane">${cat()}</div><div><h2>${h}-qavatgacha chiqdingiz</h2><ul class="facts">${rec ? "<li><b>Yangi rekord!</b></li>" : `<li>Rekord: ${S.best}-qavat</li>`}<li>${wrong} ta xato</li><li>+${h} ball</li></ul></div></div>`);
    if (rec) { sfx.win(); sparks($(".bigpane", room)); }
    dock('<button class="btn plain" data-home>Binoga qaytish</button><button class="btn" data-again>Yana o\'ynash</button>');
    $("[data-home]", room).onclick = () => closeRoom(); $("[data-again]", room).onclick = go;
  };
  intro();
}

