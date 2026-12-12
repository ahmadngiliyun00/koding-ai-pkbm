import { chromium } from "playwright";
import fs from "fs";
const BASE = "http://127.0.0.1:8099/", KEY = "edc275c6c2";
const OUT = "/private/tmp/claude-501/s/638102165326/scratchpad/kf/";
fs.rmSync(OUT,{recursive:true,force:true}); fs.mkdirSync(OUT,{recursive:true});
const EXE = process.env.HOME + "/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const browser = await chromium.launch({executablePath: EXE});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errors = [];
async function run(name, url, vw, vh, preset, times, mobile){
  const ctx = await browser.newContext({viewport:{width:vw,height:vh}, isMobile:!!mobile, hasTouch:!!mobile});
  const p = await ctx.newPage();
  p.on("console", m => { if(m.type()==="error") errors.push(name+": "+m.text()); });
  p.on("pageerror", e => errors.push(name+" pageerror: "+e.message));
  await p.goto(BASE+url); await sleep(1200);
  if(url.startsWith("deck")){ await p.evaluate(()=>{ const l=document.getElementById("login"); if(l) l.hidden=true; }); }
  const t0 = Date.now();
  await p.evaluate(n => { window.__t0 = performance.now(); (typeof konfeti==="function") ? konfeti(n) : KF.mainkan(n); }, preset);
  for(const t of times){
    const wait = t*1000 - (Date.now()-t0); if(wait>0) await sleep(wait);
    const real = ((Date.now()-t0)/1000).toFixed(2);
    await p.screenshot({path:`${OUT}${name}_${String(t).replace('.','_')}.png`});
    fs.appendFileSync(OUT+"log.txt", `${name} ${t} ${real}\n`);
  }
  await ctx.close();
}
const mode = process.argv[2] || "all";
if(mode==="all"||mode==="besar"){
  await run("besar1920","deck.html",1920,1080,"besar",[0.3,0.55,0.8,1.5,3,4.5,6,7.5,9,11]);
  await run("besar1440","deck.html",1440,900,"besar",[0.3,1.5,3,4.5,9]);
}
if(mode==="all"||mode==="sedang") await run("sedang1920","deck.html",1920,1080,"sedang",[0.3,0.9,1.5,2.2,3,4,7]);
if(mode==="all"||mode==="kecil") await run("kecil390","index.html",390,844,"kecil",[0.2,0.5,0.9,1.4,2,5],true);
console.log("errors:", JSON.stringify(errors));
await browser.close();
