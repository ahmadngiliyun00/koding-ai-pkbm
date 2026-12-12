INDEX_CSS = r"""
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html{min-height:100%}
body{min-height:100vh;min-height:100dvh;color:var(--text);font-family:var(--body);font-size:18px;display:flex;flex-direction:column;touch-action:manipulation;background-attachment:fixed;padding-bottom:calc(84px + env(safe-area-inset-bottom))}
header{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top));background:var(--surface);border-bottom:2px solid var(--line)}
header .who{display:flex;align-items:center;gap:10px;min-width:0}
header .nm{display:flex;flex-direction:column;min-width:0;line-height:1.2}
header .nm b{font-weight:700;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header .nm small.bgn{color:var(--blue);font-weight:700}
#bgban{position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 64px);z-index:60;background:var(--navy);color:#fff;border-radius:16px;padding:12px 16px;font:700 18px var(--body);text-align:center;box-shadow:0 6px 20px rgba(11,27,58,.25);opacity:0;transform:translateY(-12px);transition:opacity .3s,transform .3s;pointer-events:none}
#bgban.on{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){#bgban{transition:none}}
header .nm small{color:var(--dim);font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#score{font:800 22px var(--head);color:var(--navy);display:flex;gap:6px;align-items:center}
#score .ic{color:var(--orange-t)}
#banner{position:sticky;top:60px;z-index:4;display:none;align-items:center;gap:10px;margin:8px 12px 0;padding:12px 16px;border-radius:var(--r);background:var(--navy);color:#fff;font-weight:700;font-size:18px;line-height:1.3;animation:drop .35s ease}
#banner.on{display:flex}
#banner .ic{font-size:24px;color:var(--orange)}
@keyframes drop{from{transform:translateY(-12px);opacity:0}}
main{flex:1;width:100%;max-width:720px;margin:0 auto;padding:18px 14px;display:flex;flex-direction:column;gap:14px;justify-content:center}
h2{font:800 26px/1.15 var(--head);letter-spacing:-.015em;text-align:center}
p{color:var(--dim);text-align:center;line-height:1.45}
input,textarea{font:600 20px var(--body);padding:13px 18px;min-height:56px;border-radius:999px;border:2px solid var(--line);background:var(--surface);color:var(--text);text-align:center;width:100%;outline:none}
input:focus{border-color:var(--green)}
label.f{font-weight:700;font-size:16px;color:var(--dim);text-align:left;display:block;margin-bottom:6px}
.btn{font-size:20px;padding:14px 24px;min-height:56px}
.btn[disabled]{opacity:.45}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.grid .btn{font-size:18px;padding:10px 8px;min-height:52px;position:relative}
.grid .btn.on{background:var(--navy);color:#fff;border-color:var(--navy)}
.grid .btn.used{border-style:dashed;color:var(--dim)}
.grid .btn small{font-size:12px;font-weight:600;display:block;line-height:1}
.opt{display:flex;align-items:center;gap:12px;width:100%;min-height:68px;text-align:left;font:600 19px/1.25 var(--body);color:var(--text);background:var(--surface);border:3px solid var(--line);border-radius:var(--r);padding:8px 14px 8px 8px;cursor:pointer;transition:opacity .2s,transform .12s,border-color .2s}
.opt:active{transform:scale(.98)}
.opt b{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;font:800 26px var(--head);color:#fff;flex:none}
.opt.a b{background:var(--green)}.opt.b b{background:var(--orange);color:var(--navy)}.opt.c b{background:var(--blue)}
.opt .t{flex:1;min-width:0}
.opt .tag{font:700 13px var(--body);background:var(--navy);color:#fff;border-radius:999px;padding:3px 10px;flex:none;display:none}
.opt .ck,.opt .xk{display:none;width:34px;height:34px;padding:6px;border-radius:50%;stroke-width:3;flex:none}
.opt .ck{background:var(--green);color:#fff}
.opt .xk{background:#fff;color:var(--text);border:2px solid var(--dim);stroke-width:3.5}
.opt.pick{border-color:var(--navy)}
.opt.pick .tag{display:inline-block}
.opt.dim{opacity:.88}
.opt.win{border-color:var(--navy);border-width:5px;opacity:1}
.opt.win .ck{display:block}
.opt.lose .xk{display:block}
.opt[disabled]{cursor:default}
.note{display:flex;align-items:center;justify-content:center;gap:10px;font:800 21px/1.2 var(--head);min-height:48px;text-align:center}
.note.ok{color:var(--green)}
.note .ic{font-size:26px}
.qcard{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:16px;box-shadow:0 3px 0 var(--line)}
.qcard h2{font-size:22px}
.tbar{height:10px;border-radius:99px;background:var(--line);overflow:hidden;display:none}
.tbar.on{display:block}
.tbar i{display:block;height:100%;width:100%;background:var(--green);transform-origin:left;transition:width .9s linear}
.tbar.low i{background:var(--orange)}
#react{position:fixed;left:0;right:0;bottom:0;display:flex;gap:8px;justify-content:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:var(--surface);border-top:2px solid var(--line);z-index:5}
#react button{width:56px;height:56px;border-radius:50%;border:2px solid var(--line);background:var(--bg);color:var(--text);font-size:26px;display:grid;place-items:center;cursor:pointer;transition:transform .12s,background .15s}
#react button:active{transform:scale(.88);background:var(--tint-g)}
#react button.cool{opacity:.45}
#react[hidden]{display:none}
.err{color:#9A3412;min-height:24px;font-weight:700;text-align:center}
.pop{animation:pop .4s cubic-bezier(.2,1.4,.4,1)}
@keyframes pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
.waiting{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
.waiting .big{width:92px;height:92px;border-radius:28px;display:grid;place-items:center;font-size:50px;background:var(--tint-g);color:var(--green)}
.qlist{display:flex;flex-direction:column;gap:8px}
.qi{display:flex;align-items:center;gap:10px;background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:8px 8px 8px 14px;text-align:left;font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.qi span{flex:1}
.qi small{display:block;color:var(--dim);font-size:13px;font-weight:600}
.qi button{display:flex;align-items:center;gap:6px;min-height:48px;min-width:64px;justify-content:center;border-radius:999px;border:2px solid var(--navy);background:#fff;font:700 16px var(--body);color:var(--text);cursor:pointer}
.qi button.voted{background:var(--tint-g);border-color:var(--green)}
.status{font-size:13px;color:var(--dim);text-align:center;min-height:18px}

.sndb{width:48px;height:48px;border-radius:50%;border:2px solid var(--line);background:var(--bg);color:var(--text);font-size:22px;display:grid;place-items:center;cursor:pointer;flex:none}
.sndb.on{background:var(--tint-g);border-color:var(--green)}
#react button{flex-direction:column;gap:0}
#react{gap:6px}
#react button{flex:1;max-width:68px;min-width:0;height:66px;border-radius:18px;font-size:24px;padding:4px 0 0}
#react button small{font:700 10px/1.1 var(--body);color:var(--dim);letter-spacing:-.01em}
.sec{display:flex;flex-direction:column;gap:8px}
.sec h3{font:800 17px var(--head);text-align:left;color:var(--text)}
.wchips{display:flex;flex-wrap:wrap;gap:8px}
.wchip{display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:2px solid var(--line);border-radius:999px;padding:4px 6px 4px 14px;font-weight:700;overflow-wrap:anywhere}
.wchip.mine{border-color:var(--green);background:var(--tint-g);padding-right:14px}
.wchip i{font-style:normal;font:800 13px var(--head);background:var(--navy);color:#fff;border-radius:99px;min-width:22px;height:22px;line-height:22px;text-align:center}
.wchip button{min-height:44px;min-width:44px;border-radius:99px;border:2px solid var(--navy);background:#fff;font:700 14px var(--body);color:var(--text);padding:0 12px;cursor:pointer}
.wchip button[disabled]{background:var(--tint-g);border-color:var(--green);opacity:.9}
.mcard{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:0 3px 0 var(--line);display:flex;flex-direction:column;gap:10px;text-align:left}
.mcard h3{font:800 20px/1.2 var(--head)}
.msteps{display:flex;flex-direction:column;gap:8px}
.mstep{display:flex;gap:10px;align-items:flex-start;line-height:1.45;font-size:17px;min-height:48px;padding:6px 8px;border-radius:14px;border:2px solid var(--line);cursor:pointer;background:var(--bg)}
.mstep input{width:26px;min-height:26px;height:26px;flex:none;margin-top:2px;accent-color:#15803D}
.mstep.done{background:var(--tint-g);border-color:var(--green)}
.mtimer{font:800 40px var(--head);text-align:center;color:var(--navy)}
.mtimer.run{color:var(--green)}.mtimer.done{color:var(--orange-t)}
.seg2{display:flex;border:2px solid var(--navy);border-radius:999px;overflow:hidden}
.seg2 button{flex:1;min-height:48px;border:0;background:#fff;font:700 15px/1.15 var(--body);padding:0 6px;color:var(--text);cursor:pointer}
.seg2 button.on{background:var(--navy);color:#fff}
.stars{display:flex;gap:6px;justify-content:center}
.stars button{width:56px;height:56px;border-radius:50%;border:2px solid var(--line);background:#fff;font-size:30px;color:var(--orange);display:grid;place-items:center;cursor:pointer}
.stars button.on{background:var(--tint-o);border-color:var(--orange)}
.stars button.on .ic{fill:var(--orange)}
.bigring{position:relative;width:200px;height:200px;margin:0 auto;display:grid;place-items:center}
.bigring svg{position:absolute;inset:0;transform:rotate(-90deg)}
.bigring circle{fill:none;stroke-width:10}
.bigring .rb{stroke:var(--line)}.bigring .rf{stroke:var(--green);stroke-linecap:round;stroke-dasharray:565;transition:stroke-dashoffset .3s linear}
.bigring .mtimer{font-size:42px;position:relative}
.rankbox{font:800 34px var(--head);text-align:center}
@media (min-width:600px){
  body{font-size:20px}
  h2{font-size:34px}
  .qcard h2{font-size:30px}
  .opt{min-height:84px;font-size:24px;padding:10px 18px 10px 10px}
  .opt b{width:60px;height:60px;font-size:32px}
  .grid{grid-template-columns:repeat(4,1fr)}
  .btn{font-size:22px}
}
"""

INDEX_BODY = """
<header><div class="who"><span class="logo">N</span><div class="nm"><b id="who">Mas Ilyun | Informatika UIM</b><small id="sub">Ikut kuis bersama kami</small><small id="bgn" class="bgn"></small></div></div><span id="score"></span><button class="sndb" id="snd" aria-label="Suara" title="Suara">{{i:volume-x}}</button></header>
<div id="banner" role="status"></div>
<main id="app"></main>
<div class="status" id="status"></div>
<div id="react" hidden></div>
<script src="vendor/confetti.browser.min.js"></script>
<script src="vendor/konfeti-preset.js"></script>
"""

INDEX_JS = r"""
const app = document.getElementById("app"), react = document.getElementById("react"), $ = id => document.getElementById(id);
const IC = (n, cls) => `<svg class="${cls ? "ic " + cls : "ic"}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const buzz = () => { try{ navigator.vibrate(15); }catch(e){} };
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
const cfEl = document.createElement("canvas");
cfEl.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50";
cfEl.setAttribute("aria-hidden", "true");
document.body.append(cfEl);
const KF = (typeof buatKonfeti==="function") ? buatKonfeti(cfEl, "hp") : null;
function burst(){ if(KF) KF.mainkan("kecil"); }
{ const kq = new URLSearchParams(location.search).get("konfeti"); if(kq) setTimeout(()=>{ if(KF) KF.mainkan(kq); }, 800); }
let AC = null, sfx = false;
function ting(freqs){
  if(!sfx) return;
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if(AC.state==="suspended") AC.resume();
    (freqs || [1175]).forEach((f,i)=>{
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i*.11;
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t+.01); g.gain.exponentialRampToValueAtTime(.001, t+.6);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+.65);
    });
  }catch(e){}
}
const celebrated = new Set();
let me = store.get("peserta") || {};
let dev = store.get("dev");
if(!dev){ dev = "d" + Math.random().toString(36).slice(2, 12); store.set("dev", dev); }
let tmRecv = 0, prevRank = 0;
let S = null, screenKey = "", upd = null, pending = store.get("pending"), failCount = 0, skew = 0;

async function api(body){
  const r = await fetch("api.php", {method:"POST", body:JSON.stringify(body)});
  const data = await r.json();
  if(!r.ok) throw new Error(data.error);
  return data;
}
function el(tag, text, cls){
  const e = document.createElement(tag);
  if(text) e.textContent = text;
  if(cls) e.className = cls;
  return e;
}
function withIcon(tag, name, text, cls){
  const e = el(tag, "", cls);
  e.insertAdjacentHTML("afterbegin", IC(name));
  e.append(document.createTextNode(text));
  return e;
}
function countTo(node, to){
  const from = Number(node.dataset.v || 0);
  node.dataset.v = to;
  if(calm || from===to){ node.textContent = to; return; }
  const t0 = performance.now();
  (function step(t){
    const k = Math.min(1, (t-t0)/800), e = 1 - Math.pow(1-k, 3);
    node.textContent = Math.round(from + (to-from)*e);
    if(k<1) requestAnimationFrame(step);
  })(t0);
}
function screen(key, build, update){
  if(key!==screenKey){
    screenKey = key;
    app.replaceChildren(...build());
    upd = update;
  }
  if(upd) upd(S);
}

/* ---------- gabung ---------- */
function joinScreen(s){
  react.hidden = true;
  $("score").replaceChildren();
  $("who").textContent = "Mas Ilyun | Informatika UIM";
  $("sub").textContent = "Ikut kuis bersama kami";
  const usedKey = (s.used || []).join(",");
  screen("join|" + s.mode, ()=>{
    let group = 0;
    const error = el("p", "", "err");
    const head = el("span", "", "badge"); head.innerHTML = '<i class="dot"></i>Assalamu\'alaikum, selamat datang';
    head.style.alignSelf = "center";
    const input = el("input"); input.maxLength = 20; input.placeholder = "Nama panggilan"; input.autocomplete = "off"; input.id = "namebox";
    const grid = el("div", "", "grid"); grid.id = "groups";
    const go = withIcon("button", "send", "Gabung", "btn");
    const doJoin = async ()=>{
      error.textContent = "";
      try{
        me = await api({action:"join", name:input.value, group, dev, kind: matchMedia("(pointer:coarse)").matches ? "mobile" : "desktop"});
        store.set("peserta", me); screenKey = ""; poll(true);
      }catch(e){ error.textContent = e.message; }
    };
    for(let i=1;i<=8;i++){
      const b = el("button", "", "btn alt"); b.dataset.g = i; b.append("Kelompok " + i);
      b.onclick = ()=>{
        buzz(); group = i;
        grid.querySelectorAll(".btn").forEach(x=>x.classList.toggle("on", x===b));
        error.textContent = "";
        if(S.mode==="laptop") doJoin();
      };
      grid.append(b);
    }
    if(s.mode==="laptop"){
      return [head, el("h2", "Pilih kelompokmu"), el("p", "Satu laptop untuk satu kelompok. Sesi " + s.code + ". Satu kelompok hanya boleh satu perangkat."), grid, error];
    }
    go.onclick = doJoin;
    const lab = el("label", "Nama panggilan", "f"); lab.htmlFor = "namebox";
    return [head, el("h2", "Ayo bergabung"), lab, input, el("p", "Pilih kelompokmu:"), grid, go, error, el("p", "Jangan pakai nama lengkap ya.")].filter(Boolean);
  }, s2=>{
    document.querySelectorAll("#groups .btn").forEach(b=>{
      const used = (s2.used || []).includes(Number(b.dataset.g));
      b.classList.toggle("used", s2.mode==="laptop" ? used : false);
    });
  });
}

/* ---------- layar interaksi ---------- */
function timeLeft(s){ return s.deadline ? s.deadline - (Date.now()/1000 + skew) : 0; }
function quizScreen(s){
  const sl = s.slide, isQuiz = sl.type==="quiz";
  screen(sl.type + "|" + sl.qid, ()=>{
    const q = el("div", "", "qcard"); q.append(el("h2", sl.q));
    const tbar = el("div", "", "tbar"); tbar.innerHTML = "<i></i>";
    const nodes = [q, tbar];
    sl.options.forEach((text,i)=>{
      const b = el("button", "", "opt " + "abc"[i]); b.dataset.i = i;
      b.append(el("b", "ABC"[i]), el("span", text, "t"), el("span", "Pilihanmu", "tag"));
      b.insertAdjacentHTML("beforeend", IC("check","ck") + IC("x","xk"));
      b.onclick = ()=>choose(i);
      nodes.push(b);
    });
    nodes.push(el("div", "", "note"));
    return nodes;
  }, s2=>{
    const sl = s2.slide;
    const my = s2.choice !== null ? s2.choice : (pending ? (pending.qid===sl.qid ? pending.i : null) : null);
    const left = timeLeft(s2), over = (s2.deadline ? left<=0 : false), closed = s2.revealed || over || s2.locked;
    const bar = app.querySelector(".tbar");
    const total = Math.max(1, sl.seconds || 1);
    bar.classList.toggle("on", !!s2.deadline && !s2.revealed);
    bar.classList.toggle("low", left<=5);
    bar.firstChild.style.width = Math.max(0, Math.min(100, left/total*100)) + "%";
    app.querySelectorAll(".opt").forEach((b,i)=>{
      b.disabled = my!==null || closed;
      b.classList.toggle("pick", my===i);
      const correct = s2.revealed ? (isQuiz ? sl.answer===i : false) : false;
      b.classList.toggle("win", correct);
      b.classList.toggle("lose", s2.revealed ? (isQuiz ? (my===i ? sl.answer!==i : false) : false) : false);
      b.classList.toggle("dim", my!==null ? (my!==i ? !correct : false) : false);
    });
    const note = app.querySelector(".note");
    let node = null;
    if(s2.revealed && isQuiz && my===sl.answer && !celebrated.has("q" + sl.qid)){ celebrated.add("q" + sl.qid); burst(false); ting([784,1047]); buzz(); }
    if(s2.revealed && isQuiz){
      if(my===null) node = withIcon("div", "eye", "Kamu belum menjawab. Jawaban benar: " + "ABC"[sl.answer], "note");
      else node = my===sl.answer ? withIcon("div", "sparkles", "Benar! Masya Allah", "note ok") : withIcon("div", "heart", "Belum tepat, semangat! Jawaban benar: " + "ABC"[sl.answer], "note");
    }else if(my!==null){
      node = withIcon("div", "check", pending ? (s2.choice===null ? "Mengirim jawaban..." : "Jawaban terkirim. Lihat layar!") : "Jawaban terkirim. Lihat layar!", "note ok");
    }else if(s2.locked){ node = withIcon("div", "lock", "Jawaban dikunci oleh Mas Ilyun", "note"); }
    else if(over){ node = withIcon("div", "timer", "Waktu habis", "note"); }
    else node = el("div", isQuiz ? "Pilih satu jawaban" : "Pilih sesuai pendapatmu", "note");
    const k = node.className + "|" + node.textContent;
    if(note.dataset.k!==k){
      note.dataset.k = k; note.className = node.className + " pop"; note.replaceChildren(...node.childNodes);
    }
  });
}
function choose(i){
  buzz();
  pending = {qid:S.slide.qid, i};
  store.set("pending", pending);
  quizScreen(S);
  sendPending();
}
async function sendPending(){
  if(!pending) return;
  try{
    await api({action:"answer", pid:me.pid, qid:pending.qid, choice:pending.i});
    poll(true);
  }catch(e){ $("status").textContent = "Menyambung ulang, jawabanmu akan dikirim lagi"; }
}
function chipRow(items, build){ const b = el("div", "", "wchips"); items.forEach(i=>b.append(build(i))); return b; }
function wordScreen(s){
  const sl = s.slide;
  screen("word|" + sl.prompt, ()=>{
    const input = el("input"); input.maxLength = 24; input.placeholder = "Ketik satu kata"; input.autocomplete = "off";
    const note = el("p", "Maksimal 5 kata berbeda"); note.id = "wnote";
    const send = withIcon("button", "send", "Kirim", "btn");
    const doSend = async ()=>{
      if(!input.value.trim()) return;
      buzz();
      try{
        const r = await api({action:"word", pid:me.pid, text:input.value});
        input.value = "";
        note.textContent = r.held ? "Katamu ditahan sebentar untuk diperiksa Mas Ilyun." : "Terkirim, lihat layar!";
        poll(true);
      }catch(e){ note.textContent = e.message || "Belum terkirim, coba lagi."; }
    };
    send.onclick = doSend;
    input.addEventListener("keydown", e=>{ if(e.key==="Enter") doSend(); });
    const mine = el("div", "", "sec"); mine.id = "wmine";
    const fr = el("div", "", "sec"); fr.id = "wfr";
    return [el("h2", sl.prompt), input, send, note, mine, fr];
  }, s2=>{
    const m = $("wmine"), f = $("wfr"), ms = JSON.stringify(s2.wmine), fs = JSON.stringify(s2.wfriends);
    if(m.dataset.sig!==ms){
      m.dataset.sig = ms;
      m.replaceChildren(el("h3", "Kata yang sudah kamu kirim"), (s2.wmine || []).length ? chipRow(s2.wmine, w=>{
        const c = el("span", "", "wchip mine"); c.append(document.createTextNode(w.text + (w.held ? " (diperiksa)" : ""))); if(w.n>1) c.append(el("i", w.n)); return c;
      }) : el("p", "Belum ada."));
    }
    if(f.dataset.sig!==fs){
      f.dataset.sig = fs;
      f.replaceChildren(el("h3", "Kata teman"), (s2.wfriends || []).length ? chipRow(s2.wfriends, w=>{
        const c = el("span", "", "wchip"); c.append(document.createTextNode(w.text), el("i", w.n));
        const b = el("button", w.agreed ? "Setuju" : "+1 Setuju"); b.disabled = w.agreed;
        b.onclick = async ()=>{ buzz(); b.disabled = true; try{ await api({action:"agree", pid:me.pid, key:w.key}); poll(true); }catch(e){} };
        c.append(b); return c;
      }) : el("p", "Belum ada kata dari teman."));
    }
  });
}
function askScreen(s){
  screen("ask", ()=>{
    const input = el("input"); input.maxLength = 140; input.placeholder = "Tulis pertanyaanmu"; input.autocomplete = "off";
    const note = el("p", "Maksimal 3 pertanyaan. Mas Ilyun akan memilih yang dijawab."); note.id = "anote";
    const send = withIcon("button", "send", "Kirim pertanyaan", "btn");
    send.onclick = async ()=>{
      if(!input.value.trim()) return;
      buzz();
      try{ await api({action:"ask", pid:me.pid, text:input.value}); input.value = ""; note.textContent = "Terkirim. Menunggu dipilih Mas Ilyun."; poll(true); }
      catch(e){ note.textContent = e.message; }
    };
    const list = el("div", "", "qlist"); list.id = "qlist";
    return [el("h2", "Punya pertanyaan?"), input, send, note, list];
  }, s2=>{
    const list = $("qlist"), sig = JSON.stringify(s2.questions);
    if(list.dataset.sig===sig) return;
    list.dataset.sig = sig;
    list.replaceChildren(...s2.questions.map(q=>{
      const row = el("div", "", "qi"), t = el("span", q.text);
      const meta = el("small", q.status==="new" ? "Pertanyaanmu menunggu dipilih" : (q.status==="done" ? "Sudah dijawab" : (q.status==="shown" ? "Sedang dijawab" : "")));
      if(meta.textContent) t.append(meta);
      row.append(t);
      if(q.status!=="new"){
        const b = el("button", ""); b.innerHTML = IC("thumbs-up") + "<b></b>"; b.querySelector("b").textContent = q.ups;
        b.setAttribute("aria-label", "Dukung pertanyaan");
        if(q.voted) b.classList.add("voted");
        b.onclick = async ()=>{ buzz(); try{ await api({action:"upvote", pid:me.pid, id:q.id}); poll(true); }catch(e){} };
        row.append(b);
      }
      return row;
    }));
  });
}
function pulseScreen(s){
  screen("pulse", ()=>{
    const nodes = [el("h2", "Sudah paham?"), el("p", "Pilih yang paling sesuai.")];
    [["circle-check","Paham"],["circle-minus","Sedikit"],["circle-help","Belum"]].forEach((o,i)=>{
      const b = el("button", "", "opt " + "abc"[i]); b.dataset.i = i;
      b.insertAdjacentHTML("afterbegin", `<b>${IC(o[0])}</b>`);
      b.append(el("span", o[1], "t"), el("span", "Pilihanmu", "tag"));
      b.onclick = async ()=>{ buzz(); try{ await api({action:"pulse", pid:me.pid, choice:i}); poll(true); }catch(e){} };
      nodes.push(b);
    });
    return nodes;
  }, s2=>{
    app.querySelectorAll(".opt").forEach((b,i)=>b.classList.toggle("pick", s2.pulse===i));
  });
}

function tmLeft(s, dur){
  if(!s.tm) return dur;
  return Math.max(0, s.tm.run ? s.tm.left - (performance.now()-tmRecv)/1000 : s.tm.left);
}
const fmtT = sec => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec/60) + ":" + String(sec%60).padStart(2,"0"); };
setInterval(()=>{
  if(!S) return;
  document.querySelectorAll("[data-tmr]").forEach(e=>{
    const dur = Number(e.dataset.tmr), left = tmLeft(S, dur);
    e.textContent = fmtT(left);
    e.classList.toggle("run", !!(S.tm && S.tm.run)); e.classList.toggle("done", !!S.tm && left<=0);
  });
  const rf = document.querySelector(".rf");
  if(rf && S.slide.dur){ rf.style.strokeDashoffset = String(565 * (1 - tmLeft(S, S.slide.dur)/S.slide.dur)); }
}, 250);
function missionScreen(s){
  const sl = s.slide, M = MISSIONS[sl.mid];
  if(!M){ waitScreen(s); return; }
  const stage = sl.stage || 0;
  const isTM = sl.mid==="tm";
  screen("mission|" + sl.mid + "|" + stage + "|" + (isTM ? (store.get("cam") || "") + (store.get("alt") || "") : ""), ()=>{
    const nodes = [];
    const title = isTM ? M.title : M.stages[stage].name;
    nodes.push(el("h2", title));
    let steps, optKey = "";
    if(isTM){
      const cam = store.get("cam"); // "ya" atau "tidak"
      const seg = el("div", "", "seg2");
      [["ya","Laptopku punya webcam"],["tidak","Laptopku tidak punya webcam"]].forEach(([v,t])=>{
        const b = el("button", t); b.className = cam===v ? "on" : ""; b.onclick = ()=>{ store.set("cam", v); screenKey = ""; render(S); }; seg.append(b);
      });
      nodes.push(el("p", "Pilih sesuai laptop kelompokmu:"), seg);
      let key = "cam";
      if(cam==="tidak"){
        const alt = store.get("alt") || "upload";
        const seg2 = el("div", "", "seg2");
        [["upload","B. Foto unggahan"],["card","C. Tanpa perangkat"]].forEach(([v,t])=>{
          const b = el("button", t); b.className = alt===v ? "on" : ""; b.onclick = ()=>{ store.set("alt", v); screenKey = ""; render(S); }; seg2.append(b);
        });
        nodes.push(seg2); key = alt;
      }
      if(cam){ steps = M.opts[key].steps; optKey = key; nodes.push(el("h3", M.opts[key].name)); }
    }else steps = M.stages[stage].steps;
    if(steps){
      const box = el("div", "", "mcard"), list = el("div", "", "msteps");
      const saved = store.get("chk|" + sl.mid + stage + optKey) || [];
      steps.forEach((t,i)=>{
        const row = el("label", "", "mstep" + (saved.includes(i) ? " done" : ""));
        const cb = el("input"); cb.type = "checkbox"; cb.checked = saved.includes(i);
        const sp = el("span"); sp.innerHTML = t;
        cb.onchange = ()=>{ row.classList.toggle("done", cb.checked); const cur = new Set(store.get("chk|" + sl.mid + stage + optKey) || []); cb.checked ? cur.add(i) : cur.delete(i); store.set("chk|" + sl.mid + stage + optKey, [...cur]); };
        row.append(cb, sp); list.append(row);
      });
      box.append(list); nodes.push(box);
    }else if(isTM) nodes.push(el("p", "Pilih dulu apakah laptopmu punya webcam."));
    const tm = el("div", fmtT(sl.dur || M.dur), "mtimer"); tm.dataset.tmr = sl.dur || M.dur;
    const open = withIcon("a", "external-link", M.link, "btn"); open.href = M.url; open.target = "_blank"; open.rel = "noopener";
    nodes.push(tm, open);
    if(isTM && store.get("cam")==="tidak" && (store.get("alt") || "upload")==="upload"){
      const dl = withIcon("a", "download", "Unduh foto latihan", "btn alt"); dl.href = "misi-assets/bentuk.zip"; dl.download = "bentuk.zip"; nodes.push(dl);
    }
    if(isTM && store.get("cam")==="tidak" && store.get("alt")==="card"){
      const pdf = withIcon("a", "download", "Unduh kartu cetak (PDF)", "btn alt"); pdf.href = "misi-assets/Kartu%20Misi%20Tanpa%20Kamera.pdf"; pdf.target = "_blank"; pdf.rel = "noopener"; nodes.push(pdf);
    }
    const done = el("button", "", "btn alt"); done.id = "mdone"; done.append(document.createTextNode("Kelompokku sudah selesai tahap ini"));
    done.onclick = async ()=>{ buzz(); try{ await api({action:"mprog", pid:me.pid, stage}); burst(false); ting([784,988,1175]); poll(true); }catch(e){} };
    nodes.push(done, el("p", M.note));
    return nodes;
  }, s2=>{
    const mine = (s2.mp && s2.mp.mine) || [], b = $("mdone");
    if(b){ const ok = mine.includes(sl.stage || 0); b.disabled = ok; b.className = ok ? "btn" : "btn alt"; b.firstChild.textContent = ok ? "Tahap ini sudah ditandai selesai" : "Kelompokku sudah selesai tahap ini"; }
  });
}
function breakScreen(s){
  screen("break", ()=>{
    const ring = el("div", "", "bigring");
    ring.innerHTML = '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" class="rb"/><circle cx="100" cy="100" r="90" class="rf"/></svg>';
    const tm = el("div", fmtT(s.slide.dur), "mtimer"); tm.dataset.tmr = s.slide.dur; ring.append(tm);
    const at = el("p", ""); at.id = "bat";
    const back = withIcon("button", "check", "Saya sudah kembali", "btn"); back.id = "bback";
    back.onclick = async ()=>{ buzz(); try{ await api({action:"back", pid:me.pid}); poll(true); }catch(e){} };
    return [el("h2", "Istirahat dulu ya"), ring, at, back, el("p", "Minum dan ke kamar kecil dulu. Kembali tepat waktu ya.")];
  }, s2=>{
    const left = tmLeft(s2, s2.slide.dur), t = new Date(Date.now() + left*1000);
    $("bat").textContent = "Lanjut pukul " + String(t.getHours()).padStart(2,"0") + "." + String(t.getMinutes()).padStart(2,"0");
    const b = $("bback"); b.disabled = !!s2.backed; b.lastChild.textContent = s2.backed ? "Terima kasih, selamat datang kembali" : "Saya sudah kembali";
  });
}
function feedbackScreen(s){
  screen("fb", ()=>{
    let rating = 0;
    const stars = el("div", "", "stars");
    for(let i=1;i<=5;i++){ const b = el("button", ""); b.innerHTML = IC("star"); b.setAttribute("aria-label", i + " bintang"); b.onclick = ()=>{ rating = i; buzz(); stars.querySelectorAll("button").forEach((x,k)=>x.classList.toggle("on", k<i)); }; stars.append(b); }
    const input = el("input"); input.maxLength = 140; input.placeholder = "Satu kalimat saran (boleh kosong)"; input.autocomplete = "off";
    const note = el("p", "Tanpa nama lengkap. Dipakai untuk memperbaiki pelatihan."); note.id = "fbnote";
    const send = withIcon("button", "send", "Kirim", "btn"); send.id = "fbsend";
    send.onclick = async ()=>{ if(!rating){ note.textContent = "Pilih bintang dulu ya."; return; } buzz(); try{ await api({action:"fb", pid:me.pid, rating, text:input.value}); poll(true); }catch(e){ note.textContent = "Belum terkirim, coba lagi."; } };
    return [el("h2", "Bagaimana kegiatan hari ini?"), stars, input, send, note];
  }, s2=>{
    if(s2.fb && s2.fb.rating !== undefined){ $("fbnote").textContent = "Terima kasih, umpan balikmu sudah terkirim."; $("fbsend").lastChild.textContent = "Kirim ulang"; }
  });
}
function winnerScreen(s){
  screen("winner", ()=>{
    const r = el("div", "", "rankbox"); r.id = "wrank";
    return [el("h2", "Alhamdulillah, selesai!"), r, el("p", "Lihat papan juara di layar depan. Semua sudah menang karena berani belajar."), el("p", "", "")];
  }, s2=>{
    $("wrank").textContent = (s2.mode==="laptop" ? "Kelompokmu: " + s2.score + " poin" : "Peringkatmu " + s2.rank + " dari " + s2.of);
    if(!celebrated.has("winner")){ celebrated.add("winner"); burst(true); ting([523,659,784,1047]); }
  });
}
function waitScreen(s){
  screen("wait", ()=>{
    const box = el("div", "", "waiting");
    const big = el("div", "", "big"); big.innerHTML = IC("eye");
    const cnt = el("p", ""); cnt.id = "wcount";
    box.append(big, el("h2", "Siap-siap ya"), el("p", "Perhatikan layar depan. Pertanyaan akan muncul di sini."), cnt);
    return [box];
  }, s2=>{ $("wcount").textContent = s2.count + (s2.mode==="laptop" ? " kelompok" : " peserta") + " sudah masuk. Bismillah."; });
}
let lastMsg = 0, msgTimer;
function showMsg(m){
  const b = $("banner");
  if(!m){ return; }
  if(m.id===lastMsg) return;
  lastMsg = m.id;
  b.innerHTML = IC("message-circle");
  b.append(document.createTextNode(m.text));
  b.classList.add("on");
  clearTimeout(msgTimer);
  msgTimer = setTimeout(()=>b.classList.remove("on"), Math.max(1, m.left) * 1000);
}
let prevBagian = null, bgTimer = null;
function bagianUI(s){
  const bg = s.slide && s.slide.bagian;
  if(!bg) return;
  $("bgn").textContent = bg.n===0 ? "Pembuka" : "Bagian " + bg.n + " dari " + bg.total + ": " + bg.nama;
  if(prevBagian!==null && prevBagian!==bg.n){
    let b = document.getElementById("bgban");
    if(!b){ b = document.createElement("div"); b.id = "bgban"; b.setAttribute("role", "status"); document.body.append(b); }
    b.textContent = "Sekarang: " + (bg.n===0 ? "Pembuka" : bg.nama);
    b.classList.add("on"); clearTimeout(bgTimer); bgTimer = setTimeout(()=>b.classList.remove("on"), 3000);
  }
  prevBagian = bg.n;
}
function render(s){
  bagianUI(s);
  const who = s.name;
  $("who").textContent = who;
  const gp = (s.group && s.mode!=="laptop") ? "Kel " + s.group + " | " : "";
  $("sub").textContent = gp + s.score + " poin | peringkat " + s.rank + "/" + s.of;
  const sc = $("score");
  if(!sc.firstChild){ sc.innerHTML = IC("star") + '<span id="sv"></span>'; }
  countTo($("sv"), s.score);
  react.hidden = false;
  showMsg(s.msg);
  if(pending){
    const over = s.deadline ? timeLeft(s)<=0 : false;
    if(s.slide.qid!==pending.qid || s.choice!==null || s.revealed || s.locked || over){ pending = null; store.set("pending", null); }
  }
  const t = s.slide.type;
  if(s.pulseOpen || t==="pulse") pulseScreen(s);
  else if(t==="quiz" || t==="poll") quizScreen(s);
  else if(t==="word") wordScreen(s);
  else if(t==="ask") askScreen(s);
  else if(t==="mission") missionScreen(s);
  else if(t==="break") breakScreen(s);
  else if(t==="feedback") feedbackScreen(s);
  else if(t==="winner") winnerScreen(s);
  else waitScreen(s);
  if(prevRank && s.rank && s.rank < prevRank && s.of>1){ burst(false); ting([659,880]); }
  prevRank = s.rank || prevRank;
  if(pending) sendPending();
}
let timer;
async function poll(now){
  clearTimeout(timer);
  try{
    const s = await api({action:"state", pid:me.pid || ""});
    S = s; skew = s.now - Date.now()/1000; tmRecv = performance.now();
    failCount = 0; $("status").textContent = "";
    if(me.pid ? !s.joined : false){ me = {}; store.set("peserta", me); screenKey = ""; }
    if(s.joined) render(s); else joinScreen(s);
  }catch(e){ failCount++; $("status").textContent = "Terputus, mencoba lagi..."; }
  const base = document.hidden ? 4000 : 1500;
  timer = setTimeout(poll, Math.min(8000, base + failCount*1000));
}
document.addEventListener("visibilitychange", ()=>{ if(!document.hidden) poll(); });
// Kontrak api.php memakai emoji untuk reaksi. Di tampilan diganti ikon.
const REACT = [
  ["\u{1F44F}", "hand-metal", "Semangat"],
  ["\u{1F525}", "flame", "Panas"],
  ["\u{1F602}", "smile", "Senang"],
  ["❤️", "heart", "Suka"],
  ["\u{1F92F}", "sparkles", "Keren"]
];
let lastReact = 0;
REACT.forEach(([emoji, icon, label])=>{
  const b = el("button");
  b.innerHTML = IC(icon) + "<small></small>"; b.querySelector("small").textContent = label; b.setAttribute("aria-label", label);
  b.onclick = ()=>{
    if(Date.now()-lastReact < 1500) return;
    lastReact = Date.now(); buzz();
    react.querySelectorAll("button").forEach(x=>x.classList.add("cool"));
    setTimeout(()=>react.querySelectorAll("button").forEach(x=>x.classList.remove("cool")), 1500);
    api({action:"react", pid:me.pid, emoji}).catch(()=>{});
  };
  react.append(b);
});
$("snd").onclick = ()=>{ sfx = !sfx; $("snd").classList.toggle("on", sfx); $("snd").innerHTML = IC(sfx ? "volume-2" : "volume-x"); if(sfx) ting([1175]); };
poll();
"""
