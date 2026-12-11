import { chromium } from "playwright";
import fs from "fs";
const BASE = "http://127.0.0.1:8099/", KEY = "edc275c6c2";
const OUT = "/private/tmp/claude-501/s/638102165326/scratchpad/shots4/";
fs.rmSync(OUT, {recursive:true, force:true}); fs.mkdirSync(OUT, {recursive:true});
const EXE = process.env.HOME + "/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const browser = await chromium.launch({executablePath: EXE});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = async (body) => (await fetch(BASE + "api.php", {method:"POST", body:JSON.stringify({key:KEY, ...body})})).json();
const sizes = process.argv[2] ? process.argv[2].split(",").map(x=>x.split("x").map(Number)) : [[1280,720],[1366,768],[1440,900],[1512,982],[1920,1080]];
const shotSizes = new Set(["1920x1080","1440x900"]);
await api({action:"reset"}); await api({action:"mode", mode:"hp"});
const problems = []; const errors = [];
for(const [w,h] of sizes){
  const ctx = await browser.newContext({viewport:{width:w,height:h}});
  const p = await ctx.newPage();
  p.on("console", m => { if(m.type()==="error") errors.push(`${w}x${h}: ${m.text()}`); });
  p.on("pageerror", e => errors.push(`${w}x${h} pageerror: ${e.message}`));
  await p.goto(BASE + "deck.html"); await p.fill("#hostkey", KEY); await p.click("#enter"); await p.waitForSelector("#login", {state:"hidden"});
  const n = await p.evaluate(() => SLIDES.length);
  // header menempel
  const top = await p.evaluate(() => { const r = document.querySelector("#top").getBoundingClientRect(); return [r.top, r.left, r.width, innerWidth]; });
  if(top[0]!==0 || Math.abs(top[2]-top[3])>1) problems.push(`${w}x${h}: header top=${top[0]} lebar=${top[2]}/${top[3]}`);
  for(let i=0;i<n;i++){
    await p.evaluate(i => show(i), i); await sleep(120);
    if(i>=0){ // keadaan informatif
      await p.evaluate(() => { const d = SLIDES[current]; if(d.type==="quiz") { const s = slides[current]; restoreReveal(s); } });
    }
    const res = await p.evaluate(() => {
      const s = slides[current], d = SLIDES[current], out = [];
      const sr = s.getBoundingClientRect(), ctl = document.querySelector("#ctl").getBoundingClientRect();
      const vw = innerWidth, vh = innerHeight, topb = document.querySelector("#top").getBoundingClientRect().bottom;
      const txt = [...s.querySelectorAll("h1,h2,h3,p,span,li,b,small,code,button,a,.opt,.card,.pt,.cell,.timer,.blk,textarea,iframe,.scr>div")];
      for(const e of txt){
        const r = e.getBoundingClientRect();
        if(r.width===0 || r.height===0) continue;
        const cs = getComputedStyle(e); if(cs.display==="none" || cs.visibility==="hidden") continue;
        if(e.closest(".shown") === null && e.classList.contains("why")) continue;
        if(r.right>vw+1 || r.bottom>vh+1 || r.left<-1 || r.top<-1) out.push("keluar viewport: " + e.tagName + "." + e.className + " " + (e.textContent||"").slice(0,30));
        if(r.top < topb-1 && !e.closest("#top")) out.push("tertutup header: " + e.tagName + " " + (e.textContent||"").slice(0,24));
        // kontrol host tidak boleh beririsan dengan teks
        const hasText = e.children.length===0 && (e.textContent||"").trim().length>0;
        if(hasText){
          const ix = Math.min(r.right,ctl.right)-Math.max(r.left,ctl.left), iy = Math.min(r.bottom,ctl.bottom)-Math.max(r.top,ctl.top);
          if(ix>2 && iy>2) out.push("beririsan dengan kontrol: " + (e.textContent||"").slice(0,30));
        }
        if(e.scrollWidth>e.clientWidth+2 && cs.overflow!=="visible" && !["TEXTAREA","IFRAME"].includes(e.tagName) && !e.matches(".opt,.chips,.brow .nm,.wc")) out.push("scrollWidth>clientWidth: " + e.tagName + "." + e.className);
      }
      // elemen anak melewati batas kartu induk
      for(const c of s.querySelectorAll(".card,.pt,.opt")){
        const cr = c.getBoundingClientRect();
        for(const k of c.querySelectorAll("*")){
          const r = k.getBoundingClientRect(); if(r.width===0) continue;
          if(getComputedStyle(k).position==="absolute") continue;
          if(r.right>cr.right+2 || r.bottom>cr.bottom+2) { out.push("melewati kartu: " + k.tagName + " " + (k.textContent||"").slice(0,24)); break; }
        }
      }
      return out;
    });
    const id = await p.evaluate(() => SLIDES[current].id);
    for(const r of res) problems.push(`${w}x${h} #${String(i+1).padStart(2,"0")} ${id}: ${r}`);
    if(shotSizes.has(`${w}x${h}`)) await p.screenshot({path: OUT + `${w}x${h}-${String(i+1).padStart(2,"0")}-${id}.png`});
  }
  await ctx.close();
}
console.log(problems.join("\n") || "OVERFLOW-LINT: BERSIH");
console.log("error konsol:", errors.length, errors.slice(0,5).join(" | "));
await browser.close();
