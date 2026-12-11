import { chromium } from "playwright";
import fs from "fs";
const BASE = "http://127.0.0.1:8099/", KEY = "edc275c6c2";
const OUT = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/laporan-visual/";
fs.rmSync(OUT, {recursive:true, force:true}); for (const d of ["deck","deck-1440","peserta","remote"]) fs.mkdirSync(OUT + d, {recursive:true});
const EXE = process.env.HOME + "/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const browser = await chromium.launch({executablePath: EXE});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = async b => (await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({key:KEY, ...b})})).json();
await api({action:"reset", label:"latihan"}); await api({action:"mode", mode:"hp"}); await api({action:"wipe", confirm:"HAPUS"});
const NAMES = ["Aisyah","Budi","Citra","Dimas","Eka","Fajar","Gita","Hana","Imam","Jihan","Kirana","Luthfi"];
const pids = [];
for(let i=0;i<12;i++){ const r = await api({action:"join", name:NAMES[i], group:(i%8)+1, dev:"r"+i, kind:i%3 ? "mobile":"desktop"}); pids.push(r.pid); }
const ctx = await browser.newContext({viewport:{width:1920,height:1080}});
const deck = await ctx.newPage();
await deck.goto(BASE + "deck.html"); await deck.fill("#hostkey", KEY); await deck.click("#enter"); await deck.waitForSelector("#login", {state:"hidden"});
await deck.addStyleTag({content:"#hint{display:none!important}"});
const slides = await deck.evaluate(() => SLIDES.map(s => ({id:s.id, type:s.type, title:s.title, dur:s.dur, q:s.q, options:s.options, answer:s.answer, prompt:s.prompt})));
const meta = [];
let n = 0;
const WORDS = ["pintar","robot","masa depan","keren","robot","pintar","robot","canggih","membantu","robot","sulit","seru"];
const QS = ["Apakah AI bisa marah?","Kenapa robot bisa salah?","Bagaimana cara belajar koding?"];
for(const s of slides){
  n++;
  const i = n-1;
  await deck.evaluate(i => show(i), i); await sleep(900);
  if(s.type==="quiz" || s.type==="poll"){
    for(let k=0;k<pids.length;k++) await api({action:"answer", pid:pids[k], qid:s.id, choice:(k%5===0 ? (s.options.length-1) : (s.type==="quiz" ? s.answer : k%s.options.length))});
    await sleep(1400);
    if(s.type==="quiz"){ await deck.evaluate(() => reveal()); await sleep(1500); }
  }else if(s.type==="word"){
    for(let k=0;k<12;k++) await api({action:"word", pid:pids[k], text:WORDS[k]});
    await api({action:"word", pid:pids[0], text:"cerdas"}); await sleep(1700);
  }else if(s.type==="mission" || s.type==="break"){
    await api({action:"cmd", cmd:"timer", cid:"r"+n}); await sleep(600);
    if(s.type==="mission"){ for(const k of [0,1,2]) await api({action:"mprog", pid:pids[k], stage:(await deck.evaluate(() => SLIDES[current].stage))}); }
    if(s.type==="break"){ for(const k of [0,1,2,3]) await api({action:"back", pid:pids[k]}); }
    await sleep(1600);
  }else if(s.type==="ask"){
    for(let k=0;k<3;k++) await api({action:"ask", pid:pids[k], text:QS[k]}); await sleep(1400);
  }else if(s.type==="pulse"){
    for(let k=0;k<12;k++) await api({action:"pulse", pid:pids[k], choice:k%4===0?1:0}); await sleep(1400);
  }else if(s.type==="feedback"){
    for(let k=0;k<12;k++) await api({action:"fb", pid:pids[k], rating:4+(k%2), text:k%4===0 ? "Seru sekali, mau lagi" : ""}); await sleep(1400);
  }else await sleep(500);
  const f = `deck-${String(n).padStart(2,"0")}-${s.id}.png`;
  await deck.screenshot({path: OUT + "deck/" + f});
  meta.push({n, ...s, file:"deck/"+f});
}
// 1440x900 untuk slide bermasalah dulu
const c2 = await browser.newContext({viewport:{width:1440,height:900}}); const d2 = await c2.newPage();
await d2.goto(BASE + "deck.html"); await d2.fill("#hostkey", KEY); await d2.click("#enter"); await d2.waitForSelector("#login", {state:"hidden"});
await d2.addStyleTag({content:"#hint{display:none!important}"});
for(const id of ["b1","b2","wd1","jeda","e2","f0","f2","c6","w1"]){
  const i = slides.findIndex(s => s.id===id);
  await d2.evaluate(i => show(i), i); await sleep(900);
  if(id==="wd1") await d2.evaluate(() => reveal());
  await sleep(900);
  await d2.screenshot({path: OUT + `deck-1440/deck-1440-${String(i+1).padStart(2,"0")}-${id}.png`});
}
await c2.close();
// peserta HP
async function peer(name, group, w=390, h=844, mobile=true){
  const c = await browser.newContext({viewport:{width:w,height:h}, hasTouch:mobile, isMobile:mobile});
  const p = await c.newPage(); await p.goto(BASE);
  await p.waitForSelector("#namebox, #groups");
  if(await p.$("#namebox")){ await p.fill("#namebox", name); await p.click(`#groups .btn[data-g="${group}"]`); await p.click("button:has-text('Gabung')"); }
  else await p.click(`#groups .btn[data-g="${group}"]`);
  await p.waitForFunction(() => localStorage.getItem("peserta")); await sleep(900);
  return p;
}
const shot = async (p, name) => p.screenshot({path: OUT + "peserta/" + name + ".png"});
const idx = id => slides.findIndex(s => s.id===id);
const go = async id => { await deck.evaluate(i => show(i), idx(id)); await sleep(1500); };
// layar gabung sebelum masuk
{ const c = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, isMobile:true}); const p = await c.newPage(); await p.goto(BASE); await sleep(1500); await shot(p, "01-gabung"); await c.close(); }
const P = await peer("Santri Uji", 4);
await go("po1"); await shot(P, "02-polling");
await api({action:"reset", label:"latihan"}); // sesi segar untuk kuis
const Q = await peer("Santri Uji", 4); const Q2 = await peer("Santri Dua", 5);
await go("ai2"); await shot(Q, "03-kuis-sebelum");
await Q.click(".opt.a"); await Q2.click(".opt.b"); await sleep(1500); await shot(Q, "04-kuis-terkirim");
await deck.evaluate(() => reveal()); await sleep(2200); await shot(Q, "05-kuis-benar"); await shot(Q2, "06-kuis-salah-pilihanmu");
await go("w1");
await Q.fill("input", "robot"); await Q.getByRole("button", {name:/Kirim/}).click(); await sleep(600);
await Q2.fill("input", "ROBOT"); await Q2.getByRole("button", {name:/Kirim/}).click(); await sleep(600);
await Q.fill("input", "pintar"); await Q.getByRole("button", {name:/Kirim/}).click(); await sleep(2200);
await shot(Q, "07-kata-sendiri-dan-teman"); await shot(Q2, "08-kata-peserta-lain");
await go("e2"); await api({action:"cmd", cmd:"timer", cid:"rp1"}); await sleep(1500);
await shot(Q, "09-misi-pilih-webcam"); 
await Q.evaluate(() => localStorage.setItem("cam", JSON.stringify("ya"))); await Q.reload(); await sleep(2000); await shot(Q, "10-misi-webcam-ya");
await Q.evaluate(() => localStorage.setItem("cam", JSON.stringify("tidak"))); await Q.reload(); await sleep(2000); await shot(Q, "11-misi-webcam-tidak-foto");
await Q.evaluate(() => { localStorage.setItem("alt", JSON.stringify("card")); }); await Q.reload(); await sleep(2000); await shot(Q, "12-misi-tanpa-perangkat");
await go("f2"); await api({action:"cmd", cmd:"timer", cid:"rp2"}); await sleep(1500); await shot(Q, "13-misi-scratch-tahap-2");
await go("jeda"); await api({action:"cmd", cmd:"timer", cid:"rp3"}); await sleep(1500); await shot(Q, "14-jeda");
await go("fb"); await Q.click(".stars button:nth-child(5)"); await Q.fill("input", "Seru sekali, terima kasih Mas Ilyun"); await sleep(300); await shot(Q, "15-umpan-balik");
await go("winner"); await sleep(1200); await shot(Q, "16-juara-konfeti");
await go("ask"); await sleep(800); await shot(Q, "17-tanya");
// ukuran kecil dan besar
for(const [w,h] of [[360,640],[412,915]]){ const c = await browser.newContext({viewport:{width:w,height:h}, hasTouch:true, isMobile:true}); const p = await c.newPage(); await p.goto(BASE); await sleep(1200); await p.fill("#namebox", "Kecil" + w); await p.click('#groups .btn[data-g="6"]'); await p.click("button:has-text('Gabung')"); await sleep(1200); await go("ai1"); await sleep(800); await shot(p, `18-kuis-${w}x${h}`); await c.close(); }
// laptop kelompok 1366x768
await api({action:"reset", label:"latihan"}); await api({action:"mode", mode:"laptop"}); await sleep(1500);
{ const c = await browser.newContext({viewport:{width:1366,height:768}}); const p = await c.newPage(); await p.goto(BASE); await sleep(1500); await shot(p, "19-laptop-pilih-kelompok"); await p.click('#groups .btn[data-g="2"]'); await sleep(1500); await go("ai3"); await sleep(1200); await shot(p, "20-laptop-kuis"); await c.close(); }
await deck.evaluate(i => show(i), idx("join")); await sleep(1500); await deck.screenshot({path: OUT + "deck/deck-03-join-mode-laptop.png"});
await api({action:"mode", mode:"hp"});
// remote
const rc = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, isMobile:true}); const R = await rc.newPage();
await R.goto(BASE + "remote.html"); await R.fill("#key", KEY); await R.waitForFunction(() => document.getElementById("conn").textContent.includes("Tersambung"));
await sleep(1500);
await deck.evaluate(i => show(i), idx("ai2")); await sleep(1500);
const rs = async name => R.screenshot({path: OUT + "remote/" + name + ".png"});
await rs("01-kontrol-kuis");
await R.evaluate(() => window.scrollTo(0, 600)); await sleep(300); await rs("02-kontrol-bawah-sesi-dan-data");
await R.evaluate(() => window.scrollTo(0, 0));
await R.click('[data-tab="q"]'); await sleep(500); await rs("03-tab-tanya");
await R.click('[data-tab="pl"]'); await sleep(800); await rs("04-tab-peserta-manual");
await R.click('[data-tab="rb"]'); await sleep(500); await rs("05-tab-robot");
await R.click('[data-tab="ctl"]'); await api({action:"cfg", mute:true, bg:false}); await sleep(1800); await rs("06-saklar-suara-dan-latar-mati"); await api({action:"cfg", mute:false, bg:true});
await deck.evaluate(i => show(i), idx("w1")); await sleep(1800); await R.click('[data-tab="ctl"]'); await rs("07-kontrol-kata");
await deck.evaluate(i => show(i), idx("f1")); await sleep(1800); await R.click('[data-tab="pl"]'); await sleep(500); await rs("08-peserta-misi");
fs.writeFileSync(OUT + "meta.json", JSON.stringify(meta, null, 1));
await browser.close();
console.log("selesai", meta.length, "slide");
