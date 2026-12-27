"use strict";
/* Yon menyu va bo'limlar orasida yurish */
Object.assign(I, {
  today: svg('<path d="M12 3l4.500 6H14l4 5h-3l4 5H5l4-5H6l4-5H7.500zM12 19v3"/>'),
  plan: svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8.500 15l2.500 2 4.500-4"/>'),
  lessons: svg('<path d="M4 11l8-7 8 7v9H4zM10 20v-5h4v5"/>'),
  pod: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0013 0M12 18v3"/>'),
  radio: svg('<circle cx="12" cy="10" r="2.500"/><path d="M7.500 14.500a6.500 6.500 0 119 0M5 17.500a10 10 0 1114 0M10.500 21l1-6h1l1 6z"/>'),
  more: svg('<path d="M5 7h14M5 12h14M5 17h14"/>')
});
const HUBS = {
  plan: v => startPlan(v), cinema: () => { if (isPod(hallKind)) hallKind = "reel"; cinemaHall(); }, pod: () => { if (!isPod(hallKind)) hallKind = "pod"; cinemaHall(); },
  vocab: () => vocabHub(), reading: () => studyMenu("reading"), listening: () => studyMenu("listening"), writing: () => studyMenu("writing"), speaking: () => speakHub(), race: () => startRace(null)
};
const MENU = [["today", "Bugun", "today"], ["plan", "30 kunlik reja", "plan"], ["cinema", "Kino yozish", "film"], ["pod", "Podkast va BBC", "radio"], ["vocab", "Lug'at", "card"], ["lessons", "Darslar", "lessons"], ["reading", "Reading", "reading"], ["listening", "Listening", "listening"], ["writing", "Writing", "writing"], ["speaking", "Speaking", "pod"], ["race", "Lift poygasi", "lift"]];
const side = $(".side"); let here = "today";
function markNav(id) { here = id; $$("[data-go]", side).forEach(b => b.dataset.go === id ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")); }
function nav(id, arg) {
  const run = () => {
    risky = false; planHit = false; side.classList.remove("open"); $("[data-more]", side)?.setAttribute("aria-expanded", "false"); if (synth) synth.cancel();
    if (id === "today" || id === "lessons") { page = id; origin = ""; visit++; hub = null; if (!room.hidden) { dropVideos(); room.hidden = true; room.innerHTML = ""; home.inert = false; document.body.classList.remove("locked"); } renderHome(); markNav(id); scrollTo(0, 0); if (id === "lessons" && shownLevel !== S.level) requestAnimationFrame(() => moveLift(S.level)); return; }
    openRoom(null); HUBS[id](arg); markNav(id); drawSide();
  };
  if (room.hidden || !risky) return run();
  const d = $("#leave"); d.returnValue = "stay"; d.showModal(); d.onclose = () => { if (d.returnValue === "leave") run(); };
}
function drawSide() {
  const d = due().length, open = side.classList.contains("open");
  side.innerHTML = `<button class="logo" data-go="today" aria-label="Qavat, bosh sahifa"><b>Qavat</b></button>
    <div class="links">${MENU.map(([id, name, ic]) => `<button data-go="${id}">${I[ic]}<span>${name}</span>${id === "vocab" && d ? `<em>${d}</em>` : id === "plan" && S.plan && !S.plan.over ? `<em>${S.plan.day}</em>` : ""}</button>`).join("")}</div>
    <button class="more" data-more aria-expanded="${open}">${I.more}<span>Yana</span></button>
    <div class="me"><p><b>${streak()}</b> kun ketma-ket</p><p><b>${S.xp}</b> ball</p><button class="icon" data-sound aria-label="Tovush effektlari" aria-pressed="${S.sound}">${S.sound ? I.say : I.mute}</button></div>`;
  markNav(here);
}
side.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.go) return nav(b.dataset.go);
  if ("more" in b.dataset) { const o = side.classList.toggle("open"); b.setAttribute("aria-expanded", o); }
  if ("sound" in b.dataset) { S.sound = !S.sound; save(); drawSide(); sfx.tap(); }
});
document.addEventListener("click", e => { if (!e.target.closest(".side")) side.classList.remove("open"); });
home.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target.closest(".paste1"), v = f.elements.u.value.trim(), m = v.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/) || v.match(/^([\w-]{11})$/);
  if (!m) { f.nextElementSibling.textContent = "Bu YouTube havolasiga o'xshamaydi. Masalan: https://youtu.be/ va 11 ta belgi."; return; }
  openRoom(null); markNav("cinema"); showTube({ id: m[1], title: "Sizning videongiz", year: "", level: "", lines: [], mine: true });
});
// Saytni oddiy yozuvda ham to'g'ri holatda tutadi: xona yopilganda menyu bosh sahifani ko'rsatadi
new MutationObserver(() => { if (room.hidden) { markNav(page); drawSide(); } }).observe(room, { attributes: true, attributeFilter: ["hidden"] });
drawSide(); shownLevel = S.level; renderHome();
