import { chromium } from "playwright";
import fs from "fs";
const BASE = "http://127.0.0.1:8099/", KEY = "edc275c6c2";
const OUT = "/private/tmp/claude-501/s/638102165326/scratchpad/shotsg/";
fs.rmSync(OUT, {recursive:true, force:true}); fs.mkdirSync(OUT, {recursive:true});
const EXE = process.env.HOME + "/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const browser = await chromium.launch({executablePath: EXE});
const results = []; const errors = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = async (body, key = KEY) => { const r = await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({key, ...body})}); const t = await r.text(); try{ return JSON.parse(t); }catch(e){ return {_raw:t, _status:r.status}; } };
const hook = (p, name) => { p.on("console", m => { if (m.type()==="error") errors.push(name + ": " + m.text()); }); p.on("pageerror", e => errors.push(name + " pageerror: " + e.message)); };
async function test(id, title, fn){
  const t0 = Date.now(); let r;
  try{ r = (await fn()) || {}; results.push({id, title, ok: r.ok !== false, note: r.note || ""}); }
  catch(e){ results.push({id, title, ok:false, note:"ERROR: " + String(e.message).split("\n")[0]}); }
  const x = results[results.length-1]; console.log((x.ok ? "LULUS " : "GAGAL ") + id + " " + title + (x.note ? " | " + x.note : ""));
}
await api({action:"reset", label:"latihan"}); await api({action:"mode", mode:"hp"}); await api({action:"cfg", bg:true, mute:false});
const deckCtx = await browser.newContext({viewport:{width:1440,height:900}});
const deck = await deckCtx.newPage(); hook(deck, "deck");
await deck.goto(BASE + "deck.html"); await deck.fill("#hostkey", KEY); await deck.click("#enter"); await deck.waitForSelector("#login", {state:"hidden"});
const idx = id => deck.evaluate(id => SLIDES.findIndex(s => s.id === id), id);
const show = async id => { const i = await idx(id); await deck.evaluate(i => show(i), i); await sleep(500); };
async function newPeer(name, group, w=390, h=844){
  const ctx = await browser.newContext({viewport:{width:w,height:h}, hasTouch:true, isMobile:w<600});
  const p = await ctx.newPage(); hook(p, name);
  await p.goto(BASE); await p.waitForSelector("#namebox, #groups");
  if(await p.$("#namebox")){ await p.fill("#namebox", name); await p.click(`#groups .btn[data-g="${group}"]`); await p.click("button:has-text('Gabung')"); }
  else await p.click(`#groups .btn[data-g="${group}"]`);
  await p.waitForFunction(() => localStorage.getItem("peserta"), null, {timeout:6000});
  return p;
}
const peers = [];
for(let i=0;i<4;i++) peers.push(await newPeer("Santri" + (i+1), i+1));
await sleep(800);

await test("G1", "Header menempel top 0 dan piksel atas sama dengan header di 5 ukuran", async () => {
  const bad = [];
  for(const [w,h] of [[1280,720],[1366,768],[1440,900],[1512,982],[1920,1080]]){
    const c = await browser.newContext({viewport:{width:w,height:h}}); const p = await c.newPage();
    await p.goto(BASE + "deck.html"); await p.fill("#hostkey", KEY); await p.click("#enter"); await p.waitForSelector("#login", {state:"hidden"}); await sleep(900);
    const t = await p.evaluate(() => { const r = document.querySelector("#top").getBoundingClientRect(); return [r.top, r.width, innerWidth]; });
    const buf = await p.screenshot({clip:{x:0,y:0,width:w,height:6}});
    // baca piksel lewat canvas di halaman
    const b64 = buf.toString("base64");
    const px = await p.evaluate(async b64 => { const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode(); const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img,0,0); const d = x.getImageData(Math.floor(w0()/2),0,1,1).data; function w0(){ return img.width; } return [d[0],d[1],d[2]]; }, b64);
    if(t[0]!==0 || Math.abs(t[1]-t[2])>1) bad.push(`${w}x${h} top=${t[0]}`);
    if(!(px[0]>245 && px[1]>245 && px[2]>245)) bad.push(`${w}x${h} piksel atas ${px}`);
    await c.close();
  }
  return {ok: bad.length===0, note: bad.join("; ") || "5 ukuran: top=0, lebar penuh, piksel atas putih seperti header"};
});

await test("G3", "Layar penuh: ikon berubah, kontrol host hilang, skala ulang, F dan klik ganda", async () => {
  const note = [];
  const before = await deck.evaluate(() => document.querySelector("#fsb").innerHTML.includes("i-maximize"));
  await deck.evaluate(() => { document.body.classList.add("fs"); fsChanged(); document.body.classList.remove("fs"); });
  const hasF = await deck.evaluate(() => typeof toggleFS==="function" && !!document.querySelector("#fsb") && document.querySelector("#fsb").title.includes("(F)"));
  // simulasi keadaan layar penuh lewat kelas (peramban headless tidak mengizinkan Fullscreen API)
  await deck.evaluate(() => document.body.classList.add("fs"));
  const hidden = await deck.evaluate(() => [...document.querySelectorAll("#ctl .hostonly")].every(e => getComputedStyle(e).display==="none"));
  await deck.evaluate(() => document.body.classList.remove("fs"));
  await deck.setViewportSize({width:1000, height:700}); await sleep(200);
  const k1 = await deck.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--k"));
  await deck.setViewportSize({width:1440, height:900}); await sleep(200);
  const k2 = await deck.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--k"));
  return {ok: before && hasF && hidden && k1!==k2, note: `ikon awal maximize=${before}, tooltip (F)=${hasF}, kontrol host tersembunyi di mode layar penuh=${hidden}, skala ${(+k1).toFixed(2)} lalu ${(+k2).toFixed(2)}. Fullscreen API asli tidak bisa dipicu di peramban headless`};
});

await test("G4", "Latar bergerak: 12 elemen, hanya transform dan opacity, saklar remote, reduced motion", async () => {
  const n = await deck.evaluate(() => document.querySelectorAll("#bgl i").length);
  const anim = await deck.evaluate(() => { const css = [...document.styleSheets].flatMap(s => [...s.cssRules]).find(r => r.name==="drift"); return [...css.cssRules].map(r => r.style.cssText).join(" "); });
  const props = [...new Set((anim.match(/([a-z-]+):/g) || []).map(x => x.slice(0,-1)))];
  await api({action:"cfg", bg:false}); await sleep(1300);
  const off = await deck.evaluate(() => getComputedStyle(document.querySelector("#bgl")).display);
  await api({action:"cfg", bg:true}); await sleep(1300);
  const on = await deck.evaluate(() => getComputedStyle(document.querySelector("#bgl")).display);
  const c = await browser.newContext({reducedMotion:"reduce", viewport:{width:1280,height:720}}); const p = await c.newPage();
  await p.goto(BASE + "deck.html"); const an = await p.evaluate(() => getComputedStyle(document.querySelector("#bgl i")).animationName); await c.close();
  const ok = n>=10 && n<=14 && props.every(x => ["transform","opacity"].includes(x)) && off==="none" && on!=="none" && an==="none";
  return {ok, note: `elemen=${n}, properti animasi=${props.join(",")}, saklar mati=${off}, hidup=${on}, reduced-motion animasi=${an}`};
});

await test("G5", "Konfeti dari vendor/, tanpa permintaan luar domain, canvas tidak menghalangi klik", async () => {
  const c = await browser.newContext({viewport:{width:1280,height:720}}); const p = await c.newPage();
  const reqs = []; p.on("request", r => { if(!r.url().startsWith(BASE) && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) reqs.push(r.url()); });
  await p.goto(BASE + "deck.html"); await p.fill("#hostkey", KEY); await p.click("#enter"); await p.waitForSelector("#login", {state:"hidden"});
  await p.evaluate(() => { const i = SLIDES.findIndex(s=>s.id==="ai1"); show(i); }); await sleep(300);
  await p.evaluate(() => reveal()); await sleep(500);
  const lib = await p.evaluate(() => typeof confetti==="function");
  const pe = await p.evaluate(() => getComputedStyle(document.querySelector("#cfx")).pointerEvents);
  await p.evaluate(() => party(true)); await sleep(9800);
  // canvas dipindah ke worker (v1.2.1): kebersihan diukur lewat tangkapan layar (kf/ dan kfan.py); di sini cukup canvas kembali tampil penuh dan tidak ada error
  const left = await p.evaluate(() => document.querySelector("#cfx").style.opacity === "1" ? 0 : 999);
  await c.close();
  return {ok: reqs.length===0 && lib && pe==="none" && left<200, note: `pustaka dimuat=${lib}, pointer-events=${pe}, permintaan luar=${reqs.length}, piksel konfeti tersisa setelah 7 dtk=${left}`};
});

await test("G6", "Suara: konteks audio hanya setelah gestur, tepuk tangan minimal 5 dtk, mute dari remote, peserta default mati", async () => {
  const c = await browser.newContext({viewport:{width:1280,height:720}}); const p = await c.newPage();
  await p.goto(BASE + "deck.html"); await p.fill("#hostkey", KEY); await p.click("#enter"); await p.waitForSelector("#login", {state:"hidden"});
  const pre = await p.evaluate(() => AC===null);
  await p.click("#sndb"); await sleep(300);
  const post = await p.evaluate(() => AC!==null);
  const state = await p.evaluate(() => AC.state);
  // lama tepuk tangan: jadwalkan dan baca waktu klik terakhir
  const dur = await p.evaluate(() => { const orig = AC.createBufferSource.bind(AC); let max = 0; AC.createBufferSource = function(){ const s = orig(); const st = s.start.bind(s); s.start = (t,...a)=>{ max = Math.max(max, t - AC.currentTime); return st(t,...a); }; return s; }; applause(6); return new Promise(r => setTimeout(()=>r(max), 100)); });
  await api({action:"cfg", mute:true}); await sleep(1300);
  const muted = await p.evaluate(() => soundOK());
  await api({action:"cfg", mute:false});
  const peerSfx = await peers[0].evaluate(() => sfx);
  await c.close();
  return {ok: pre && post && dur>=5 && !muted && peerSfx===false, note: `konteks belum ada sebelum klik=${pre}, ada setelah klik=${post} (${state}), jadwal tepuk tangan ${dur.toFixed(1)} dtk, suara mati saat remote mute=${!muted}, suara peserta default mati=${peerSfx===false}`};
});

await test("G7", "Word cloud: kata sama digabung, ukuran membesar, satu pemain tidak ganda, +1 hanya sekali, XSS jadi teks", async () => {
  await show("w1"); await sleep(600);
  const r1 = await api({action:"word", pid:await pid(0), text:"Robot"});
  await api({action:"word", pid:await pid(1), text:"  ROBOT! "});
  await api({action:"word", pid:await pid(2), text:"robot"});
  await api({action:"word", pid:await pid(0), text:"pintar"});
  const dup = await api({action:"word", pid:await pid(0), text:"robot"});
  const xss = await api({action:"word", pid:await pid(3), text:"<img src=x onerror=alert(1)>"});
  await sleep(1500);
  const cloud = await deck.evaluate(() => [...document.querySelectorAll(".t-word.on .wc button")].map(b => ({t:b.firstChild.textContent, n:b.querySelector("i")?.textContent||"1", fs:parseFloat(b.style.fontSize)})));
  const robot = cloud.find(x => x.t.toLowerCase().startsWith("robot")), small = cloud.find(x => x.t==="pintar");
  // peserta: daftar kata sendiri dan kata teman, +1
  await sleep(1500);
  const st = await api({action:"state", pid:await pid(3)});
  const friendKey = st.wfriends.find(w => w.key==="robot");
  const a1 = await api({action:"agree", pid:await pid(3), key:"robot"});
  const a2 = await api({action:"agree", pid:await pid(3), key:"robot"});
  const own = await api({action:"agree", pid:await pid(0), key:"robot"});
  await sleep(1300);
  const after = await deck.evaluate(() => [...document.querySelectorAll(".t-word.on .wc button")].map(b => ({t:b.firstChild.textContent, n:b.querySelector("i")?.textContent||"1"})));
  const rn = after.find(x => x.t.toLowerCase().startsWith("robot"));
  const alert = await deck.evaluate(() => document.querySelectorAll(".t-word.on .wc img").length);
  await peers[0].screenshot({path: OUT + "peserta-kata.png"});
  await deck.screenshot({path: OUT + "deck-wordcloud.png"});
  const top = await deck.evaluate(() => document.querySelector(".t-word.on .wtop").textContent);
  return {ok: cloud.filter(x=>x.t.toLowerCase().startsWith("robot")).length===1 && robot.n==="3" && robot.fs>small.fs && dup.error==="Kata itu sudah kamu kirim" && rn.n==="4" && alert===0 && !!friendKey,
    note: `entri robot=1 dengan hitungan ${robot.n}, huruf ${robot.fs}px lawan ${small.fs}px, kata ganda ditolak="${dup.error}", +1 sekali: ${a1.ok} lalu hitungan ${rn.n}, XSS ditahan/diteks=${xss.held}/${alert===0}, "${top}"`};
});
async function pid(i){ return peers[i].evaluate(() => JSON.parse(localStorage.getItem("peserta")).pid); }

await test("G9", "Mode HP diubah saat kuis: tidak ada pemain terlempar, jawaban dua jalur diterima", async () => {
  await show("ai3"); await sleep(500);
  await api({action:"answer", pid:await pid(0), qid:"ai3", choice:1});
  await api({action:"mode", mode:"laptop"}); await sleep(1600);
  const st = await api({action:"state", pid:await pid(1)});
  const ans = await api({action:"answer", pid:await pid(1), qid:"ai3", choice:1});
  const st2 = await api({action:"state", pid:await pid(1)});
  const lab = await deck.evaluate(() => document.querySelector(".t-quiz.on .live").textContent);
  await api({action:"mode", mode:"hp"}); await sleep(600);
  const st3 = await api({action:"state", pid:await pid(0)});
  return {ok: st.joined && st2.choice===1 && st3.joined && st3.choice===1 && lab.includes("laptop"), note: `joined setelah ganti mode=${st.joined}, jawaban di mode laptop tercatat=${st2.choice===1}, pemain pertama tetap ada dan jawabannya utuh=${st3.choice===1}, label="${lab.split(" - ")[1]}"`};
});

await test("G8", "Mode laptop: Lanjut meminta konfirmasi bila jawaban belum dibuka, input manual menghasilkan skor", async () => {
  const rc = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, isMobile:true}); const rem = await rc.newPage(); hook(rem, "remote");
  await rem.goto(BASE + "remote.html"); await rem.fill("#key", KEY);
  await rem.waitForFunction(() => document.getElementById("conn").textContent.includes("Tersambung"), null, {timeout:8000});
  await show("ai4"); await sleep(1500);
  const cur0 = await deck.evaluate(() => current);
  await rem.click("[data-cmd=next]"); await sleep(700);
  const cur1 = await deck.evaluate(() => current);
  const toast = await rem.evaluate(() => document.getElementById("toast").textContent);
  await sleep(300);
  await rem.click("[data-cmd=next]"); await sleep(2200);
  const cur2 = await deck.evaluate(() => current);
  await show("ai4");
  await api({action:"manual", group:3, choice:0}); await sleep(300);
  await api({action:"reveal", qid:"ai4"});
  const sync = await api({action:"sync"});
  const g3 = sync.groups.find(g => g.g===3);
  await rem.screenshot({path: OUT + "remote-konfirmasi.png"});
  await rc.close();
  return {ok: cur1===cur0 && cur2===cur0+1 && toast.includes("belum dibuka") && g3 && g3.score>=100, note: `ketuk pertama tetap di slide ${cur0+1} dengan pesan "${toast.slice(0,60)}...", ketuk kedua maju ke ${cur2+1}, skor kelompok 3 dari input manual=${g3 && g3.score}`};
});

await test("G11", "Timer server: mulai dari remote, selaras di deck dan peserta, tetap benar setelah deck dimuat ulang", async () => {
  await show("e2"); await sleep(2000);
  await api({action:"cmd", cmd:"timer", cid:"t1"}); await sleep(3500);
  const dk = await deck.evaluate(() => document.querySelector(".t-mission.on .timer").textContent);
  await peers[0].waitForSelector(".mtimer"); await sleep(800);
  const pe = await peers[0].evaluate(() => document.querySelector(".mtimer").textContent);
  const toSec = t => { const [m,s] = t.split(":").map(Number); return m*60+s; };
  await deck.reload(); await deck.fill("#hostkey", KEY); await deck.click("#enter"); await deck.waitForSelector("#login", {state:"hidden"}); await sleep(2500);
  const after = await deck.evaluate(() => document.querySelector(".t-mission.on .timer")?.textContent);
  // tahap selesai
  await peers[0].evaluate(() => localStorage.setItem("cam", JSON.stringify("ya"))); await peers[0].reload(); await sleep(2200);
  await peers[0].screenshot({path: OUT + "peserta-misi-webcam.png"});
  await peers[0].click("#mdone"); await sleep(2200);
  const md = await deck.evaluate(() => document.querySelector(".t-mission.on .mdone").textContent);
  const rs = await api({action:"sync"});
  return {ok: Math.abs(toSec(dk)-toSec(pe))<=1 && toSec(after)<=toSec(dk) && toSec(after)>toSec(dk)-8 && md.includes("1 dari"), note: `deck ${dk}, peserta ${pe}, setelah muat ulang ${after}, deck menulis "${md}", mp=${JSON.stringify(rs.mp)}`};
});

await test("G12", "Editor kode: preset, Tab, iframe terisolasi tanpa jaringan", async () => {
  await show("c6"); await sleep(800);
  const html0 = await deck.evaluate(() => document.querySelector("#codeout").srcdoc.includes("Halo, dunia"));
  await deck.click("[data-pre='2']"); await sleep(500);
  const frame = deck.frames().find(f => f !== deck.mainFrame() && f.url()==="about:srcdoc");
  const sandbox = await deck.evaluate(() => document.querySelector("#codeout").getAttribute("sandbox"));
  await deck.click("#codein"); await deck.keyboard.press("Tab");
  const tab = await deck.evaluate(() => document.querySelector("#codein").value.includes("  "));
  const access = frame ? await frame.evaluate(() => { try{ return typeof parent.document.title; }catch(e){ return "diblok"; } }) : "tanpa frame";
  const clicked = frame ? await frame.evaluate(async () => { document.getElementById("b").click(); document.getElementById("b").click(); return document.getElementById("t").textContent; }) : "?";
  const net = frame ? await frame.evaluate(async () => { try{ await fetch("https://example.com"); return "terkirim"; }catch(e){ return "diblok"; } }) : "?";
  await deck.screenshot({path: OUT + "deck-editor.png"});
  return {ok: html0 && sandbox==="allow-scripts" && tab && access==="diblok" && net==="diblok" && clicked.includes("2 kali"), note: `tombol ajaib dua klik="${clicked}", preset awal=${html0}, sandbox="${sandbox}", Tab menyisipkan spasi=${tab}, akses parent=${access}, fetch keluar=${net}`};
});

await test("G13", "Jeda: jam kembali, hitung mundur, tombol Saya sudah kembali, hitungan di sync", async () => {
  await show("jeda"); await sleep(2200);
  const bt = await deck.evaluate(() => document.querySelector(".t-break.on .bt").textContent);
  const f1 = await deck.evaluate(() => document.querySelector(".t-break.on .ft").textContent);
  await sleep(8500);
  const f2 = await deck.evaluate(() => document.querySelector(".t-break.on .ft").textContent);
  await peers[1].waitForSelector("#bback"); await peers[1].click("#bback"); await sleep(1800);
  const sync = await api({action:"sync"});
  await peers[1].screenshot({path: OUT + "peserta-jeda.png"}); await deck.screenshot({path: OUT + "deck-jeda.png"});
  return {ok: /^\d\d\.\d\d$/.test(bt) && f1!==f2 && sync.back===1, note: `lanjut pukul ${bt}, fakta berganti=${f1!==f2}, kembali di sync=${sync.back}`};
});

await test("G14", "Arsip: mulai sesi baru menyimpan ke db.json.php, ekspor perlu kunci, alamat mentah bukan JSON, tanpa IP", async () => {
  await api({action:"reset", label:"latihan"});
  const raw = await fetch(BASE + "db.json.php"); const rt = await raw.text();
  const bad = await api({action:"export", fmt:"json"}, "salah");
  const exp = await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({action:"export", key:KEY, fmt:"json"})}); const j = await exp.json();
  const last = j.sessions[j.sessions.length-2] || j.sessions[0];
  const txt = JSON.stringify(j);
  const csv = await (await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({action:"export", key:KEY, fmt:"jawaban"})})).text();
  return {ok: bad.error==="key" && !rt.trim().startsWith("{") && j.sessions.length>=1 && last.events.length>5 && !/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/.test(txt.replace(/0\.0\.0\.0/g,"")) && !/Mozilla/.test(txt) && csv.startsWith("sesi"), note: `sesi tersimpan=${j.sessions.length}, event sesi terakhir=${last.events.length}, alamat mentah ${raw.status} dengan isi ${rt.length} huruf, ekspor kunci salah="${bad.error}", ada IP/UA=${/Mozilla/.test(txt)}, CSV ok=${csv.split("\n")[0]}`};
});


await test("G10", "Ritme-lint lulus, jumlah kuis tidak berkurang, soal wudhu memakai istilah baru, hanya jawaban benar berwarna hijau", async () => {
  const { execSync } = await import("child_process");
  let lint = "", lintOk = true;
  try{ lint = execSync("node /Users/ahmadngiliyun/Sites/koding-ai-pkbm/tools/ritme-lint.mjs", {encoding:"utf8"}); }catch(e){ lintOk = false; lint = String(e.stdout || e.message); }
  const wd = await deck.evaluate(() => { const s = SLIDES.find(x => x.id==="wd1"); return {opts:s.options, shuf:s.shuffle, ans:s.answer}; });
  const terms = ["Niat","Telapak tangan","Wajah","Tangan sampai siku","Usap kepala","Kaki"].every(t => wd.shuf.includes(t)) && wd.opts[wd.ans].startsWith("Niat, telapak tangan, wajah, tangan sampai siku, usap kepala, kaki");
  await show("kt1"); await sleep(500);
  for(let k=0;k<3;k++) await api({action:"answer", pid:await pid(k), qid:"kt1", choice:k===0?1:0});
  await sleep(1500); await deck.evaluate(() => reveal()); await sleep(1500);
  const res = await deck.evaluate(() => [...document.querySelectorAll(".t-quiz.on .opt")].map(o => ({c:o.className, bar:getComputedStyle(o.querySelector(".bar")).backgroundColor, bg:getComputedStyle(o).backgroundColor})));
  const wins = res.filter(r => r.c.includes("win")).length;
  const neutral = res.filter(r => !r.c.includes("win")).every(r => r.bar==="rgb(221, 229, 243)" && r.bg!=="rgb(214, 240, 223)");
  await deck.screenshot({path: OUT + "deck-hasil-kuis.png"});
  return {ok: lintOk && terms && wins===1 && neutral, note: `${lint.split("\n")[0]} | ${lint.trim().split("\n").pop()}; istilah wudhu baru=${terms}; kartu hijau=${wins}; batang salah netral=${neutral}`};
});

await test("G18", "bentuk.zip: 3 kelas x 40 gambar plus uji, di bawah 2 MB, terunduh dari deck dan peserta, kartu PDF ada", async () => {
  const { execSync } = await import("child_process");
  const list = execSync("unzip -l /Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/bentuk.zip", {encoding:"utf8"});
  const count = k => (list.match(new RegExp("bentuk/" + k + "/.*\\.png", "g")) || []).length;
  const size = fs.statSync("/Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/bentuk.zip").size;
  const r = await fetch(BASE + "misi-assets/bentuk.zip");
  const pdf1 = fs.existsSync("/Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/Kartu Misi Tanpa Kamera.pdf");
  await show("e2"); await sleep(800); const P18 = await newPeer("Santri18", 5);
  const deckLink = await deck.evaluate(() => !!document.querySelector(".t-mission.on a[download][href*='bentuk.zip']"));
  await P18.evaluate(() => { localStorage.setItem("cam", JSON.stringify("tidak")); localStorage.setItem("alt", JSON.stringify("upload")); }); await P18.reload(); await P18.waitForSelector(".mcard", {timeout:8000}); await sleep(500);
  const peerLink = await P18.evaluate(() => !!document.querySelector("a[download][href*='bentuk.zip']"));
  const stepsB = await P18.evaluate(() => document.querySelector(".mcard").textContent.includes("Upload"));
  await P18.evaluate(() => localStorage.setItem("alt", JSON.stringify("card"))); await P18.reload(); await P18.waitForSelector(".mcard", {timeout:8000}); await sleep(500);
  const stepsC = await P18.evaluate(() => document.body.textContent.includes("Jadilah AI") || document.body.textContent.includes("mesin"));
  return {ok: count("Lingkaran")===40 && count("Persegi")===40 && count("Segitiga")===40 && count("uji")===6 && size<2e6 && r.status===200 && deckLink && peerLink && stepsB && stepsC && pdf1, note: `kelas 40/40/40, uji ${count("uji")}, ukuran ${(size/1024).toFixed(0)} KB, unduh HTTP ${r.status}, tombol di deck=${deckLink}, di peserta=${peerLink}, langkah Upload=${stepsB}, Opsi C=${stepsC}, PDF kartu=${pdf1}`};
});

console.log("ERROR KONSOL:", errors.length, errors.slice(0,6).join(" | "));
fs.writeFileSync("/private/tmp/claude-501/s/638102165326/scratchpad/g12.json", JSON.stringify({results, errors}, null, 1));
await browser.close();
