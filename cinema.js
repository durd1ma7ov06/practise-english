"use strict";
/* Kinoteatr: film replikada to'xtaydi, tomoshabin satrni yozadi, film davom etadi */
const MODES = [["copy", "Tayyor satr", "Satr ko'rinib turadi, ustidan yozasiz"], ["gaps", "Bo'sh so'zlar", "Faqat yashiringan so'zlarni yozasiz"], ["hear", "Eshitib yozish", "Satr yashirin, faqat ovoz va tarjima bor"]];
const wait = ms => new Promise(r => setTimeout(r, ms));
const plain = s => s.replace(/\*/g, "");
const filmSvg = f => `<svg class="film" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="world">${f.scene}</g></svg>`;

function voiceAs(text, who, rate = .88) {
  const guess = 700 + text.length * 75 / rate;
  if (!voice) return wait(guess);
  synth.cancel();
  return new Promise(done => {
    const en = synth.getVoices().filter(v => /^en/i.test(v.lang)), u = new SpeechSynthesisUtterance(text);
    u.voice = en.find(v => (who.v ? /david|mark|george|james|daniel|guy|ryan|\bmale/i : /zira|hazel|susan|samantha|jenny|aria|libby|sonia|female/i).test(v.name)) || en[(who.v || 0) % en.length] || voice; u.lang = u.voice.lang; u.pitch = who.pitch || 1; u.rate = rate;
    u.onend = u.onerror = done; setTimeout(done, guess + 5000); synth.speak(u);
  });
}

/* ---------- Zal: film tanlash ---------- */
function startCinema(from) { openRoom(from); cinemaHall(); }
const tubeCard = t => `<button class="poster" data-y="${t.id}"><img src="${thumb(t.id)}" alt="" loading="lazy" width="320" height="180"><span><b>${esc(t.title)}</b><span>${t.year}, ${t.level}${t.id in S.tubes ? `. Aniqlik ${S.tubes[t.id]}%` : ""}</span></span></button>`;
const clipCards = (kinds, f) => { const L = CLIPS.filter(x => kinds.includes(x.kind) && (!hallLevel || x.level === hallLevel) && x.title.toLowerCase().includes(f)).sort((a, b) => ytSaved(b.id) - ytSaved(a.id)); return [L.map(x => `<button class="poster" data-clip="${x.id}"><img src="${thumb(x.id)}" alt="" loading="lazy" width="320" height="180"><span><b>${esc(x.title)}</b><span>${mmss(x.dur)}. ${ytState(x.id)}</span></span><i class="lvl l${x.level}">${x.level}</i></button>`).join(""), L.length]; };
const ytSaved = id => { try { return !!localStorage.getItem(subsKey(id)); } catch { return false; } };
const YT_ALL = () => [...TV.map(x => ({ ...x, g: TV_GROUPS[x.group] })), ...CLIPS.filter(x => ["star", "foot", "hp", "movie"].includes(x.kind)).map(x => ({ ...x, g: { star: "Mashhur insonlar", foot: "Futbolchilar", hp: "Harry Potter", movie: "Treylerlar" }[x.kind] })), ...TUBES.map(x => ({ ...x, g: x.title.startsWith("Harry Potter") ? "Harry Potter" : "Treylerlar" }))];
const isPod = k => ["pod", "bbc", "work", "ted"].includes(k), ytNote = n => n ? `${n} ta video. YouTube matnni saytga bermaydi, shuning uchun har videoga <b>bir marta</b> transkript joylaysiz. Shundan keyin sayt har satrni o'zi tekshiradi.` : "Bunday video topilmadi. Boshqa daraja yoki nomni tanlang.", ytState = id => { const n = S.ytAt?.[id]; return ytSaved(id) ? n ? `Davom etish: ${n + 1}-satr` : "Yozishga tayyor" : "Transkript kerak"; };
let hallKind = "reel", hallFind = "", hallLevel = "";
const bigThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, thumb = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
function cinemaHall() {
  visit++; risky = false; keys = null; if (synth) synth.cancel(); room.className = "cinema hall"; progress(0); hub = cinemaHall; if (hallKind === "bbc") hallLevel = ""; markNav(isPod(hallKind) ? "pod" : "cinema"); S.films ||= {}; S.tubes ||= {};
  const seen = Object.keys(S.tubes).length, stars = REELS.flatMap((r, i) => (r.kind === "pod") !== isPod(hallKind) ? [] : r.full.map((x, j) => ({ r, i, j, x }))).filter(z => !(fullKey(z.i, z.j) in S.reels) && z.x.level !== "B2"), star = (hallLevel && stars.filter(z => z.x.level === hallLevel).length ? stars.filter(z => z.x.level === hallLevel) : stars)[Math.random() * (hallLevel && stars.filter(z => z.x.level === hallLevel).length || stars.length) | 0] || stars[Math.random() * stars.length | 0] || { r: REELS[0], i: 0, j: 0, x: REELS[0].full[0] };
  const s = stage(`<section class="premiere"><img src="${frame(star.r, star.x.lines[2][0], 960)}" alt=""><div><h2>${esc(star.r.title)}</h2><p>${star.r.year}, ${star.j + 1}-sahna, ${star.x.level} daraja. ${esc(star.r.uz)}</p><div class="acts"><button class="btn" data-star>Eshitib yozish</button><button class="btn plain" data-dice>Boshqasini tanla</button></div></div></section>
    <div class="shelf"><div class="chips2" role="group" aria-label="Bo'lim">${[["reel", "Filmlar"], ["cartoon2", "Multfilmlar"], ["star", "Mashhurlar va sport"], ["ours", "Animatsiya"], ["yt", "YouTube videolari"], ["pod", "Tayyor podkastlar"], ["bbc", "BBC"], ["work", "Ish inglizchasi"], ["ted", "TED-Ed"]].filter(([k]) => isPod(k) === isPod(hallKind)).map(([k, n]) => `<button data-k="${k}">${n}</button>`).join("")}</div><div class="chips2 lvls" role="group" aria-label="Daraja">${["", "A1", "A2", "B1", "B2"].map(l => `<button data-l="${l}">${l || "Barchasi"}</button>`).join("")}</div><input type="search" placeholder="Nomi bo'yicha qidirish" aria-label="Film qidirish" value="${esc(hallFind)}"></div>
    <p class="count" role="status"></p><div class="saveall" hidden></div><div class="wallp"></div>`);
  s.className = "stage hallwide"; dock("");
  const wall = $(".wallp", s);
  const paint = () => {
    $$("[data-k]", s).forEach(b => b.setAttribute("aria-pressed", b.dataset.k === hallKind)); $$("[data-l]", s).forEach(b => b.setAttribute("aria-pressed", b.dataset.l === hallLevel)); $(".lvls", s).hidden = hallKind === "bbc"; markNav(isPod(hallKind) ? "pod" : "cinema"); const f = hallFind.trim().toLowerCase();
    if (["reel", "cartoon2", "pod", "star"].includes(hallKind)) {
      const k = { reel: "film", cartoon2: "cartoon", pod: "pod", star: "star" }[hallKind], more = ["", 0], L = REELS.map((r, i) => [r, i]).filter(([r]) => r.kind === k && r.title.toLowerCase().includes(f));
      if (hallLevel) { const Z = L.flatMap(([r, i]) => r.full.map((x, j) => ({ r, i, j, x }))).filter(z => z.x.level === hallLevel); $(".count", s).textContent = Z.length ? `${hallLevel}: ${Z.length} ta sahna. Eshitasiz, yozasiz, sayt tekshiradi.` : `Bu bo'limda ${hallLevel} darajali sahna yo'q. Boshqa darajani tanlang.`; wall.innerHTML = Z.map(z => `<button class="poster" data-sc="${z.i},${z.j}"><img src="${frame(z.r, z.x.lines[1][0])}" alt="" loading="lazy" width="330" height="186"><span><b>${esc(z.r.title)}</b><span>${z.j + 1}-sahna, ${S.reelAt[fullKey(z.i, z.j)] ? `${S.reelAt[fullKey(z.i, z.j)].done.length} / ` : ""}${z.x.lines.length} satr${fullKey(z.i, z.j) in S.reels ? `. Aniqlik ${S.reels[fullKey(z.i, z.j)]}%` : ""}</span></span><i class="lvl l${z.x.level}">${z.x.level}</i></button>`).join("") + more[0]; if (more[1]) $(".count", s).textContent = `${hallLevel}: ${Z.length + more[1]} ta video. Hammasini eshitib yozasiz.`; return; }
      $(".count", s).textContent = L.length ? `${L.length} ta video, ${L.reduce((a, [r]) => a + r.full.length, 0)} ta sahna. Eshitasiz, yozasiz, sayt tekshiradi.` : "Bu bo'limda bunday nom topilmadi.";
      wall.innerHTML = L.map(([r, i]) => { const d = r.full.filter((x, j) => fullKey(i, j) in S.reels).length; return `<button class="poster" data-reel="${i}"><img src="${frame(r, r.full[0].lines[1][0])}" alt="" loading="lazy" width="330" height="186"><span><b>${esc(r.title)}</b><span>${r.year}, ${(v => v.length > 1 ? v[0] + "–" + v.at(-1) : v[0])([...new Set(r.full.map(x => x.level))].sort())}. ${d ? `${d} / ` : ""}${r.full.length} sahna</span></span></button>`; }).join("") + more[0]; if (more[1]) $(".count", s).textContent = `${L.length + more[1]} ta video. Hammasini eshitib yozasiz.`;
    } else if (hallKind === "yt") {
      const L = YT_ALL().filter(x => (!hallLevel || x.level === hallLevel) && x.title.toLowerCase().includes(f)).sort((a, b) => ytSaved(b.id) - ytSaved(a.id)), G = [...new Set(L.map(x => x.g))];
      $(".count", s).innerHTML = ytNote(L.length);
      wall.innerHTML = G.map(g => `<h3 class="grp">${g}</h3>` + L.filter(x => x.g === g).map(x => `<button class="poster" data-yt="${x.id}"><img src="${thumb(x.id)}" alt="" loading="lazy" width="320" height="180"><span><b>${esc(x.title)}</b><span>${ytState(x.id)}</span></span><i class="lvl l${x.level}">${x.level}</i></button>`).join("")).join("");
    } else if (["hp", "work", "ted"].includes(hallKind)) {
      const t = hallKind === "hp" ? TUBES.filter(x => x.title.startsWith("Harry Potter") && (!hallLevel || x.level === hallLevel) && x.title.toLowerCase().includes(f)) : [], [h, n] = clipCards([hallKind], f); wall.innerHTML = t.map(tubeCard).join("") + h;
      $(".count", s).innerHTML = ytNote(n + t.length);
    } else if (hallKind === "bbc") {
      const L = BBC.filter(b => b.title.toLowerCase().includes(f)).sort((a, b) => ytSaved(b.id) - ytSaved(a.id)); $(".count", s).innerHTML = ytNote(L.length);
      wall.innerHTML = L.map(b => `<button class="poster" data-bbc="${b.id}"><img src="${thumb(b.id)}" alt="" loading="lazy" width="320" height="180"><span><b>${esc(b.title)}</b><span>6 daqiqa, B1. ${ytState(b.id)}</span></span></button>`).join("");
    } else if (hallKind === "ours") {
      $(".count", s).textContent = "Bu animatsion filmlar har replikada to'xtaydi. Satrni yozsangiz, davom etadi.";
      wall.innerHTML = FILMS.map((f, i) => hallLevel && f.level !== hallLevel ? "" : `<button class="poster" data-f="${i}">${filmSvg(f)}<span><b>${f.title}</b><span>${f.level}, ${esc(f.uz)}${f.id in S.films ? `. Aniqlik ${S.films[f.id]}%` : ""}</span></span></button>`).join("") + `<button class="poster own" data-own><span><b>O'z kinongiz</b><span>Kompyuterdagi video va uning inglizcha subtitri (.srt yoki .vtt)</span></span></button>`;
    } else {
      const list = TUBES.filter(t => (!hallLevel || t.level === hallLevel) && t.title.toLowerCase().includes(f));
      const [mh, mn] = clipCards(["movie"], f);
      $(".count", s).textContent = list.length + mn ? `${list.length + mn} ta film${seen ? `, ${seen} tasi yozilgan` : ""}` : "Bunday treyler topilmadi. Boshqa daraja yoki nomni sinab ko'ring.";
      wall.innerHTML = list.map(tubeCard).join("") + mh;
    }
  };
  paint(); saveBox($(".saveall", s));
  $$("[data-k]", s).forEach(b => b.onclick = () => { hallKind = b.dataset.k; paint(); saveBox($(".saveall", s)); });
  $$("[data-l]", s).forEach(b => b.onclick = () => { hallLevel = b.dataset.l; cinemaHall(); $(`[data-l="${hallLevel}"]`, room).focus({ preventScroll: true }); });
  $("input", s).oninput = e => { hallFind = e.target.value; if (hallKind === "ours") hallKind = "all"; paint(); };
  $("[data-star]", s).onclick = () => showReel(star.i, star.j); $("[data-dice]", s).onclick = () => cinemaHall();
  wall.onclick = e => { const b = e.target.closest("button"); if (!b) return; const mine = x => showTube({ id: x.id, title: x.title, year: "", level: x.level || "B1", lines: [], mine: true }); if (b.dataset.clip) mine(CLIPS.find(x => x.id === b.dataset.clip)); else if (b.dataset.sc) showReel(...b.dataset.sc.split(",").map(Number)); else if (b.dataset.reel) reelPage(+b.dataset.reel); else if (b.dataset.bbc) mine(BBC.find(x => x.id === b.dataset.bbc)); else if (b.dataset.yt) mine(YT_ALL().find(x => x.id === b.dataset.yt)); else if (b.dataset.f) showFilm(FILMS[b.dataset.f]); else ownSetup(); };
}

const SCENE_MB = Math.round(REELS.reduce((a, r) => a + r.full.reduce((b, x) => b + segsOf(x.lines).reduce((c, g) => c + g[1] - g[0] + 4, 0), 0), 0) * .085 / 50) * 50;
/* Hamma sahnalarni kompyuterga yuklab qo'yish */
let saveRun = 0;
function saveBox(el) {
  el.hidden = true; const run = ++saveRun;
  if (location.protocol === "file:" || ["bbc", "work", "ted", "yt", "ours"].includes(hallKind)) return; const my = visit;
  const show = async () => {
    if (my !== visit || run !== saveRun) return; let j; try { j = await fetch("/hammasi").then(r => r.json()); } catch { return; } if (my !== visit || run !== saveRun) return; el.hidden = false;
    if (j.on) { el.innerHTML = `<span>Yuklanmoqda: ${j.done} / ${j.total} bo'lak. Boshqa mashqlarni qilib turishingiz mumkin.</span><div class="track2"><i style="transform:scaleX(${j.done / j.total})"></i></div>`; return setTimeout(show, 2000); }
    if (j.total && !j.failed) { el.innerHTML = "<span>Hamma sahnalar kompyuterda. Ular darhol ochiladi.</span>"; return; }
    el.innerHTML = `<span>${j.failed ? `${j.failed} ta bo'lak yuklanmadi.` : "Video sekin ochilsa, hamma sahnalarni bir marta yuklab qo'ying (taxminan " + SCENE_MB + " MB)."}</span><button class="btn outline">${j.failed ? "Qolganini yuklash" : "Hammasini yuklab qo'yish"}</button>`; $("button", el).onclick = async () => { await fetch("/hammasi", { method: "POST" }); show(); };
  }; show();
}
/* ---------- YouTube filmi: tomosha, yozish, diktant ---------- */
let ytReady;
const loadYT = () => ytReady ||= new Promise((ok, no) => {
  if (window.YT && YT.Player) return ok(); window.onYouTubeIframeAPIReady = ok;
  const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { ytReady = null; no(); }; document.head.append(s);
});
const subsKey = id => KEY + "-subs-" + id;
function parsePasted(text) {
  if (text.includes("-->")) return parseSubs(text);
  const cues = []; let cur = null;
  text.replace(/\r/g, "").split("\n").forEach(l => {
    const m = l.trim().match(/^\(?((?:\d+:)?\d{1,2}:\d{2})\)?\s*(.*)$/);
    if (m) { cur = { start: m[1].split(":").reduce((a, b) => a * 60 + +b, 0), text: m[2] }; cues.push(cur); } else if (cur && l.trim()) cur.text += " " + l.trim();
  });
  cues.forEach(c => { c.text = c.text.trim(); }); const spoken = /^(\d+ (hours?|minutes?|seconds?),? ?)+/, tagged = cues.length > 2 && cues.filter(c => spoken.test(c.text)).length > cues.length * .6;
  cues.forEach((c, i) => { c.end = cues[i + 1] ? Math.max(cues[i + 1].start, c.start + 1) : c.start + 5; c.text = (tagged ? c.text.replace(spoken, "") : c.text).replace(/\[[^\]]*\]|\([^)]*\)|♪|>>|\*/g, " ").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim(); });
  return cues.filter(c => /[a-z]/i.test(c.text));
}
async function showTube(t) {
  room.className = "cinema"; const my = ++visit, alive = () => my === visit, link = `https://www.youtube.com/watch?v=${t.id}`; risky = false; keys = null; if (synth) synth.cancel();
  let phase = "watch", clip = null, i = 0, yt = null, timer = 0;
  const ui = typist(`<div id="yt"></div><div class="curtain"><i></i><i></i></div>`, t.lines.length, r => phase === "dict" ? clip(r) : voiceAs(plain(t.lines[i].en), { v: 0 }, .88 * r)), s = ui.s, screen = $(".screen", s);
  s.classList.add("tube"); const script = $(".script", s), tools = $(".tools", s), info = document.createElement("div"); info.className = "info"; s.append(info);
  const parts = (typing, html) => { script.hidden = tools.hidden = !typing; info.innerHTML = html; info.hidden = !html; };
  const failed = () => { if (!alive()) return; $(".curtain", s)?.remove(); $("#yt", s).outerHTML = `<div class="noyt"><p>${location.protocol === "file:" ? "Sayt fayl sifatida ochilgan, YouTube bunday holatda videoni ko'rsatmaydi. Papkadagi \"Saytni ochish.bat\" faylini ikki marta bosing." : "Video ochilmadi. Internetni tekshiring yoki uni YouTube'da oching."}</p><a class="btn" href="${link}" target="_blank" rel="noopener">YouTube'da ochish</a></div>`; };
  const mount = () => new Promise((ok, no) => { yt = new YT.Player("yt", { videoId: t.id, host: "https://www.youtube-nocookie.com", playerVars: { playsinline: 1, rel: 0, hl: "en", cc_load_policy: 0 }, events: { onReady: ok, onError: no } }); setTimeout(no, 15000); });
  const watch = () => {
    phase = "watch"; risky = false; progress(0);
    if (t.mine) return dictSetup();
    parts(false, `<div class="head"><div><h2>${esc(t.title)}</h2><p>${t.year}, ${t.level} daraja. Avval treylerni ko'ring, keyin film haqidagi gaplarni yozing.</p></div><div class="ctl"><button class="btn outline" data-b>5 soniya orqaga</button><button class="btn outline" data-s aria-pressed="false">Sekinroq</button></div></div>
      <div class="vocab">${t.lines.map(l => `<button data-w="${esc(l.word[0])}"><b>${esc(l.word[0])}</b><span>${esc(l.word[1])}</span></button>`).join("")}</div>`);
    $("[data-b]", info).onclick = () => yt?.seekTo?.(Math.max(0, yt.getCurrentTime() - 5), true);
    $("[data-s]", info).onclick = e => { const on = e.currentTarget.getAttribute("aria-pressed") !== "true"; e.currentTarget.setAttribute("aria-pressed", on); yt?.setPlaybackRate?.(on ? .75 : 1); };
    $$("[data-w]", info).forEach(b => b.onclick = () => { yt?.pauseVideo?.(); voiceAs(b.dataset.w, { v: 0 }, .8); });
    dock(`<button class="btn plain" data-hall>Zalga qaytish</button><span class="pair"><button class="btn plain" data-dict>Diktant</button><button class="btn" data-write>Film haqida yozish</button></span>`);
    $("[data-hall]", room).onclick = cinemaHall; $("[data-dict]", room).onclick = dictSetup; $("[data-write]", room).onclick = write;
  };
  const write = async () => {
    phase = "write"; risky = true; yt?.pauseVideo?.(); parts(true, ""); dock(""); $("[data-r='1']", tools).textContent = "Talaffuzi";
    for (i = 0; i < t.lines.length; i++) { const l = t.lines[i], typed = ui.ask(i, l.en, l.uz, `${i + 1} / ${t.lines.length}`); await typed; await wait(700); if (!alive()) return; }
    done(true);
  };
  const done = main => {
    clearInterval(timer); yt?.pauseVideo?.(); risky = false; progress(1); const { acc, cpm } = report(ui.stat); let xp = 0;
    if (ui.stat.chars) { xp = main ? (t.id in S.tubes ? 5 : 12) + Math.round(acc / 20) : Math.min(60, Math.round(ui.stat.chars / 12)); if (main) S.tubes[t.id] = Math.max(S.tubes[t.id] || 0, acc); earn(xp); }
    if (main) t.lines.forEach(l => { if (WORDS.has(l.word[0])) S.cards[l.word[0]] ||= { box: 0, due: dayStr(1) }; }); save(); visit++;
    const next = t.mine ? t : TUBES[(TUBES.indexOf(t) + 1) % TUBES.length];
    stage(`<div class="credits"><h2>${esc(t.title)}</h2>${ui.stat.chars ? `<ul class="facts"><li>Aniqlik: ${acc}%</li><li>Tezlik: daqiqasiga ${cpm} belgi</li><li>+${xp} ball</li></ul>` : "<p>Hali satr yozilmadi.</p>"}</div>`);
    if (ui.stat.chars) { sfx.win(); sparks($(".credits h2", room)); }
    dock(`<button class="btn plain" data-hall>Zalga qaytish</button><button class="btn" data-next>${t.mine ? "Qayta" : "Keyingi"}: ${esc(next.title.length > 26 ? next.title.slice(0, 25) + "…" : next.title)}</button>`);
    $("[data-hall]", room).onclick = cinemaHall; const n = $("[data-next]", room); n.onclick = () => showTube(next); n.focus({ preventScroll: true });
  };
  const dictSetup = () => {
    let old = ""; try { old = localStorage.getItem(subsKey(t.id)) || ""; } catch { /* */ }
    parts(false, `<div class="head"><div><h2>${esc(t.title)}</h2><p>Bu videoga transkriptni bir marta joylang. Keyin video har satrda to'xtaydi, siz yozasiz, sayt har harfni tekshiradi.</p></div></div>
      <ol class="how"><li><a href="${link}" target="_blank" rel="noopener">Videoni YouTube'da oching</a>.</li><li>Tavsifni yoying va "Show transcript" (Transkriptni ko'rsatish) tugmasini bosing.</li><li>Matnni vaqtlari bilan nusxalab, shu yerga joylang.</li></ol>
      <textarea class="paste" aria-label="Transkript" placeholder="0:05&#10;Hello, my friend..." spellcheck="false">${esc(old)}</textarea><p class="err" role="alert"></p>`);
    dock(`<button class="btn plain" data-back>Orqaga</button><button class="btn" data-go>Diktantni boshlash</button>`); $("[data-back]", room).onclick = t.mine ? cinemaHall : watch;
    $("[data-go]", room).onclick = () => {
      const raw = $(".paste", info).value, cues = parsePasted(raw);
      if (!yt?.playVideo) { $(".err", info).textContent = "Video hali ochilmagan. Bir necha soniyadan keyin qayta bosing."; return; }
      if (!cues.length) { $(".err", info).textContent = "Matnda vaqtlar topilmadi. Har satr oldida 0:05 kabi vaqt bo'lishi kerak."; return; }
      try { localStorage.setItem(subsKey(t.id), raw); } catch { /* */ } dict(cues);
    };
    info.scrollIntoView({ block: "nearest", behavior: RM.matches ? "auto" : "smooth" });
  };
  const dict = async cues => {
    phase = "dict"; risky = true; parts(true, ""); $("[data-r='1']", tools).textContent = "Qayta ko'rish"; try { yt.destroy(); $("#yt", s) || screen.insertAdjacentHTML("afterbegin", '<div id="yt"></div>'); await mount(); } catch { return failed(); } if (!alive()) return;
    const pos = { i: Math.min(cues.length - 1, S.ytAt?.[t.id] || 0) }; ui.onLine = () => { (S.ytAt ||= {})[t.id] = pos.i + 1 < cues.length ? pos.i + 1 : 0; save(); }; clip = (r = 1) => { clearInterval(timer); const c = cues[pos.i]; yt.setPlaybackRate(r < 1 ? .75 : 1); yt.seekTo(Math.max(0, c.start - .1), true); yt.playVideo(); let begun = false; timer = setInterval(() => { if (!alive()) return clearInterval(timer); const now = yt.getCurrentTime(); if (Math.abs(now - c.start) < 1.5) begun = true; if (begun && now >= c.end) { clearInterval(timer); yt.pauseVideo(); } }, 60); };
    if (await dictate(ui, cues, pos, clip, alive)) done(false);
  };
  watch();
  try { if (location.protocol === "file:") throw 0; await loadYT(); if (!alive()) return; await mount(); if (alive()) { $(".curtain", s)?.classList.add("open"); if (t.mine && ytSaved(t.id) && !t.edit) $("[data-go]", room)?.click(); } }
  catch { failed(); }
}
/* Satrma-satr diktant: YouTube ham, kompyuterdagi video ham ishlatadi */
async function dictate(ui, cues, pos, clip, alive) {
  let go; const jump = n => { pos.i = n; go("jump"); };
  while (pos.i < cues.length) {
    dock(`<label class="jump">Satr <input type="number" min="1" max="${cues.length}" value="${pos.i + 1}"> / ${cues.length}</label><button class="btn plain" data-end>Tugatish</button>`);
    $(".jump input", room).onchange = e => jump(Math.min(cues.length, Math.max(1, e.target.value | 0)) - 1); $("[data-end]", room).onclick = () => jump(cues.length);
    const jumped = new Promise(r => go = r); clip();
    const how = await Promise.race([ui.ask(pos.i, cues[pos.i].text, cues[pos.i].uz || "", cues[pos.i].who || "", cues.length).then(() => "typed"), jumped]);
    if (!alive()) return false; if (how === "typed") { ui.onLine?.(); await wait(600); if (!alive()) return false; do pos.i++; while (pos.done?.has(pos.i)); }
  }
  return true;
}

/* ---------- Yozish paneli: film ham, video ham shundan foydalanadi ---------- */
function typist(screenHtml, count, onReplay) {
  S.mode ||= "copy"; const my = visit;
  const s = stage(`<div class="screen">${screenHtml}</div>
    <div class="script"><p class="who"></p><div class="typeline"><div class="letters" aria-hidden="true"></div><input aria-label="Replikani yozing" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></div><p class="tr"></p></div>
    <div class="tools"><button class="btn outline" data-r="1">Qayta ko'rish</button><button class="btn outline" data-r=".6">Sekinroq</button><button class="btn outline" data-hint>Harfni ko'rsatish</button>
    <div class="modes" role="group" aria-label="Yozish usuli">${MODES.map(m => `<button data-m="${m[0]}" title="${esc(m[2])}">${m[1]}</button>`).join("")}</div></div>`);
  const inp = $(".typeline input", s), box = $(".letters", s);
  let cells = [], pos = 0, last = "", miss = 0, line = "", tr = "", finish = null;
  const stat = { lines: 0, hard: [], hit: 0, miss: 0, ms: 0, chars: 0 }; let began = 0;
  const paint = () => {
    cells.forEach((c, i) => { c.el.className = (c.done ? c.bad ? "ok bad" : c.given ? "ok given" : "ok" : c.ghost ? "ghost" : c.need ? "blank" : "ok given") + (i === pos ? " here" : ""); c.el.textContent = c.done || c.ghost || !c.need ? c.ch : "\u00a0"; });
  };
  const skip = () => { while (pos < cells.length && !cells[pos].need) cells[pos++].done = true; };
  const build = () => {
    cells = []; pos = 0; miss = 0; box.innerHTML = ""; const mode = S.mode;
    let hidden = false; const marked = /\*/.test(line);
    line.split(" ").forEach((w, wi, all) => {
      const el = document.createElement("span"); el.className = "w"; box.append(el, " ");
      const gap = mode !== "gaps" || (marked ? null : /[a-z]{4,}/i.test(w) && wi % 3 === 1 || all.length < 3);
      for (const ch of w) {
        if (ch === "*") { hidden = !hidden; continue; }
        const c = { ch, el: document.createElement("i"), need: /[a-z0-9]/i.test(ch) && (gap === null ? hidden : gap), ghost: mode === "copy" };
        if (mode === "gaps" && !c.need) c.given = true;
        el.append(c.el); cells.push(c);
      }
    });
    if (!cells.some(c => c.need)) cells.forEach(c => { if (/[a-z0-9]/i.test(c.ch)) { c.need = true; c.given = false; } });
    skip(); paint(); inp.value = last = ""; $(".tr", s).textContent = tr;
    $$("[data-m]", s).forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
  };
  const advance = () => {
    skip(); paint(); progressLine();
    if (pos >= cells.length && finish) { const f = finish; finish = null; stat.ms += performance.now() - began; stat.chars += cells.filter(c => c.need).length; stat.lines++; $$(".w", box).forEach(w => { if ($(".bad", w)) stat.hard.push(w.textContent.replace(/[^A-Za-z0-9' -]/g, "")); }); tone([1568]); box.classList.add("full"); f(); }
  };
  let index = 0; const progressLine = () => progress((index + pos / Math.max(1, cells.length)) / count);
  const letter = ch => {
    if (!finish || pos >= cells.length) return;
    const c = cells[pos];
    if (c.ch.toLowerCase() === ch.toLowerCase()) { began ||= performance.now(); c.done = true; if (!c.bad) stat.hit++; miss = 0; pos++; clack(); advance(); }
    else {
      if (!c.bad) { c.bad = true; stat.miss++; } miss++; sfx.no();
      if (!RM.matches) box.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], { duration: 150 });
      if (miss >= 3) { c.ghost = true; paint(); }
    }
  };
  inp.oninput = () => {
    const v = inp.value; let k = 0; while (k < v.length && v[k] === last[k]) k++;
    last = v; for (const ch of v.slice(k)) if (/[a-z0-9]/i.test(ch)) letter(ch);
  };
  const focus = () => inp.focus({ preventScroll: true });
  $("[data-hint]", s).onclick = () => { const c = cells[pos]; if (finish && c) { if (!c.bad) { c.bad = true; stat.miss++; } c.ghost = true; paint(); } focus(); };
  $$("[data-r]", s).forEach(b => b.onclick = () => { onReplay(+b.dataset.r); focus(); });
  $$("[data-m]", s).forEach(b => b.onclick = () => { S.mode = b.dataset.m; S.modeSet = 1; save(); if (finish) { build(); } else $$("[data-m]", s).forEach(x => x.setAttribute("aria-pressed", x === b)); focus(); });
  return {
    s, stat, focus,
    ask(i, text, uz, who, total) { index = i; if (total) count = total; line = text; tr = uz; began = 0; box.classList.remove("full"); $(".who", s).textContent = who; return new Promise(r => { finish = () => my === visit && r(); build(); focus(); }); },
    caption(text, uz, who) { finish = null; box.textContent = plain(text); $(".tr", s).textContent = uz; $(".who", s).textContent = who; }
  };
}
let hiss;
function clack() {
  if (!S.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    if (!hiss) { hiss = audio.createBuffer(1, audio.sampleRate * .03, audio.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    const b = audio.createBufferSource(), g = audio.createGain(), f = audio.createBiquadFilter(); b.buffer = hiss; b.playbackRate.value = .8 + Math.random() * .4; f.type = "bandpass"; f.frequency.value = 2200; g.gain.value = .5;
    b.connect(f).connect(g).connect(audio.destination); b.start();
  } catch { /* ovozsiz */ }
}
const report = st => ({ acc: Math.round(100 * st.hit / Math.max(1, st.hit + st.miss)), cpm: Math.round(st.chars / Math.max(1, st.ms) * 60000) });

/* ---------- Animatsion film ---------- */
async function showFilm(f) {
  const my = ++visit, alive = () => my === visit; risky = true; if (synth) synth.cancel();
  let i = 0, take = 0;
  const ui = typist(filmSvg(f) + `<div class="leader"><span>3</span></div><div class="titles"><b>${f.title}</b><span>${esc(f.uz)}</span></div>`, f.lines.length, r => act(i, r));
  dock(""); const svgEl = $(".film", ui.s), world = $(".world", svgEl), names = Object.keys(f.cast);
  const cam = ([x, y, z]) => { const c = (v, size) => Math.min(0, Math.max(size - size * z, size / 2 - v * z)); world.style.transform = `translate(${c(x, 320)}px,${c(y, 180)}px) scale(${z})`; };
  const nice = id => id[0].toUpperCase() + id.slice(1);
  const act = async (n, rate = 1) => {
    const t = ++take, L = f.lines[n]; cam(L[3]);
    svgEl.setAttribute("class", "film " + f.lines.slice(0, n + 1).map(x => x[4] || "").join(" ") + (L[4] ? " now-" + L[4] : ""));
    $$(".actor", svgEl).forEach(a => a.classList.toggle("talk", a.dataset.a === L[0]));
    await voiceAs(plain(L[1]), f.cast[L[0]], .88 * rate);
    if (alive() && t === take) $$(".talk", svgEl).forEach(a => a.classList.remove("talk"));
  };
  ui.caption("", "", ""); ui.focus();
  const leader = $(".leader", ui.s), titles = $(".titles", ui.s);
  if (RM.matches) leader.remove();
  else { for (const n of [3, 2, 1]) { leader.firstChild.textContent = n; tone([n === 1 ? 880 : 440]); await wait(520); if (!alive()) return; } leader.remove(); }
  titles.classList.add("on"); await wait(1500); if (!alive()) return; titles.classList.remove("on");
  for (; i < f.lines.length; i++) {
    const L = f.lines[i], typed = ui.ask(i, L[1], L[2], nice(L[0])); act(i); await typed; await wait(850); if (!alive()) return;
  }
  // Mukofot: film to'xtovsiz, ikki tilli subtitr bilan
  i = f.lines.length - 1; risky = false; progress(1); const { acc, cpm } = report(ui.stat), first = !(f.id in S.films), xp = (first ? 20 : 8) + Math.round(acc / 10);
  S.films[f.id] = Math.max(S.films[f.id] || 0, acc); earn(xp);
  $(".tools", ui.s).hidden = true; $(".typeline input", ui.s).disabled = true;
  let skipIt; const skipped = new Promise(r => skipIt = r); let stop = false;
  const b = dock(`<p>Endi filmni to'xtovsiz tomosha qiling.</p><button class="btn">O'tkazib yuborish</button>`); b.focus({ preventScroll: true }); b.onclick = () => { stop = true; skipIt(); };
  svgEl.setAttribute("class", "film"); cam([160, 90, 1]); await Promise.race([wait(900), skipped]);
  for (let n = 0; n < f.lines.length && !stop && alive(); n++) { const L = f.lines[n]; ui.caption(L[1], L[2], nice(L[0])); await Promise.race([act(n).then(() => wait(500)), skipped]); }
  if (!alive()) return; if (synth) synth.cancel();
  stage(`<div class="credits"><h2>${f.title}</h2><ul class="facts"><li>Ssenariyni yozdi: <b>siz</b></li><li>Rollarda: ${names.map(nice).join(", ")}</li><li>Aniqlik: ${acc}%</li><li>Tezlik: daqiqasiga ${cpm} belgi</li><li>+${xp} ball</li></ul></div>`);
  sfx.win(); sparks($(".credits h2", room));
  dock(`<button class="btn plain" data-hall>Boshqa film</button><button class="btn" data-more>Yana yozish</button>`);
  $("[data-hall]", room).onclick = cinemaHall; const m = $("[data-more]", room); m.onclick = () => showFilm(f); m.focus({ preventScroll: true });
}

/* ---------- O'z videosi ---------- */
function parseSubs(text) {
  const sec = t => { const p = t.trim().replace(",", ".").split(":").map(Number); return p.reduce((a, b) => a * 60 + b, 0); };
  return text.replace(/^\ufeff/, "").replace(/\r/g, "").split(/\n\s*\n/).flatMap(block => {
    const rows = block.split("\n"), k = rows.findIndex(r => r.includes("-->")); if (k < 0) return [];
    const [a, b] = rows[k].split("-->"), start = sec(a), end = sec(b.trim().split(/\s+/)[0]);
    const t = rows.slice(k + 1).join(" ").replace(/<[^>]*>|\{[^}]*\}|\[[^\]]*\]|\([^)]*\)|♪|\*/g, " ").replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/^- ?/, "").trim();
    return /[a-z]/i.test(t) && end > start ? [{ start, end, text: t }] : [];
  });
}
function ownSetup() {
  visit++; const my = visit; risky = false;
  const s = stage(`<h2>O'z kinongizni oching</h2><p>Ikkala fayl ham shu kompyuterda qoladi, hech qayerga yuborilmaydi. Video MP4 yoki WebM bo'lsin.</p>
    <label class="file"><b>Video fayl</b><input type="file" accept="video/*" data-v></label><label class="file"><b>Inglizcha subtitr (.srt yoki .vtt)</b><input type="file" accept=".srt,.vtt" data-s></label><p role="alert" class="err"></p>`);
  const b = dock(`<button class="btn plain" data-hall>Orqaga</button><button class="btn" data-go>Filmni boshlash</button>`); $("[data-hall]", room).onclick = cinemaHall;
  $("[data-go]", room).onclick = async () => {
    const v = $("[data-v]", s).files[0], t = $("[data-s]", s).files[0], err = $(".err", s);
    if (!v || !t) { err.textContent = !v ? "Avval video faylni tanlang." : "Subtitr faylini ham tanlang."; return; }
    const cues = parseSubs(await t.text()); if (my !== visit || run !== saveRun) return;
    if (!cues.length) { err.textContent = "Bu subtitrda inglizcha satr topilmadi. Boshqa .srt yoki .vtt faylni tanlang."; return; }
    showVideo(v, cues);
  };
}
async function showVideo(file, cues) {
  const my = ++visit, alive = () => my === visit, url = URL.createObjectURL(file); risky = true; let timer = 0; const pos = { i: 0 };
  const ui = typist(`<video playsinline src="${url}"></video>`, cues.length, r => clip(r)), v = $("video", ui.s);
  const clip = (rate = 1) => { clearInterval(timer); const c = cues[pos.i]; v.playbackRate = rate; v.currentTime = Math.max(0, c.start - .15); v.play().catch(() => {}); timer = setInterval(() => { if (!alive()) { clearInterval(timer); v.pause(); URL.revokeObjectURL(url); } else if (v.currentTime >= c.end + .15 || v.ended) { clearInterval(timer); v.pause(); } }, 40); };
  v.onerror = () => { if (!alive()) return; clearInterval(timer); ownSetup(); $(".err", room).textContent = "Brauzer bu videoni ocha olmadi. MP4 (H.264) yoki WebM faylni tanlang."; };
  if (!await dictate(ui, cues, pos, clip, alive)) return;
  clearInterval(timer); v.pause(); URL.revokeObjectURL(url); visit++; risky = false;
  const { acc, cpm } = report(ui.stat), xp = Math.min(60, Math.round(ui.stat.chars / 12)); if (xp) earn(xp);
  stage(`<div class="credits"><h2>${ui.stat.chars ? "Yaxshi ish bo'ldi" : "Hali satr yozilmadi"}</h2>${ui.stat.chars ? `<ul class="facts"><li>Aniqlik: ${acc}%</li><li>Tezlik: daqiqasiga ${cpm} belgi</li><li>+${xp} ball</li></ul>` : ""}</div>`);
  const b = dock(`<span></span><button class="btn">Zalga qaytish</button>`); b.onclick = cinemaHall; b.focus({ preventScroll: true });
}
