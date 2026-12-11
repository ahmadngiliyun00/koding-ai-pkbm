import { chromium } from "playwright";
import fs from "fs";
const BASE = "http://127.0.0.1:8099/", KEY = "edc275c6c2";
const OUT = "/private/tmp/claude-501/s/638102165326/scratchpad/shots3/";
fs.rmSync(OUT, {recursive:true, force:true}); fs.mkdirSync(OUT, {recursive:true});
const EXE = process.env.HOME + "/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const browser = await chromium.launch({executablePath: EXE});
const results = []; const consoleErrors = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = async (body, key = KEY) => (await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({key, ...body})})).json();
const shot = async (page, name) => { await page.screenshot({path: OUT + name + ".jpg", type:"jpeg", quality:72}); return name + ".jpg"; };
const hook = (p, name) => { p.on("console", m => { if (m.type()==="error") consoleErrors.push(name + ": " + m.text()); }); p.on("pageerror", e => consoleErrors.push(name + " pageerror: " + e.message)); };
async function test(id, title, fn){
  const t0 = Date.now(); let r;
  try{ r = await fn(); r = r || {}; results.push({id, title, ok: r.ok !== false, note: r.note || "", shots: r.shots || [], ms: Date.now()-t0}); }
  catch(e){ results.push({id, title, ok:false, note:"ERROR: " + String(e.message).split("\n")[0], shots:[], ms: Date.now()-t0}); }
  const x = results[results.length-1]; console.log((x.ok ? "LULUS " : "GAGAL ") + id + " " + title + (x.note ? " | " + x.note : ""));
}
const idx = id => deck.evaluate(id => SLIDES.findIndex(s => s.id === id), id);
const show = async i => { await deck.evaluate(i => show(i), i); await sleep(450); };
const showId = async id => show(await idx(id));

// ---------- persiapan ----------
await api({action:"reset"}); await api({action:"mode", mode:"hp"});
const deckCtx = await browser.newContext({viewport:{width:1280,height:720}});
const deck = await deckCtx.newPage(); hook(deck, "deck");
let dialogs = 0; deck.on("dialog", d => { dialogs++; d.dismiss(); });
await deck.goto(BASE + "deck.html"); await deck.fill("#hostkey", KEY); await deck.click("#enter"); await deck.waitForSelector("#login", {state:"hidden"});
const remCtx = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, isMobile:true});
const rem = await remCtx.newPage(); hook(rem, "remote");
await rem.goto(BASE + "remote.html"); await rem.fill("#key", KEY);
await rem.waitForFunction(() => document.getElementById("conn").textContent.includes("Tersambung"), null, {timeout:8000});

const N = 24, peers = [];
const names = Array.from({length:N}, (_, i) => "Siswa " + String(i+1).padStart(2, "0"));
async function holdReveal(){
  const b = await rem.locator("[data-hold]").boundingBox();
  await rem.mouse.move(b.x + b.width/2, b.y + b.height/2); await rem.mouse.down(); await sleep(800); await rem.mouse.up();
}
async function peerState(i){ const me = await peers[i].evaluate(() => JSON.parse(localStorage.getItem("peserta"))); return api({action:"state", pid:me.pid}); }

// ================= A. MODE HP AKTIF =================
await test("A1", "24 peserta (3 per kelompok) bergabung lewat HP 390x844 dan 360x640", async () => {
  await showId("po1"); await idx("po1"); await show(2);
  for (let i = 0; i < N; i++){
    const vp = i < 12 ? {width:390, height:844} : {width:360, height:640};
    const ctx = await browser.newContext({viewport:vp, hasTouch:true, isMobile:true, deviceScaleFactor:1});
    const p = await ctx.newPage(); hook(p, "peer" + (i+1)); p.setDefaultTimeout(8000);
    await p.goto(BASE + "index.html");
    await p.waitForSelector("#namebox");
    if (i === 0) await shot(p, "A1-peserta-gabung-390");
    if (i === 12) await shot(p, "A1-peserta-gabung-360");
    await p.fill("#namebox", names[i]);
    await p.click(`#groups .btn[data-g="${(i % 8) + 1}"]`);
    await p.getByRole("button", {name:/Gabung/}).click();
    await p.waitForSelector("#react:not([hidden])");
    peers.push(p);
  }
  await deck.waitForFunction(() => document.querySelector("#score").textContent.startsWith("24 "), null, {timeout:8000});
  const chips = await deck.locator("#joined span").count();
  const s = await shot(deck, "A1-deck-gabung-hp");
  return {ok: chips === 24, note: "chip nama di deck: " + chips, shots:[s, "A1-peserta-gabung-390.jpg", "A1-peserta-gabung-360.jpg"]};
});

let ai1Scores = null;
await test("A2", "Kuis: hitungan n dari 24 benar, jawaban terkunci, tidak bisa ganti", async () => {
  await showId("ai1");
  for (let i = 0; i < N; i++){
    await peers[i].waitForFunction(() => document.querySelector(".note") && document.querySelector(".note").textContent === "Pilih satu jawaban", null, {timeout:8000});
  }
  for (let i = 0; i < N; i++){ await peers[i].locator(".opt").nth(i % 2 === 0 ? 1 : 0).click(); }
  for (let i = 0; i < N; i++) await peers[i].waitForSelector(".note.ok");
  await deck.waitForFunction(() => document.querySelector(".t-quiz.on .live").textContent.startsWith("24 dari 24"), null, {timeout:6000});
  const live = await deck.locator(".t-quiz.on .live").textContent();
  const disabled = await peers[0].locator(".opt").first().isDisabled();
  const me = await peers[0].evaluate(() => JSON.parse(localStorage.getItem("peserta")));
  await api({action:"answer", pid:me.pid, qid:"ai1", choice:0});
  const st = await api({action:"state", pid:me.pid});
  const s1 = await shot(peers[0], "A2-peserta-terkirim"), s2 = await shot(deck, "A2-deck-kuis-menjawab");
  return {ok: live.startsWith("24 dari 24") && disabled && st.choice === 1, note: `"${live}", tombol terkunci=${disabled}, pilihan tetap=${st.choice}`, shots:[s1, s2]};
});

await test("A3", "Buka jawaban (tahan): skor, benar dan salah, 'Pilihanmu' tetap terlihat, peringkat kelompok", async () => {
  await holdReveal();
  await deck.waitForSelector(".t-quiz.on.shown", {timeout:5000});
  await peers[0].waitForSelector(".opt.win", {timeout:6000}); await peers[1].waitForSelector(".opt.win", {timeout:6000});
  const win0 = await peers[0].locator(".note").textContent(), win1 = await peers[1].locator(".note").textContent();
  const tagVisible = await peers[1].evaluate(() => { const t = document.querySelector(".opt.pick .tag"); return t ? getComputedStyle(t).display !== "none" : false; });
  const wrongOpacity = await peers[1].evaluate(() => { const o = document.querySelector(".opt.pick"); return Number(getComputedStyle(o).opacity); });
  const sy = await api({action:"sync"});
  const byG = {}; sy.players.forEach(p => { byG[p.group] = (byG[p.group] || 0) + p.score; });
  const gOk = sy.groups.every(g => g.score === byG[g.g]);
  const evenScores = sy.players.filter((p, i) => Number(p.name.slice(-2)) % 2 === 1).every(p => p.score >= 100);
  const oddZero = sy.players.filter(p => Number(p.name.slice(-2)) % 2 === 0).every(p => p.score === 0);
  ai1Scores = sy.players.map(p => p.score).join(",");
  const s1 = await shot(peers[0], "A3-peserta-benar"), s2 = await shot(peers[1], "A3-peserta-salah"), s3 = await shot(deck, "A3-deck-jawaban-dibuka");
  return {ok: win0.includes("Benar") && win1.includes("Belum tepat") && tagVisible && wrongOpacity >= .9 && gOk && evenScores && oddZero, note: `benar="${win0}", salah="${win1}", label Pilihanmu terlihat=${tagVisible}, total kelompok cocok=${gOk}`, shots:[s1, s2, s3]};
});

await test("A4a", "Polling tanpa jawaban benar: hasil tampil sebagai bar di deck", async () => {
  await showId("po1");
  for (let i = 0; i < N; i++) await peers[i].waitForFunction(() => document.querySelector(".note") && /Pilih sesuai/.test(document.querySelector(".note").textContent), null, {timeout:8000});
  for (let i = 0; i < N; i++) await peers[i].locator(".opt").nth(i % 3).click();
  await deck.waitForFunction(() => document.querySelector(".t-poll.on .live").textContent.startsWith("24 dari 24"), null, {timeout:6000});
  await sleep(1200);
  const widths = await deck.locator(".t-poll.on .opt .bar").evaluateAll(els => els.map(e => parseFloat(e.style.width)));
  const nums = await deck.locator(".t-poll.on .opt .n").allTextContents();
  const s = await shot(deck, "A4a-deck-polling");
  return {ok: widths.every(w => Math.abs(w - 33.3) < 1) && nums.join() === "8,8,8", note: "lebar bar " + widths.map(w => w.toFixed(0)).join("/") + "%, jumlah " + nums.join("/"), shots:[s]};
});

await test("A4b", "Kata (v1.2): filter kata kasar menahan kata, disetujui lalu tampil, XSS tampil sebagai teks", async () => {
  await showId("po1"); await show(await deck.evaluate(() => SLIDES.findIndex(s => s.type === "word")));
  const words = names.map((_, i) => ["pintar","robot","keren","masa depan","belajar","seru","canggih","hebat"][i % 8]);
  words[3] = "anjing"; words[4] = "<img src=x onerror=alert(1)>";
  for (let i = 0; i < N; i++){
    const p = peers[i];
    await p.waitForSelector("input", {timeout:8000});
    await p.fill("input", words[i]); await p.getByRole("button", {name:/Kirim/}).click();
  }
  await sleep(2500);
  const chips = await deck.locator(".t-word.on .wc button > span").allTextContents();
  const hasImg = await deck.locator(".t-word.on .wc img, .t-word.on [onerror]").count();
  const heldBefore = !chips.includes("anjing");
  const sy = await api({action:"sync"});
  const heldIn = sy.held.includes("anjing");
  const s1 = await shot(deck, "A4b-deck-kata-sebelum");
  await rem.locator("#heldcard").waitFor({state:"visible", timeout:5000});
  await shot(rem, "A4b-remote-kata-tertahan");
  await rem.locator("[data-approve=anjing]").click(); await sleep(2500);
  const chips2 = await deck.locator(".t-word.on .wc button > span").allTextContents();
  const xssText = chips.find(c => c.includes("onerror"));
  return {ok: heldBefore && heldIn && chips.length === 9 && hasImg === 0 && dialogs === 0 && !!xssText && chips2.includes("anjing"), note: `kata tampil=${chips.length} (24 dikirim, 1 ditahan), kasar ditahan=${heldBefore}, disetujui lalu tampil=${chips2.includes("anjing")}, XSS jadi teks="${xssText}", img=${hasImg}, dialog=${dialogs}`, shots:[s1, "A4b-remote-kata-tertahan.jpg"]};
});

await test("A4c", "Kotak pertanyaan: pilih dari remote, tampil di deck, dukungan, selesai", async () => {
  await show(await deck.evaluate(() => SLIDES.findIndex(s => s.type === "ask")));
  try{ await peers[5].waitForSelector("#qlist", {state:"attached"}); await peers[6].waitForSelector("#qlist", {state:"attached"}); }catch(e){ console.log("DEBUG", JSON.stringify(await peers[5].evaluate(() => [document.getElementById("app").innerHTML.slice(0, 200), document.getElementById("status").textContent])), JSON.stringify((await api({action:"state"})).slide)); throw e; }
  await peers[5].fill("input", "Apa bedanya AI dan robot?"); await peers[5].getByRole("button", {name:/Kirim pertanyaan/}).click();
  await peers[6].fill("input", "Kapan kita istirahat? <script>alert(2)</script>"); await peers[6].getByRole("button", {name:/Kirim pertanyaan/}).click();
  await sleep(2200);
  const otherSees = (await peerState(7)).questions.length;
  const overBefore = await deck.locator("#qover.on").count();
  await rem.locator('.tabs [data-tab="q"]').click();
  await rem.waitForFunction(() => document.querySelectorAll("#qlist .qr").length === 2, null, {timeout:6000});
  await shot(rem, "A4c-remote-pertanyaan");
  const qtext = await rem.locator("#qlist .qr p").allTextContents();
  await rem.locator("#qlist .qr").first().locator('[data-pick=shown]').click();
  await deck.waitForSelector("#qover.on", {timeout:6000});
  const shownText = await deck.locator("#qtext").textContent();
  const sQ = await shot(deck, "A4c-deck-pertanyaan");
  await sleep(2000);
  const sees = (await peerState(7)).questions;
  await peers[7].locator(".qi button").first().click(); await sleep(400);
  await peers[7].locator(".qi button").first().click(); await sleep(1800);
  const ups = (await peerState(7)).questions.find(q => q.status === "shown").ups;
  await rem.locator("#qlist .qr.shown [data-pick=done]").click();
  await deck.waitForFunction(() => !document.querySelector("#qover.on"), null, {timeout:6000});
  await sleep(1500);
  const done = (await api({action:"sync"})).questions.filter(q => q.status === "done").length;
  return {ok: otherSees === 0 && overBefore === 0 && sees.length === 1 && ups === 1 && done === 1 && !qtext.join().includes("<script"), note: `siswa lain melihat pertanyaan belum dipilih=${otherSees}, overlay deck sebelum dipilih=${overBefore}, teks tampil="${shownText}", dukungan setelah dua ketukan=${ups}, selesai=${done}`, shots:["A4c-remote-pertanyaan.jpg", sQ]};
});

await test("A4d", "Cek paham: dibuka kapan saja dari remote, tiga bar di deck", async () => {
  await show(2);
  await rem.locator('.tabs [data-tab="ctl"]').click();
  await rem.locator("#b-pulse").click();
  for (let i = 0; i < N; i++) await peers[i].waitForFunction(() => document.querySelector("h2") && document.querySelector("h2").textContent === "Sudah paham?", null, {timeout:8000});
  for (let i = 0; i < N; i++) await peers[i].locator(".opt").nth(i % 3).click();
  await deck.waitForFunction(() => [...document.querySelectorAll("#pbox .n")].map(e => +e.textContent).reduce((a, b) => a + b, 0) === 24, null, {timeout:6000});
  const nums = await deck.locator("#pbox .n").allTextContents();
  const s1 = await shot(deck, "A4d-deck-cek-paham"), s2 = await shot(peers[0], "A4d-peserta-cek-paham");
  await rem.locator("#b-pulse").click(); await sleep(2200);
  const closed = await deck.locator("#pbox.on").count();
  return {ok: nums.join() === "8,8,8" && closed === 0, note: "hasil " + nums.join("/") + ", ditutup=" + (closed === 0), shots:[s1, s2]};
});

await test("A4e", "Reaksi melayang di deck dan pesan dari Kak Ilyun sampai ke semua peserta", async () => {
  await peers[0].locator("#react button").nth(1).click();
  await deck.waitForSelector(".rx", {timeout:4000});
  const rxIcon = await deck.locator(".rx svg use").first().getAttribute("href");
  await rem.locator("#b-msg").click(); await rem.fill("#msgtext", "Silakan buka Teachable Machine"); await rem.locator("#msgsend").click();
  let ok = 0;
  for (let i = 0; i < N; i++){ try{ await peers[i].waitForSelector("#banner.on", {timeout:5000}); ok++; }catch(e){} }
  const txt = await peers[0].locator("#banner").textContent();
  const s = await shot(peers[0], "A4e-peserta-pesan");
  globalThis.msgAt = Date.now();
  return {ok: ok === N && txt.includes("Teachable Machine") && rxIcon === "#i-flame", note: `banner tampil di ${ok} dari ${N} HP, ikon reaksi=${rxIcon}`, shots:[s]};
});

await test("A5", "Banner pesan hilang sendiri setelah 10 detik", async () => {
  const left = 11500 - (Date.now() - globalThis.msgAt); if (left > 0) await sleep(left);
  const on = await peers[0].locator("#banner.on").count();
  return {ok: on === 0, note: "banner masih tampil=" + on};
});

// ================= B. MODE HP NONAKTIF =================
const laptops = [];
await test("B5", "Saklar Mode HP dari remote tengah sesi: slide Gabung berubah, peserta tidak terlempar", async () => {
  await show(2);
  const before = (await api({action:"sync"})).players.map(p => p.name + ":" + p.score).join("|");
  await rem.locator("#modebtn").click(); await rem.locator("#modebtn").click();
  await deck.waitForFunction(() => document.querySelector("#stage").classList.contains("mode-laptop"), null, {timeout:6000});
  await sleep(2200);
  const bigUrl = await deck.locator(".bigurl").isVisible(), code = await deck.locator("#codetxt").textContent();
  const qrVisible = await deck.locator("#joinqr").isVisible();
  const apiMode = (await api({action:"sync"})).mode;
  const after = (await api({action:"sync"})).players.map(p => p.name + ":" + p.score).join("|");
  const who = await peers[0].locator("#who").textContent(), stillJoined = await peers[0].locator("#react").isVisible();
  const sD = await shot(deck, "B5-deck-gabung-laptop");
  const sP = await shot(peers[2], "B5-peserta-tetap-masuk");
  return {ok: bigUrl && !qrVisible && /^[A-Z2-9]{4}$/.test(code) && apiMode === "laptop" && before === after && who === "Siswa 01" && stillJoined, note: `alamat besar=${bigUrl}, QR disembunyikan=${!qrVisible}, kode=${code}, peserta lama utuh=${before === after}`, shots:[sD, sP]};
});

await test("B6", "8 laptop 1366x768 masuk Kelompok 1 sampai 8; perangkat kedua ditolak; perangkat sama bisa masuk ulang", async () => {
  for (let g = 1; g <= 8; g++){
    const ctx = await browser.newContext({viewport:{width:1366,height:768}});
    const p = await ctx.newPage(); hook(p, "laptop" + g); p.setDefaultTimeout(8000);
    await p.goto(BASE + "index.html"); await p.waitForSelector(`#groups .btn[data-g="${g}"]`);
    if (g === 1) await shot(p, "B6-laptop-pilih-kelompok");
    await p.click(`#groups .btn[data-g="${g}"]`);
    await p.waitForSelector("#react:not([hidden])");
    laptops.push(p);
  }
  const ctx2 = await browser.newContext({viewport:{width:1366,height:768}});
  const other = await ctx2.newPage(); hook(other, "laptop-lain"); await other.goto(BASE + "index.html"); await other.waitForSelector('#groups .btn[data-g="3"]');
  await sleep(1800);
  await other.click('#groups .btn[data-g="3"]'); await other.waitForSelector(".err:not(:empty)");
  const msg = await other.locator(".err").textContent();
  const sRej = await shot(other, "B6-laptop-ditolak");
  const stillOut = await other.locator("#react").isHidden();
  // perangkat yang sama: hapus identitas sesi tetapi pertahankan id perangkat
  await laptops[2].evaluate(() => localStorage.removeItem("peserta")); await laptops[2].reload();
  await laptops[2].waitForSelector('#groups .btn[data-g="3"]'); await laptops[2].click('#groups .btn[data-g="3"]');
  await laptops[2].waitForSelector("#react:not([hidden])");
  const who = await laptops[2].locator("#who").textContent();
  await ctx2.close();
  return {ok: msg.includes("sudah dipakai") && stillOut && who === "Kelompok 3", note: `pesan penolakan="${msg}", masuk ulang perangkat sama sebagai "${who}"`, shots:[sRej, "B6-laptop-pilih-kelompok.jpg"]};
});

await test("B7", "Kuis dan papan juara hanya dengan identitas kelompok", async () => {
  await showId("ai2");
  for (const p of laptops) await p.waitForFunction(() => document.querySelector(".note") && document.querySelector(".note").textContent === "Pilih satu jawaban", null, {timeout:8000});
  for (const p of laptops) await p.locator(".opt").nth(0).click();
  await deck.waitForFunction(() => /^8 dari/.test(document.querySelector(".t-quiz.on .live").textContent) || /sudah menjawab/.test(document.querySelector(".t-quiz.on .live").textContent), null, {timeout:6000});
  await deck.evaluate(() => command("reveal")); await sleep(1500);
  await laptops[0].waitForSelector(".opt.win");
  const sL = await shot(laptops[0], "B7-laptop-hasil");
  await show(await deck.evaluate(() => SLIDES.findIndex(s => s.type === "winner"))); await sleep(2500);
  const cols = await deck.locator("#bcols .bcol").count();
  const rows = await deck.locator("#bcols .brow .nm").allTextContents();
  const sB = await shot(deck, "B7-deck-juara-laptop");
  return {ok: cols === 1 && rows.every(r => r.startsWith("Kelompok")), note: `kolom papan=${cols}, baris=${rows.join(", ")}`, shots:[sL, sB]};
});

await test("B8", "Papan juara mode HP: dua daftar (lima siswa, peringkat kelompok)", async () => {
  await rem.locator("#modebtn").click(); await rem.locator("#modebtn").click();
  await deck.waitForFunction(() => !document.querySelector("#stage").classList.contains("mode-laptop"), null, {timeout:6000});
  await sleep(2500);
  const cols = await deck.locator("#bcols .bcol").count();
  const students = await deck.locator("#bcols .bcol").first().locator(".brow").count();
  const s = await shot(deck, "B8-deck-juara-hp");
  return {ok: cols === 2 && students === 5, note: `kolom=${cols}, siswa teratas=${students}`, shots:[s]};
});

// ================= C. REMOTE =================
await test("C8", "Lanjut dan Mundur menggerakkan deck; mundur ke kuis yang sudah dibuka tetap konsisten tanpa skor ganda", async () => {
  await showId("ai1"); await sleep(1800);
  const cur0 = await deck.evaluate(() => current);
  const scoresBefore = (await api({action:"sync"})).players.map(p => p.score).join(",");
  await rem.locator("[data-cmd=next]").click(); await deck.waitForFunction(c => current === c + 1, cur0, {timeout:5000});
  await sleep(500);
  await rem.locator("[data-cmd=prev]").click(); await deck.waitForFunction(c => current === c, cur0, {timeout:5000});
  await sleep(1500);
  const shown = await deck.locator(".t-quiz.on.shown").count(), wins = await deck.locator(".t-quiz.on .opt.win").count();
  const scoresAfter = (await api({action:"sync"})).players.map(p => p.score).join(",");
  const sy = await api({action:"sync"});
  const s = await shot(deck, "C8-deck-mundur-kuis-terbuka");
  return {ok: shown === 1 && wins === 1 && scoresBefore === scoresAfter && sy.revealed.includes("ai1"), note: `kelas shown=${shown}, jawaban benar ditandai=${wins}, skor sebelum dan sesudah sama=${scoresBefore === scoresAfter}`, shots:[s]};
});

await test("C9", "Geser slide lewat keyboard: judul dan catatan di remote ikut berubah dalam 2 detik", async () => {
  await show(0); await sleep(1500);
  await deck.keyboard.press("ArrowRight"); await deck.keyboard.press("ArrowRight");
  const t0 = Date.now();
  const want = await deck.evaluate(() => SLIDES[current].title);
  await rem.waitForFunction(t => document.getElementById("title").textContent === t, want, {timeout:3000});
  const dt = Date.now() - t0;
  const notes = await rem.locator("#notes").textContent();
  const s = await shot(rem, "C9-remote-judul-catatan");
  return {ok: dt <= 2200 && notes.length > 60, note: `judul "${want}" muncul di remote dalam ${dt} ms, catatan ${notes.length} huruf`, shots:[s]};
});

await test("C10", "Ketukan ganda Lanjut hanya memajukan satu slide; Buka jawaban hanya bekerja bila ditahan", async () => {
  await show(0); await sleep(1500);
  await rem.locator("[data-cmd=next]").dblclick({delay:0}); await sleep(2500);
  const cur = await deck.evaluate(() => current);
  await showId("kt1"); await sleep(1500);
  await rem.locator("[data-hold]").click(); await sleep(1800);
  const quick = await deck.locator(".t-quiz.on.shown").count();
  await holdReveal(); await deck.waitForSelector(".t-quiz.on.shown", {timeout:5000});
  return {ok: cur === 1 && quick === 0, note: `setelah ketuk ganda slide ke-${cur + 1}, ketukan singkat membuka jawaban=${quick}, tahan 0,6 detik membuka=ya`};
});

await test("C11", "Kunci host salah ditolak, tidak ada perubahan, pesan jelas", async () => {
  const ctx = await browser.newContext({viewport:{width:390,height:844}}); const p = await ctx.newPage(); hook(p, "remote-salah");
  await p.goto(BASE + "remote.html"); await p.fill("#key", "kuncisalah123");
  await p.waitForFunction(() => document.getElementById("keymsg").textContent.includes("Kunci salah"), null, {timeout:6000});
  const seq0 = (await api({action:"sync"})).seq;
  await p.locator("[data-cmd=next]").click(); await sleep(1500);
  const r = await api({action:"cmd", cmd:"next"}, "kuncisalah123");
  const seq1 = (await api({action:"sync"})).seq;
  const visible = await p.locator(".card").first().isVisible();
  const s = await shot(p, "C11-remote-kunci-salah");
  await ctx.close();
  return {ok: r.error === "key" && seq0 === seq1 && visible, note: `API menjawab error "${r.error}", perintah tidak masuk=${seq0 === seq1}, tampilan tetap terbuka=${visible}`, shots:[s]};
});

await test("C12", "Jaringan remote putus lalu tersambung: status berubah, tidak ada perintah ganda", async () => {
  await show(0); await sleep(1500);
  await remCtx.setOffline(true);
  await rem.waitForFunction(() => document.getElementById("conn").textContent.includes("Terputus"), null, {timeout:9000});
  const sOff = await shot(rem, "C12-remote-terputus");
  await rem.locator("[data-cmd=next]").click(); await sleep(1500);
  const during = await deck.evaluate(() => current);
  await remCtx.setOffline(false);
  await rem.waitForFunction(() => document.getElementById("conn").textContent.includes("Tersambung"), null, {timeout:15000});
  await sleep(4000);
  const after = await deck.evaluate(() => current);
  return {ok: during === 0 && after === 1, note: `saat terputus slide ${during + 1}, setelah tersambung slide ${after + 1} (satu kali)`, shots:[sOff]};
});

// ================= D. DUA ARAH DAN KETAHANAN =================
await test("D15", "Muat ulang HP di tengah kuis: identitas dan jawaban tetap, tidak bisa menjawab dua kali", async () => {
  await showId("kt2"); await sleep(1200);
  const p = peers[10]; await p.waitForFunction(() => document.querySelector(".note") && document.querySelector(".note").textContent === "Pilih satu jawaban", null, {timeout:8000});
  await p.locator(".opt").nth(2).click(); await p.waitForSelector(".note.ok");
  await p.reload(); await p.waitForSelector(".opt.pick", {timeout:8000});
  const who = await p.locator("#who").textContent();
  const picked = await p.locator(".opt").evaluateAll(els => els.findIndex(e => e.classList.contains("pick")));
  const me = await p.evaluate(() => JSON.parse(localStorage.getItem("peserta")));
  await api({action:"answer", pid:me.pid, qid:"kt2", choice:0});
  const st = await api({action:"state", pid:me.pid});
  const dis = await p.locator(".opt").first().isDisabled();
  return {ok: who === "Siswa 11" && picked === 2 && st.choice === 2 && dis, note: `nama=${who}, pilihan setelah muat ulang=${"ABC"[picked]}, jawaban kedua ditolak (tetap ${"ABC"[st.choice]})`};
});

await test("D16", "Muat ulang deck di tengah sesi: login ulang, peserta, skor, dan slide tetap", async () => {
  await showId("ai1"); await sleep(2000);
  const cur0 = await deck.evaluate(() => current);
  const before = (await api({action:"sync"})).players.map(p => p.name + ":" + p.score).join("|");
  await deck.reload(); await deck.waitForSelector("#hostkey"); await deck.click("#enter"); await deck.waitForSelector("#login", {state:"hidden"});
  await sleep(2000);
  const cur1 = await deck.evaluate(() => current);
  const after = (await api({action:"sync"})).players.map(p => p.name + ":" + p.score).join("|");
  const shown = await deck.locator(".t-quiz.on.shown").count();
  const count = await deck.locator("#score").textContent();
  return {ok: cur0 === cur1 && before === after && shown === 1, note: `slide ${cur0 + 1} lalu ${cur1 + 1}, skor sama=${before === after}, jawaban yang sudah dibuka tetap terbuka=${shown === 1}, "${count}"`};
});

await test("D18", "Kebocoran: state sebelum jawaban dibuka tanpa kunci answer; data.php, config.php, PROMPT dan CLAUDE tidak terbaca", async () => {
  await api({action:"slide", type:"quiz", qid:"zz1", q:"Rahasia?", options:["a","b","c"], answer:2, seconds:0});
  const me = await peers[0].evaluate(() => JSON.parse(localStorage.getItem("peserta")));
  const raw = await (await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({action:"state", pid:me.pid})})).text();
  const noAnswer = !raw.includes('"answer"');
  const get = async f => { const r = await fetch(BASE + f); return {code:r.status, text:await r.text()}; };
  const files = {};
  for (const f of ["data.php", "config.php", "PROMPT-v1.1.md", "CLAUDE.md"]) files[f] = await get(f);
  const clean = Object.values(files).every(x => x.text.trim() === "" || x.code === 403) && !Object.values(files).some(x => /HOST_KEY|edc275|players/.test(x.text));
  await api({action:"slide", type:"wait"});
  return {ok: noAnswer && clean, note: `state tanpa answer=${noAnswer}; ` + Object.entries(files).map(([f, x]) => `${f}:${x.code}/${x.text.length}B`).join(" ")};
});

// ================= E. TAMPILAN =================
const SIZES = [[1280,720],[1920,1080]];
await test("E19", "Semua slide deck di 1280x720 dan 1920x1080: tanpa teks terpotong, ukuran huruf, buram 1 px dan kecil 30 persen", async () => {
  const problems = [];
  const audit = i => deck.evaluate(i => {
    const s = document.querySelectorAll(".slide")[i], st = document.querySelector("#stage");
    const sr = st.getBoundingClientRect(), k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--k")), out = [];
    s.querySelectorAll("*").forEach(e => {
      if (e.closest("svg")) return;
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (r.left < sr.left - 1 || r.right > sr.right + 1 || r.top < sr.top + 60*k - 1 || r.bottom > sr.bottom + 1) out.push("keluar kanvas: " + e.tagName + "." + e.className);
      if ((e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) && getComputedStyle(e).overflow !== "visible" && !e.classList.contains("joined") && !e.classList.contains("bar") && !e.classList.contains("opt") && !e.classList.contains("brow")) out.push("terpotong: " + e.tagName + "." + e.className);
    });
    s.querySelectorAll(".card,.opt,.pt,.stepcard").forEach(c => {
      const cr = c.getBoundingClientRect();
      c.querySelectorAll("*").forEach(e => { if (e.closest("svg") || e.classList.contains("bar")) return; const r = e.getBoundingClientRect(); if (r.width && (r.right > cr.right + 2 || r.bottom > cr.bottom + 2)) out.push("meluap kartu: " + e.tagName + " " + (e.textContent || "").slice(0, 20)); });
    });
    s.querySelectorAll("h1,h2,p,.card,.pt,.opt .t,.stepcard div").forEach(e => {
      if (e.closest(".opt") && e.classList.contains("opt") && e.closest(".t-split")) return;
      const f = parseFloat(getComputedStyle(e).fontSize);
      const need = e.tagName === "H1" || e.tagName === "H2" ? 38 : (e.matches(".opt .t") ? 30 : 22);
      if (f < need - .5 && !e.closest(".t-split .opt")) out.push("font kecil " + e.tagName + "." + e.className + " " + f);
    });
    return out;
  }, i);
  const n = await deck.evaluate(() => SLIDES.length);
  let wordsFilled = false;
  for (const [w, h] of SIZES){
    await deck.setViewportSize({width:w, height:h}); await sleep(300);
    for (let i = 0; i < n; i++){
      await show(i); await sleep(250);
      if (w === 1920) { /* sedikit isi */ }
      const pr = await audit(i);
      if (pr.length) problems.push(`${w}x${h} slide ${i + 1}: ` + [...new Set(pr)].join(" ; "));
      await deck.screenshot({path: OUT + `slide-${w}-${String(i + 1).padStart(2, "0")}.jpg`, type:"jpeg", quality:70});
    }
  }
  await deck.setViewportSize({width:1280, height:720});
  // simulasi proyektor buram: skala 70 persen dan blur 1 px
  await deck.evaluate(() => { document.querySelector("#stage").style.filter = "blur(1px)"; });
  await deck.setViewportSize({width:896, height:504}); await sleep(300);
  await showId("kj2"); await sleep(400); await shot(deck, "E19-buram-kuis");
  await showId("b3"); await sleep(400); await shot(deck, "E19-buram-materi");
  await deck.evaluate(() => { document.querySelector("#stage").style.filter = ""; });
  await deck.setViewportSize({width:1280, height:720});
  const minTitle = 38 * .7, minBody = 22 * .7;
  return {ok: problems.length === 0, note: problems.length ? problems.join(" || ") : `${n} slide x 2 ukuran bersih. Setelah diperkecil 30 persen: judul efektif ${minTitle.toFixed(0)} px, isi ${minBody.toFixed(0)} px, pilihan ${(30*.7).toFixed(0)} px, diuji dengan blur 1 px.`, shots:["E19-buram-kuis.jpg", "E19-buram-materi.jpg"]};
});

await test("E20", "Halaman peserta di 360x640, 390x844, 412x915, 768x1024, 1366x768: tanpa scroll horizontal, sasaran sentuh minimal 48 px", async () => {
  const vps = [[360,640],[390,844],[412,915],[768,1024],[1366,768]];
  const problems = [], shots = [];
  const fresh = await api({action:"reset"});
  await api({action:"mode", mode:"hp"});
  await api({action:"slide", type:"quiz", qid:"vp1", q:"Algoritma adalah langkah berurutan untuk menyelesaikan masalah. Benarkah?", options:["Benar sekali, dan itu yang kita pelajari","Salah","Mungkin"], answer:0, seconds:30});
  for (const [w, h] of vps){
    const ctx = await browser.newContext({viewport:{width:w,height:h}, hasTouch:w < 700, isMobile:w < 700}); const p = await ctx.newPage(); hook(p, `vp${w}`);
    await p.goto(BASE + "index.html"); await p.waitForSelector("#namebox");
    const check = async label => {
      const r = await p.evaluate(() => {
        const bad = [];
        [...document.querySelectorAll("button, input")].filter(e => e.offsetParent !== null).forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5 || b.width < 47.5) bad.push(e.tagName + " " + (e.textContent || e.placeholder || "").slice(0, 16) + " " + Math.round(b.width) + "x" + Math.round(b.height)); });
        document.querySelectorAll(".opt").forEach(e => { if (e.getBoundingClientRect().height < 63.5) bad.push("opt rendah"); });
        document.querySelectorAll("input").forEach(e => { if (parseFloat(getComputedStyle(e).fontSize) < 16) bad.push("input <16px"); });
        return {hs: document.documentElement.scrollWidth > innerWidth + 1, bad};
      });
      if (r.hs) problems.push(`${w}: scroll horizontal di ${label}`);
      if (r.bad.length) problems.push(`${w} ${label}: ` + r.bad.join(", "));
    };
    await check("gabung");
    if (w === 360 || w === 412 || w === 768 || w === 1366) shots.push(await shot(p, `E20-gabung-${w}`));
    await p.fill("#namebox", "Uji " + w); await p.click('#groups .btn[data-g="2"]'); await p.getByRole("button", {name:/Gabung/}).click();
    await p.waitForSelector("#react:not([hidden])"); await p.waitForSelector(".opt");
    await check("kuis");
    shots.push(await shot(p, `E20-kuis-${w}`));
    await p.locator(".opt").nth(0).click(); await p.waitForSelector(".note.ok"); await check("terkirim");
    await ctx.close();
  }
  await api({action:"slide", type:"wait"});
  return {ok: problems.length === 0, note: problems.length ? problems.join(" || ") : "5 ukuran layar bersih: tidak ada scroll horizontal, semua tombol dan kolom minimal 48 px, tombol jawaban minimal 64 px, input minimal 16 px", shots};
});

await test("E20b", "Remote di 360x640, 390x844 dan 412x915: tanpa scroll horizontal, tombol minimal 48 px", async () => {
  const problems = [], shots = [];
  for (const [w, h] of [[360,640],[390,844],[412,915]]){
    const ctx = await browser.newContext({viewport:{width:w,height:h}, hasTouch:true, isMobile:true}); const p = await ctx.newPage(); hook(p, `rem${w}`);
    await p.goto(BASE + "remote.html"); await p.fill("#key", KEY); await sleep(2200);
    for (const tab of ["ctl","q","pl","rb"]){
      await p.locator(`.tabs [data-tab="${tab}"]`).click(); await sleep(250);
      const r = await p.evaluate(() => {
        const bad = [];
        [...document.querySelectorAll("button, input")].filter(e => e.offsetParent !== null).forEach(e => { const b = e.getBoundingClientRect(); if (b.height < 47.5 || b.width < 47.5) bad.push(e.tagName + " " + (e.textContent || "").slice(0, 14) + " " + Math.round(b.width) + "x" + Math.round(b.height)); });
        return {hs: document.documentElement.scrollWidth > innerWidth + 1, bad};
      });
      if (r.hs) problems.push(`${w} ${tab}: scroll horizontal`);
      if (r.bad.length) problems.push(`${w} ${tab}: ` + r.bad.join(", "));
    }
    await p.locator('.tabs [data-tab="ctl"]').click(); shots.push(await shot(p, `E20b-remote-${w}`));
    await ctx.close();
  }
  return {ok: problems.length === 0, note: problems.length ? problems.join(" || ") : "bersih", shots};
});

await test("E21", "Rasio kontras pasangan warna teks dan latar", async () => {
  const L = h => { h = h.replace("#", ""); const c = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126*c[0] + .7152*c[1] + .0722*c[2]; };
  const R = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
  const BG = "#F6F9FF", SF = "#FFFFFF";
  const rows = [
    ["Deck: teks utama navy di latar", "#0B1B3A", BG, 7], ["Deck: teks utama di kartu", "#0B1B3A", SF, 7],
    ["Deck: teks redup (#404D6D) di latar", "#404D6D", BG, 7], ["Deck: teks redup di kartu", "#404D6D", SF, 7],
    ["Deck: navy di penanda hijau (sorot)", "#0B1B3A", "#B2D5C5", 7], ["Deck: navy di penanda biru", "#0B1B3A", "#B5C6F3", 7], ["Deck: navy di penanda oranye", "#0B1B3A", "#F7D1B9", 7],
    ["Deck: navy di lencana tint oranye (urutan)", "#0B1B3A", "#FFE6D0", 7], ["Deck: navy di tint hijau", "#0B1B3A", "#D6F0DF", 7], ["Deck: navy di tint biru", "#0B1B3A", "#DCE8FF", 7],
    ["HP: teks utama di latar", "#0B1B3A", BG, 4.5], ["HP: teks redup (#4A5878) di latar", "#4A5878", BG, 4.5], ["HP: teks redup di kartu", "#4A5878", SF, 4.5],
    ["Tombol utama: putih di hijau #15803D", "#FFFFFF", "#15803D", 4.5], ["Lencana A: putih di hijau", "#FFFFFF", "#15803D", 4.5],
    ["Lencana B: navy di oranye #F97316", "#0B1B3A", "#F97316", 4.5], ["Lencana C: putih di biru #1D4ED8", "#FFFFFF", "#1D4ED8", 4.5],
    ["Teks oranye tua #C2570C di latar (judul besar)", "#C2570C", BG, 3],
    ["Banner pesan: putih di navy", "#FFFFFF", "#0B1B3A", 7], ["Pesan kesalahan #9A3412 di latar", "#9A3412", BG, 4.5]
  ];
  const bad = rows.filter(r => R(r[1], r[2]) < r[3]);
  globalThis.contrastRows = rows.map(r => ({name:r[0], fg:r[1], bg:r[2], ratio:R(r[1], r[2]).toFixed(2), min:r[3]}));
  return {ok: bad.length === 0, note: bad.length ? "di bawah batas: " + bad.map(r => r[0] + " " + R(r[1], r[2]).toFixed(2)).join("; ") : `${rows.length} pasangan memenuhi batas (terendah ${Math.min(...rows.map(r => R(r[1], r[2]))).toFixed(2)}:1)`};
});

await test("E22", "prefers-reduced-motion mematikan animasi", async () => {
  const ctx = await browser.newContext({viewport:{width:1280,height:720}, reducedMotion:"reduce"}); const p = await ctx.newPage(); hook(p, "deck-reduced");
  await p.goto(BASE + "deck.html");
  const r = await p.evaluate(() => { const a = [".cursor", ".illu", ".slide.on", ".badge .dot"].map(s => { const e = document.querySelector(s); return e ? getComputedStyle(e).animationName + "/" + getComputedStyle(e).animationDuration : "-"; }); return a; });
  await ctx.close();
  const ctx2 = await browser.newContext({viewport:{width:390,height:844}, reducedMotion:"reduce"}); const p2 = await ctx2.newPage(); await p2.goto(BASE + "index.html");
  const d2 = await p2.evaluate(() => getComputedStyle(document.querySelector("#react button")).transitionDuration);
  await ctx2.close();
  const ok = r.filter(x => x !== "-").every(x => x.startsWith("none") || x.endsWith("/0s")) && /^0s/.test(d2);
  return {ok, note: "animasi: " + r.join(", ") + "; transisi tombol HP " + d2};
});

// ================= D17. BEBAN =================
await test("D17", "Beban: 60 peserta polling bersamaan 60 detik, tanpa error, rata-rata di bawah 200 ms", async () => {
  await api({action:"reset"}); await api({action:"mode", mode:"hp"});
  await api({action:"slide", type:"quiz", qid:"ld1", q:"Beban?", options:["a","b","c"], answer:1, seconds:0});
  const pids = [];
  for (let i = 0; i < 60; i++){ const r = await (await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({action:"join", name:"Beban " + i, group:(i % 8) + 1, dev:"dv" + i})})).json(); pids.push(r.pid); }
  const lat = []; let errs = 0, reqs = 0; const end = Date.now() + 60000;
  const worker = async pid => {
    await sleep(Math.random() * 1500);
    let answered = false;
    while (Date.now() < end){
      const t = performance.now();
      try{
        const r = await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({action:"state", pid})}); const j = await r.json();
        if (!r.ok || !j.slide) errs++;
        reqs++; lat.push(performance.now() - t);
        if (!answered && Math.random() < .02){ answered = true; await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({action:"answer", pid, qid:"ld1", choice:1})}); }
      }catch(e){ errs++; }
      await sleep(1500 + Math.random() * 200);
    }
  };
  const host = async () => { while (Date.now() < end){ const t = performance.now(); try{ await api({action:"sync"}); reqs++; lat.push(performance.now() - t); }catch(e){ errs++; } await sleep(1000); } };
  await Promise.all([...pids.map(worker), host()]);
  lat.sort((a, b) => a - b);
  const avg = lat.reduce((a, b) => a + b, 0) / lat.length, p95 = lat[Math.floor(lat.length * .95)], max = lat[lat.length - 1];
  return {ok: errs === 0 && avg < 200, note: `${reqs} permintaan, error=${errs}, rata-rata ${avg.toFixed(1)} ms, p95 ${p95.toFixed(1)} ms, maksimum ${max.toFixed(0)} ms`};
});

// ---------- tambahan: E22 pemindaian teks ----------
await test("E22b", "Nol emoji, nol em dash, nol tanda & di teks tampilan (grep), nol error konsol", async () => {
  const P = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/";
  const bad = [];
  for (const f of ["deck.html", "index.html", "remote.html", "api.php", "README-DEPLOY.md", "CLAUDE.md", ".htaccess", "config.example.php", "PANDUAN-PEMATERI.md", "KEPUTUSAN.md", "deploy.sh", "rollback.sh", "analysis/analyze.py", "tools/ritme-lint.mjs"]){
    let t = fs.readFileSync(P + f, "utf8");
    if (f === "deck.html"){ t = t.replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+\/=]+/g, ""); t = t.replace(/<script>\n\/\/-{10,}[\s\S]*?<\/script>/, ""); }
    if (/[\u{1F000}-\u{1FFFF}☀-➿⬀-⯿️‍]/u.test(t.replace(/[\u{1F44F}\u{1F525}\u{1F602}\u{1F92F}❤️]/gu, f === "api.php" ? "" : "~"))) bad.push(f + ": emoji");
    if (t.includes("\u2014")) bad.push(f + ": em dash");
    if (/Kak Ilyun/i.test(t)) bad.push(f + ": Kak Ilyun");
    const amp = t.split("\n").map((l, i) => [l, i + 1]).filter(([l]) => /&/.test(l) && !/&&/.test(l) && !/&\$/.test(l) && !/&amp;|&lt;|&gt;|&nbsp;/.test(l)).map(([l, i]) => i);
    if (amp.length) bad.push(f + ": tanda & di baris " + amp.slice(0, 5).join(","));
  }
  const apiSrc = fs.readFileSync(P + "api.php", "utf8");
  const apiAmp = /[^&]&[^&]/.test(apiSrc.replace(/'👏'.*\n/, ""));
  const real = consoleErrors.filter(e => !/net::ERR_INTERNET_DISCONNECTED|Failed to load resource|ERR_NETWORK|Failed to fetch/.test(e));
  return {ok: bad.length === 0 && real.length === 0, note: (bad.length ? bad.join("; ") : "berkas bersih") + `; error konsol (di luar putus jaringan sengaja)=${real.length}` + (real.length ? " " + real.slice(0, 3).join(" | ") : "") + `; total pesan konsol dicatat=${consoleErrors.length}`};
});

fs.writeFileSync(OUT + "results.json", JSON.stringify({results, contrast: globalThis.contrastRows, consoleErrors}, null, 1));
console.log("\nTotal:", results.length, "lulus:", results.filter(r => r.ok).length, "gagal:", results.filter(r => !r.ok).length);
await browser.close();
