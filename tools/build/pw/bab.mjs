import { chromium } from "playwright";
import fs from "fs";
const BASE="http://127.0.0.1:8099/", KEY="edc275c6c2";
const OUT="/private/tmp/claude-501/s/638102165326/scratchpad/kf/bab/"; fs.rmSync(OUT,{recursive:true,force:true}); fs.mkdirSync(OUT,{recursive:true});
const EXE=process.env.HOME+"/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const b=await chromium.launch({executablePath:EXE}); const errs=[]; const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ctx=await b.newContext({viewport:{width:1920,height:1080}}); const p=await ctx.newPage();
p.on("console",m=>{if(m.type()==="error")errs.push(m.text())}); p.on("pageerror",e=>errs.push(e.message));
await p.goto(BASE+"deck.html"); await p.fill("#hostkey",KEY); await p.click("#enter"); await p.waitForSelector("#login",{state:"hidden"});
const go=async id=>{ await p.evaluate(id=>show(SLIDES.findIndex(s=>s.id===id)),id); await sleep(900); };
const res={};
for(const id of ["agenda","bab1","bab2","bab3","bab4","bab6","bab7","po1","c3"]){ await go(id); await p.screenshot({path:OUT+id+".png"});
  res[id]=await p.evaluate(()=>({chip:document.getElementById("bgchip").textContent, num:document.getElementById("num").textContent})); }
// total durasi dan banyak bab
res.info=await p.evaluate(()=>({bab:BAB.length, total:SLIDES.reduce((a,s)=>a+(s.dur||0),0), segs:document.querySelectorAll("#prog i").length, dur:[...Array(8).keys()].map(bagianDur)}));
// chip berubah tepat di slide pertama tiap bagian
res.chipOK=await p.evaluate(()=>{ const bad=[]; for(let i=0;i<SLIDES.length;i++){ show(i); const exp=bagianInfo(i); const t=document.getElementById("bgchip").textContent; const want=exp.n===0?"Pembuka":"Bagian "+exp.n+": "+exp.nama; if(t!==want) bad.push(i); if(SLIDES[i].type==="bab" && exp.n!==SLIDES[i].bagian.n) bad.push("bab"+i);} return bad; });
console.log(JSON.stringify(res,null,1)); console.log("errs",JSON.stringify(errs));
await b.close();
