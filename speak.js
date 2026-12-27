"use strict";
/* Speaking: takrorlash, rol o'ynash, erkin gapirish */
S.talk = Object.assign({ shadow: {}, role: {}, free: {}, sec: 0 }, S.talk);
const NUMS = { "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "12": "twelve", "40": "forty", "32": "thirty two" };
const spoken = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\b(i)'m\b/g, "i am").replace(/\b(\w+)'re\b/g, "$1 are").replace(/\b(\w+)'ll\b/g, "$1 will").replace(/\b(\w+)'ve\b/g, "$1 have").replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/\b(it|that|there|what|he|she|where|who)'s\b/g, "$1 is").replace(/\b(\w+)'d\b/g, "$1 would").replace(/\d+/g, n => NUMS[n] || n).replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
// Eng uzun umumiy ketma-ketlik: qaysi so'zlar eshitilgani
function heardWords(want, got) {
  const n = want.length, m = got.length, d = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = want[i] === got[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const hit = Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (want[i] === got[j]) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return hit;
}
function markSaid(text, said) {
  const best = said.map(s => ({ s, hit: heardWords(spoken(text), spoken(s)) })).sort((a, b) => b.hit.filter(Boolean).length - a.hit.filter(Boolean).length)[0] || { s: "", hit: [] }; let k = 0;
  const html = text.split(" ").map(w => { const n = spoken(w).length, ok = n === 0 || best.hit.slice(k, k + n).filter(Boolean).length >= n / 2; k += n; return `<span class="${ok ? "hit" : "missed"}">${esc(w)}</span>`; }).join(" ");
  return { html, score: Math.round(100 * best.hit.filter(Boolean).length / Math.max(1, best.hit.length)), said: best.s };
}
const MIC = { "not-allowed": "Mikrofonga ruxsat berilmagan. Manzil satri yonidagi belgidan ruxsat bering.", "service-not-allowed": "Bu brauzer nutqni tanimaydi. Chrome yoki Edge'da oching.", "network": "Nutqni tanish uchun internet kerak.", "no-speech": "Ovoz eshitilmadi. Mikrofonga yaqinroq gapiring.", "audio-capture": "Mikrofon topilmadi." };
function hearOnce(onText) {
  return new Promise(done => {
    const r = new (window.SpeechRecognition || window.webkitSpeechRecognition)(); r.lang = "en-US"; r.maxAlternatives = 4; r.interimResults = true; let res = null, err = "no-speech";
    r.onresult = e => { const x = e.results[e.results.length - 1]; onText?.(x[0].transcript); if (x.isFinal) res = [...x].map(a => a.transcript); };
    r.onerror = e => { err = e.error; }; r.onend = () => done(res ? { said: res } : { err }); try { r.start(); } catch { done({ err: "audio-capture" }); }
    hearOnce.stop = () => { try { r.stop(); } catch { /* */ } };
  });
}
const hasRec = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
let talkTab = "shadow", talkLevel = "";
function speakHub() {
  visit++; risky = false; keys = null; if (synth) synth.cancel(); room.className = "study"; progress(0); hub = speakHub; markNav("speaking"); const T = S.talk;
  const s = stage(`<h2>Speaking</h2><p>Uch qadam: aktyor ortidan takrorlaysiz, dialogda rol o'ynaysiz, keyin o'zingiz erkin gapirasiz.</p>${hasRec() ? "" : '<p class="note">Bu brauzer nutqni tanimaydi, shuning uchun baho chiqmaydi. Chrome yoki Edge\'da ochsangiz, sayt aytganingizni tekshiradi.</p>'}
    <div class="tabs" role="group" aria-label="Mashq turi">${[["shadow", "Aktyor ortidan"], ["role", "Rol o'ynash"], ["free", "Erkin gapirish"]].map(([k, n]) => `<button data-k="${k}" aria-selected="${k === talkTab}">${n}</button>`).join("")}</div>
    <div class="tabs" role="group" aria-label="Daraja">${["", "A1", "A2", "B1", "B2"].map(l => `<button data-l="${l}" aria-selected="${l === talkLevel}">${l || "Barchasi"}</button>`).join("")}</div><ul class="tests"></ul><p class="note">Ovozingiz saytda saqlanmaydi. Nutqni tanish brauzerning o'z xizmati orqali ishlaydi, Chrome uni Google serveriga yuboradi.</p>`); s.className = "stage list"; dock("");
  $$("[data-k]", s).forEach(b => b.onclick = () => { talkTab = b.dataset.k; speakHub(); }); $$("[data-l]", s).forEach(b => b.onclick = () => { talkLevel = b.dataset.l; speakHub(); });
  const row = (id, lv, t, u, sc) => `<li><button data-id="${esc(id)}"><span class="lv">${lv}</span><span class="nm"><b>${esc(t)}</b><span>${esc(u)}</span></span><span class="sc">${sc === undefined ? "" : sc}</span></button></li>`, ok = l => !talkLevel || l === talkLevel, ul = $(".tests", s); let html = "";
  if (talkTab === "shadow") html = REELS.flatMap((r, i) => r.scenes.map((x, j) => ({ r, i, j, x, n: shadowLines(x).length }))).filter(z => z.n > 3 && ok(z.x.level)).sort((a, b) => a.x.level < b.x.level ? -1 : a.x.level > b.x.level ? 1 : 0).map(z => { const v = T.shadow[reelKey(z.i, z.j)]; return row(`${z.i},${z.j}`, z.x.level, z.r.title, `${z.j + 1}-sahna, ${z.n} ta gap. ${z.r.uz}`, v === undefined ? undefined : v + "%"); }).join("");
  if (talkTab === "role") html = ROLES.map((r, i) => ok(r.level) ? row(i, r.level, r.t, r.uz, T.role[r.t] === undefined ? undefined : T.role[r.t] + "%") : "").join("");
  if (talkTab === "free") html = TALKS.map((t, i) => ok(t.level) ? row(i, t.level, t.q, "1 daqiqa gapiring", T.free[t.q] === undefined ? undefined : T.free[t.q] + " so'z") : "").join("");
  ul.innerHTML = html || "<li><p class=\"empty\">Bu darajada mashq yo'q. Boshqa darajani tanlang.</p></li>";
  ul.onclick = e => { const b = e.target.closest("[data-id]"); if (!b) return; if (talkTab === "shadow") startShadow(...b.dataset.id.split(",").map(Number)); else if (talkTab === "role") startRole(ROLES[b.dataset.id]); else startTalk(TALKS[b.dataset.id]); };
}
const shadowLines = x => x.lines.filter(l => { const n = (l[2].match(/[A-Za-z']+/g) || []).length; return n >= 2 && n <= 12; });
/* Bitta gapni aytish: mikrofon, belgilash, qayta urinish */
function sayPanel(s, line, { model, need = 70, onDone }) {
  const p = $(".saybox", s), my = visit; let tries = 0, best = 0;
  p.innerHTML = `<p class="target">${esc(line.en)}</p><p class="trs">${esc(line.uz || "")}</p><p class="got" role="status"></p>`; const got = $(".got", p), tgt = $(".target", p);
  const d = dock(`<button class="btn plain" data-model>Eshitish</button><button class="mic" data-mic aria-label="${hasRec() ? "Gapirish" : "Aytdim"}">${I.mic}</button><button class="btn plain" data-skip>O'tkazish</button>`); d.blur();
  const mic = $("[data-mic]", room); $("[data-model]", room).onclick = () => model(); $("[data-skip]", room).onclick = () => onDone(best || null);
  mic.onclick = async () => {
    if (mic.classList.contains("on")) return hearOnce.stop?.(); if (synth) synth.cancel(); $$("video", s).forEach(v => v.pause());
    if (!hasRec()) return onDone(100); mic.classList.add("on"); got.textContent = "Eshityapman, gapiring...";
    const r = await hearOnce(t => { if (my === visit) got.textContent = t; }); if (my !== visit) return; mic.classList.remove("on");
    if (r.err) { got.textContent = MIC[r.err] || "Eshitilmadi. Mikrofonni bosib, qayta ayting."; return; }
    const m = markSaid(line.en, r.said); tries++; best = Math.max(best, m.score); tgt.innerHTML = m.html;
    got.textContent = m.score >= need ? `${m.score}%. Aniq aytdingiz.` : `${m.score}%. Eshitildi: "${m.said}". Qizil so'zlarni diqqat bilan qayta ayting.`; m.score >= need ? sfx.yes() : sfx.no();
    if (m.score >= need) { await wait(1300); if (my === visit) onDone(best); } else if (tries >= 3) $("[data-skip]", room).textContent = "Keyingisiga o'tish";
  };
}
function sayResult(title, list, key, store, again, type) {
  const done = list.filter(x => x !== null), avg = done.length ? Math.round(done.reduce((a, b) => a + b, 0) / list.length) : 0, xp = done.length * 3; risky = false; progress(1); visit++;
  if (done.length) { S.talk[store][key] = Math.max(S.talk[store][key] || 0, avg); earn(xp); planReport(type, key, avg); }
  stage(`<div class="done"><div class="bigpane">${cat()}</div><div><h2>${esc(title)}</h2><ul class="facts"><li>${done.length} / ${list.length} ta gap aytildi</li>${done.length && hasRec() ? `<li>O'rtacha aniqlik ${avg}%</li>` : ""}<li>+${xp} ball</li></ul></div></div>`); if (done.length) { sfx.win(); if (avg >= 70) sparks($(".bigpane", room)); }
  dock(`<button class="btn plain" data-a>Qayta</button><button class="btn" data-b>Speaking'ga qaytish</button>`); $("[data-a]", room).onclick = again; $("[data-b]", room).onclick = speakHub;
}
function startShadow(i, j) {
  visit++; const my = visit, r = REELS[i], L = shadowLines(r.scenes[j]); risky = true; room.className = "cinema talkroom"; let k = 0, timer = 0; const out = [];
  const s = stage(`<div class="screen"><video playsinline preload="auto" src="${location.protocol === "file:" ? r.src : "/kino/" + i}"></video><div class="wait">Video yuklanmoqda...</div></div><div class="saybox"></div>`); s.classList.add("tube"); const v = $("video", s), note = $(".wait", s); v.onplaying = v.oncanplay = () => { note.hidden = true; }; v.onwaiting = () => { note.hidden = false; };
  const play1 = () => { hearOnce.stop?.(); const [a, b] = L[k]; clearInterval(timer); v.currentTime = Math.max(0, a - .1); v.play().catch(() => {}); timer = setInterval(() => { if (my !== visit) { clearInterval(timer); v.pause(); } else if (!v.seeking && v.currentTime >= b + .15) { clearInterval(timer); v.pause(); } }, 40); };
  const next = () => { if (k === L.length) { v.pause(); return sayResult(r.title, out, reelKey(i, j), "shadow", () => startShadow(i, j), "shadow"); } progress(k / L.length); play1(); sayPanel(s, { en: L[k][2], uz: L[k][3] }, { model: play1, onDone: x => { out.push(x); k++; next(); } }); };
  next();
}
function startRole(r) {
  visit++; const my = visit; risky = true; room.className = "cinema talkroom"; let k = 0; const out = [], total = r.l.filter(x => x.me).length;
  const s = stage(`<div class="screen flat"><svg class="film" viewBox="0 0 300 150" aria-hidden="true"><rect width="300" height="150" fill="#173A6E"/><rect x="24" y="18" width="62" height="50" fill="#2B5A9B"/><rect x="214" y="18" width="62" height="50" fill="#2B5A9B"/>${actor("0", 105, 152, LOOK.f[0])}${actor("1", 195, 152, LOOK.m[1])}</svg></div><div class="chat" aria-live="polite"></div><div class="saybox"></div>`); s.classList.add("tube");
  const talk = on => $$(".actor", s).forEach(a => a.classList.toggle("talk", a.dataset.a === on)), chat = $(".chat", s);
  const next = async () => {
    if (my !== visit) return; const l = r.l[k]; if (!l) return sayResult(r.t, out, r.t, "role", () => startRole(r), "role"); progress(out.length / total);
    if (!l.me) { $(".saybox", s).innerHTML = ""; dock(""); chat.innerHTML = `<p><b>${esc(l.en)}</b><span>${esc(l.uz)}</span></p>`; talk("0"); await voiceAs(l.en, { v: 0 }, .9); talk(); if (my !== visit) return; k++; return next(); }
    sayPanel(s, l, { model: () => voiceAs(l.en, { v: 1 }, .85), onDone: x => { out.push(x); k++; next(); } });
  }; next();
}
/* Erkin gapirish: yozib oladi, matnga aylantiradi, tahlil qiladi */
const FILL = /\b(um+|uh+|er+|hmm+|you know|i mean|like like)\b/gi;
function startTalk(t) {
  visit++; const my = visit; risky = false; room.className = "study"; let on = false, rec = null, media = null, chunks = [], text = "", part = "", t0 = 0, tick = 0, url = "", err = "", stream = null; const goal = t.day ? 40 : { A2: 40, B1: 60, B2: 80 }[t.level] || 40;
  const s = stage(`<h2>${esc(t.q)}</h2><p>O'ylab oling, keyin mikrofonni bosib, taxminan 1 daqiqa gapiring. Maqsad: kamida ${goal} so'z.</p><div class="phr">${t.starters.map(x => `<span>${esc(x)}</span>`).join("")}</div><div class="talkbox"><p class="live" aria-live="polite">Aytganlaringiz shu yerda yoziladi.</p></div><div class="review"></div>`); s.className = "stage list talk"; hub = t.day ? () => planScreen() : speakHub;
  const live = $(".live", s), bar = () => { dock(`<p><span data-t>${mmss(0)}</span><span data-err></span></p><button class="mic" data-mic aria-label="Gapirishni boshlash">${I.mic}</button>`); $("[data-mic]", room).onclick = () => on ? stop() : start(); };
  const show = () => { live.textContent = (text + " " + part).trim() || "Eshityapman..."; };
  const start = async () => {
    text = part = err = ""; chunks = []; $(".review", s).innerHTML = ""; if (url) URL.revokeObjectURL(url); url = "";
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { $("[data-err]", room).textContent = MIC["not-allowed"]; return; }
    if (my !== visit) { stream.getTracks().forEach(x => x.stop()); return; } on = true; risky = true; const mic = $("[data-mic]", room); mic.classList.add("on"); mic.setAttribute("aria-label", "To'xtatish"); show(); t0 = Date.now();
    try { media = new MediaRecorder(stream); media.ondataavailable = e => chunks.push(e.data); media.start(); } catch { media = null; }
    if (hasRec()) { const go = () => { rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = true; rec.onresult = e => { part = ""; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) text += " " + e.results[i][0].transcript.trim(); else part += e.results[i][0].transcript; } show(); }; rec.onerror = e => { if (e.error !== "no-speech" && e.error !== "aborted") err = e.error; }; rec.onend = () => { if (on && !err && my === visit) try { go(); } catch { /* */ } }; rec.start(); }; try { go(); } catch { err = "service-not-allowed"; } }
    tick = setInterval(() => { if (my !== visit) return halt(); const x = (Date.now() - t0) / 1000 | 0; const e = $("[data-t]", room); if (e) e.textContent = mmss(x); if (err) $("[data-err]", room).textContent = MIC[err] || ""; if (x >= 180) stop(); }, 300);
  };
  const halt = () => { on = false; clearInterval(tick); try { rec?.stop(); } catch { /* */ } try { if (media?.state === "recording") media.stop(); } catch { /* */ } stream?.getTracks().forEach(x => x.stop()); };
  const stop = async () => { const sec = Math.max(1, (Date.now() - t0) / 1000); const saved = media ? new Promise(r => { media.onstop = r; setTimeout(r, 1500); }) : 0; halt(); await saved; await wait(500); if (my !== visit) return; risky = false; if (chunks.length) url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type })); text = (text + " " + part).trim(); part = ""; live.textContent = text || "Matn olinmadi."; result(sec); };
  const result = sec => {
    const n = words(text).length, wpm = Math.round(n / sec * 60), fill = (text.match(FILL) || []).length, links = LINKS.filter(x => new RegExp("\\b" + x + "\\b", "i").test(text)), uniq = new Set(words(text.toLowerCase())).size, slips = findSlips(text, false).filter(h => !/katta harf|oldin bo'sh joy/.test(h.why)), used = (t.vocab || []).filter(v => vocabHit(text, v)), noText = !hasRec() || !!err && !n, pass = noText ? sec >= 40 : n >= goal;
    const L = noText ? [[pass, `Davomiyligi: ${mmss(sec | 0)}`, pass ? "Yaxshi, 40 soniyadan ko'p gapirdingiz. Yozuvni tinglab, o'zingizni baholang." : "Kamida 40 soniya gapiring."]] : [
      [n >= goal, `Hajm: ${n} so'z`, n >= goal ? "Fikr yetarlicha ochilgan." : `Yana ${goal - n} ta so'z. Sabab va misol qo'shing: because..., for example...`],
      [wpm >= 70 && wpm <= 170, `Tezlik: daqiqasiga ${wpm} so'z`, wpm < 70 ? "Pauzalar uzun. Tayyor iboralardan foydalaning." : wpm > 170 ? "Biroz sekinroq gapiring." : "Tinglash uchun qulay tezlik."],
      [links.length >= 2, `Bog'lovchilar: ${links.length} xil`, links.length ? links.join(", ") : "because, however, for example so'zlarini qo'shing."],
      [n < 20 || uniq / n > .5, `Xilma-xillik: ${uniq} xil so'z`, uniq / Math.max(1, n) > .5 ? "So'zlaringiz xilma-xil." : "Bir xil so'zlar ko'p takrorlandi."],
      [fill <= 3, `Ortiqcha tovushlar: ${fill}`, fill <= 3 ? "um, uh deyarli yo'q." : "O'ylayotganda jim turing yoki \"Let me think\" deng."],
      ...(t.vocab ? [[used.length >= 2, `Bugungi so'zlar: ${used.length}`, used.length ? used.join(", ") : "Kun so'zlaridan kamida ikkitasini ishlating."]] : [])];
    if (n || pass) { const old = S.talk.free[t.q]; S.talk.free[t.q] = Math.max(old || 0, n); S.talk.sec += sec | 0; if (pass) { earn(old >= goal ? 5 : 15); planReport("talk", t.day || null, 100); } else save(); }
    const r = $(".review", s); r.innerHTML = `<h3>${pass ? "Topshiriq bajarildi" : "Yana bir marta urinib ko'ring"}</h3>${url ? `<audio controls src="${url}" aria-label="Yozuvingiz"></audio>` : ""}<ul class="checks">${L.map(([ok, a, b]) => `<li class="${ok ? "ok" : "todo"}"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>${slips.length ? `<h3>Grammatika</h3><ul class="slips">${slips.map(h => `<li><mark>${esc(text.slice(h.a, h.b))}</mark> ${esc(h.why)}</li>`).join("")}</ul>` : ""}<p class="note">Tahlil avtomatik: hajm, tezlik va keng tarqalgan xatolarni ko'radi. Talaffuz va mazmunga baho bermaydi.</p>`;
    pass ? sfx.win() : sfx.tap(); if (pass) sparks($("h3", r)); bar(); planButton(); r.scrollIntoView({ block: "nearest", behavior: RM.matches ? "auto" : "smooth" });
  };
  bar();
}
