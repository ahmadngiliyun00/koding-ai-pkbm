import { chromium } from "playwright";
const EXE = process.env.HOME + "/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const b = await chromium.launch({executablePath: EXE}); const errs=[];
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
p.on("console",m=>{ if(m.type()==="error") errs.push(m.text()); }); p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://127.0.0.1:8099/deck.html?konfeti=besar"); await new Promise(r=>setTimeout(r,1500));
// picu ulang saat berjalan: tiga kali beruntun
for(let i=0;i<3;i++){ await p.evaluate(()=>konfeti("besar")); await new Promise(r=>setTimeout(r,700)); }
await p.keyboard.press("k"); await new Promise(r=>setTimeout(r,300)); await p.keyboard.press("Shift+K");
const t0=Date.now(); await new Promise(r=>setTimeout(r,5200));
const ok = await p.evaluate(()=>document.getElementById("cfx").style.opacity);
// interaksi tetap jalan saat konfeti
await p.evaluate(()=>konfeti("besar")); const c0 = await p.evaluate(()=>current); await p.evaluate(()=>command("next")); const c1 = await p.evaluate(()=>current);
await new Promise(r=>setTimeout(r,9500));
const op = await p.evaluate(()=>document.getElementById("cfx").style.opacity);
console.log(JSON.stringify({errs, navBerjalan:c1===c0+1, opacitySelesai:op}));
await b.close();
