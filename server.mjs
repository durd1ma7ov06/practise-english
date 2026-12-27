// Saytni kompyuterda ochadi va film videolarini bo'laklab uzatadi
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { exec } from 'node:child_process'; import { createHash } from 'node:crypto';
const root = path.dirname(fileURLToPath(import.meta.url)), port = 4789, url = `http://localhost:${port}/`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };
// Internetdagi serverda (QAVAT_PUBLIC=1) sahnalar o'zi yuklanadi, tugmasi yopiq
const PUBLIC = process.env.QAVAT_PUBLIC === '1';
const open = () => exec(`start "" "${url}"`);
// Faqat reels.js ro'yxatidagi videolar uzatiladi
const reels = new Function(fs.readFileSync(path.join(root, 'reels.js'), 'utf8') + ';return REELS')().map(r => r.src).filter(u => u.startsWith('https://upload.wikimedia.org/'));
const BLOCK = 256 * 1024, AHEAD = 4, KEEP = 200, blocks = new Map(), sizes = new Map();
// Bir marta yuklangan bo'laklar diskda saqlanadi, keyingi safar sahna darhol ochiladi
const cache = path.join(root, 'kesh'), LIMIT = 3e9; fs.mkdirSync(cache, { recursive: true });
{ const F = fs.readdirSync(cache).map(f => { const s = fs.statSync(path.join(cache, f)); return [f, s.size, s.mtimeMs]; }).sort((a, b) => b[2] - a[2]); let sum = 0; for (const [f, n] of F) if ((sum += n) > LIMIT) fs.rmSync(path.join(cache, f), { force: true }); }
const names = reels.map(u => createHash('sha1').update(u).digest('hex').slice(0, 12));
// Internetga bir vaqtda ko'pi bilan 4 ta so'rov. Muhimligi: 0 = tomoshabin kutyapti, 1 = davomi, 2 = oldindan tayyorlash
const jobs = []; let busy = 0;
function turn(job) { return new Promise(ok => { job.go = ok; jobs.push(job); pump(); }); }
function pump() { while (jobs.length) { jobs.sort((a, b) => a.prio - b.prio || a.at - b.at); if (busy >= (jobs[0].prio === 0 ? 6 : jobs[0].prio === 1 ? 4 : 2)) return; busy++; jobs.shift().go(); } }
const release = () => { busy--; pump(); };
async function load(i, n, job) {
  const file = path.join(cache, `${names[i]}-${n}.bin`);
  try { const b = await fs.promises.readFile(file); if (b.length > 8) { sizes.set(i, Number(b.readBigUInt64BE(0))); return b.subarray(8); } } catch { /* hali yuklanmagan */ }
  await turn(job); try {
  // Javob kechiksa, parallel yana so'raydi: birinchi kelgani olinadi
  const range = `bytes=${n * BLOCK}-${(n + 1) * BLOCK - 1}`, stop = new AbortController();
  const ask = async () => {
    const r = await fetch(reels[i], { headers: { range, 'user-agent': 'QavatStudySite/1.0 (personal language study)' }, signal: AbortSignal.any([stop.signal, AbortSignal.timeout(20000)]) });
    if (r.status !== 206) throw new Error('status ' + r.status);
    const size = +r.headers.get('content-range').split('/')[1], b = Buffer.from(await r.arrayBuffer()); if (b.length !== Math.min(BLOCK, size - n * BLOCK)) throw new Error('qisqa'); return [size, b];
  };
  const [size, b] = await new Promise((ok, no) => {
    let left = 4, over = false; const go = () => { if (over) return; ask().then(x => { over = true; ok(x); }, () => { if (--left === 0 && !over) { over = true; no(new Error('yuklanmadi')); } }); };
    go(); [2500, 6000, 11000].forEach(ms => setTimeout(go, ms).unref());
  }); stop.abort(); sizes.set(i, size);
  const head = Buffer.alloc(8); head.writeBigUInt64BE(BigInt(size)); const tmp = file + '.' + process.pid + '.tmp'; await fs.promises.writeFile(tmp, Buffer.concat([head, b])).then(() => fs.promises.rename(tmp, file)).catch(() => {}); return b;
  } finally { release(); }
}
let live = 0;
function block(i, n, prio = 1) {
  const key = i + ':' + n; let e = blocks.get(key);
  if (e) { blocks.delete(key); if (prio < e.job.prio) { e.job.prio = prio; pump(); } } else { const job = { prio, at: performance.now() }; e = { job, p: load(i, n, job) }; e.p.catch(() => blocks.delete(key)); }
  blocks.set(key, e); while (blocks.size > KEEP) blocks.delete(blocks.keys().next().value); return e.p;
}
// Brauzer so'ragan joydan boshlab uzluksiz uzatadi, oldindagi bo'laklarni parallel tayyorlaydi
async function film(req, res, i) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || 'bytes=0-'); if (!reels[i] || !m) { res.writeHead(404).end(); return; }
  let gone = false; live++; res.on('close', () => { gone = true; live--; });
  try {
    const start = +m[1]; let n = Math.floor(start / BLOCK); if (!sizes.has(i)) await block(i, 0, 0); const size = sizes.get(i);
    if (start >= size) { res.writeHead(416, { 'content-range': `bytes */${size}` }).end(); return; }
    const end = Math.min(size - 1, m[2] ? +m[2] : size - 1); let first = await block(i, n, 0); if (gone) return;
    res.writeHead(206, { 'content-type': 'video/webm', 'accept-ranges': 'bytes', 'content-length': end - start + 1, 'content-range': `bytes ${start}-${end}/${size}`, 'cache-control': 'no-store' });
    for (let at = start; at <= end && !gone; n++) {
      for (let a = 1, max = Math.min(AHEAD, 1 + Math.floor((at - start) / BLOCK)); a <= max && (n + a) * BLOCK <= end; a++) block(i, n + a).catch(() => {});
      const b = first || await block(i, n, .5); first = null; if (gone) return; const part = b.subarray(at - n * BLOCK, end + 1 - n * BLOCK); at += part.length;
      if (!res.write(part)) await new Promise(r => { const f = () => { res.off('drain', f); res.off('close', f); r(); }; res.on('drain', f); res.on('close', f); });
    }
    res.end();
  } catch { if (!res.headersSent) { res.writeHead(502); res.end(); } else res.destroy(); }
}
/* Sahnani oldindan tayyorlash: webm ichidagi jadvaldan (Cues) vaqtga mos joy topiladi */
const maps = new Map();
function cueMap(i) {
  if (!maps.has(i)) { const p = readCues(i); p.catch(() => maps.delete(i)); maps.set(i, p); } return maps.get(i);
}
const num = (b, o) => { let l = 1, m = 128; while (l <= 8 && !(b[o] & m)) { l++; m >>= 1; } let v = b[o] & (m - 1); for (let k = 1; k < l; k++) v = v * 256 + b[o + k]; return [v, l]; };
const uint = (b, o, n) => { let v = 0; for (let k = 0; k < n; k++) v = v * 256 + b[o + k]; return v; };
async function readCues(i) {
  const h = await block(i, 0, 2), seg = h.indexOf(Buffer.from([0x18, 0x53, 0x80, 0x67])), base = seg + 4 + num(h, seg + 4)[1], ref = h.indexOf(Buffer.from([0x53, 0xab, 0x84, 0x1c, 0x53, 0xbb, 0x6b])); if (seg < 0 || ref < 0) throw new Error('jadval yo\'q');
  const po = h.indexOf(Buffer.from([0x53, 0xac]), ref), [pn, pl] = num(h, po + 2), at = base + uint(h, po + 2 + pl, pn), n = Math.floor(at / BLOCK); let b = await block(i, n), o = at - n * BLOCK; if (o + 12 > b.length) { b = Buffer.concat([b, await block(i, n + 1)]); }
  const [len, ll] = num(b, o + 4), need = o + 4 + ll + len; for (let k = 1; b.length < need && (n + k) * BLOCK < sizes.get(i); k++) b = Buffer.concat([b, await block(i, n + k)]);
  const out = []; let q = o + 4 + ll; while (q < need && q < b.length) { const id = b[q], [sz, sl] = num(b, q + 1), body = q + 1 + sl; if (id === 0xbb) { let t = 0, pos = 0, z = body; while (z < body + sz) { const d = b[z], [s2, l2] = num(b, z + 1), c = z + 1 + l2; if (d === 0xb3) t = uint(b, c, s2); if (d === 0xb7) { let y = c; while (y < c + s2) { const [s3, l3] = num(b, y + 1); if (b[y] === 0xf1) pos = uint(b, y + 1 + l3, s3); y += 1 + l3 + s3; } } z = c + s2; } out.push([t / 1000, base + pos]); } q = body + sz; }
  if (!out.length) throw new Error('jadval bo\'sh'); return out;
}
// Hamma sahnalarni bir yo'la yuklab qo'yish (foydalanuvchi bosganda)
const all = { on: false, done: 0, total: 0, failed: 0 };
async function saveAll() {
  if (all.on) return; const R = new Function(fs.readFileSync(path.join(root, 'reels.js'), 'utf8') + ';return [REELS, segsOf]')(), jobs = R[0].flatMap((r, i) => r.full.flatMap(x => R[1](x.lines).map(g => [i, g[0] - 1, g[1] + 1]))); Object.assign(all, { on: true, done: 0, total: jobs.length, failed: 0 });
  await Promise.all([0, 1, 2].map(async () => { for (let j; j = jobs.shift();) { try { const [a, b] = await spanOf(...j); for (let n = a; n <= b; n++) { for (let k = 0; live > 0 && k < 40; k++) await new Promise(z => setTimeout(z, 150)); await load(j[0], n, { prio: 2, at: performance.now() }); } } catch { all.failed++; } all.done++; } })); all.on = false;
}
async function spanOf(i, a, b) { const C = await cueMap(i), from = (C.findLast(c => c[0] <= a) || C[0])[1], to = (C.find(c => c[0] >= b) || [0, sizes.get(i) - 1])[1]; return [Math.floor(from / BLOCK), Math.floor(to / BLOCK)]; }
let queue = Promise.resolve(), waiting = 0;
function warm(i, a, b) {
  if (!reels[i] || waiting > 40) return; waiting++;
  queue = queue.then(async () => {
    const C = await cueMap(i), from = (C.findLast(c => c[0] <= a) || C[0])[1], to = (C.find(c => c[0] >= b) || [0, sizes.get(i) - 1])[1];
    for (let n = Math.floor(from / BLOCK); n <= Math.floor(to / BLOCK); n += 2) { for (let k = 0; live > 0 && k < 40; k++) await new Promise(z => setTimeout(z, 150)); await Promise.all([block(i, n, 2), (n + 1) * BLOCK <= to ? block(i, n + 1, 2) : 0]); }
  }).catch(() => {}).finally(() => { waiting--; });
}
http.createServer((req, res) => {
  let p; try { p = decodeURIComponent(new URL(req.url, url).pathname); } catch { res.writeHead(400).end(); return; }
  const k = /^\/kino\/(\d+)$/.exec(p); if (k) return film(req, res, +k[1]);
  if (p === '/hammasi' && PUBLIC) { res.writeHead(404).end(); return; }
  if (p === '/hammasi' && req.method === 'POST' && (!req.headers.origin || req.headers.origin.replace(/^https?:\/\//, '') === req.headers.host)) { saveAll(); }
  if (p === '/hammasi') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(all)); return; }
  const w = /^\/tayyor\/(\d+)\/(\d+)\/(\d+)$/.exec(p); if (w) { if (+w[3] - +w[2] < 400) warm(+w[1], +w[2], +w[3]); res.writeHead(204).end(); return; }
  p = path.join(root, p); if (p.endsWith(path.sep)) p += 'index.html';
  if (!p.startsWith(root + path.sep) || !types[path.extname(p)] || !fs.existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(p)], 'cache-control': 'no-cache' }); fs.createReadStream(p).pipe(res);
}).on('error', e => { if (e.code === 'EADDRINUSE') { console.log('Sayt allaqachon ishlab turibdi.'); open(); } else throw e; })
  .listen(port, '127.0.0.1', () => { console.log(`Sayt ochildi: ${url}\nBu oynani yopsangiz, sayt to'xtaydi.`); if (PUBLIC) setTimeout(saveAll, 3000); else if (!process.argv.includes('--no-open')) open(); reels.forEach((_, i) => { queue = queue.then(() => cueMap(i)).catch(() => {}); }); });
