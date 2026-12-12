CSS = r"""
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
:root{--dim:#404D6D}
body{background:var(--bg);overflow:hidden;font-family:var(--body);color:var(--text)}
#stage{position:fixed;left:0;top:0;width:1280px;height:720px;transform-origin:0 0;overflow:hidden}
#top{position:absolute;left:0;right:0;top:0;height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 28px;border-bottom:2px solid var(--line);background:var(--surface);font-size:22px;z-index:5}
#top .l{display:flex;align-items:center;gap:14px;font-weight:700}
#top .r{display:flex;align-items:center;gap:14px}
#num{font:700 24px var(--head);color:var(--dim)}
#num b{color:var(--text)}
#prog{position:absolute;left:0;right:0;bottom:-2px;height:6px;display:flex;gap:3px}
#prog i{display:block;position:relative;overflow:hidden;background:var(--line)}
#prog i b{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--green);transition:width .4s}
#prog i.cur b{background:var(--blue)}
#bgchip{max-width:360px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-block}
#top .badge{font-size:20px;padding:4px 14px}
#lockb{display:none}
.locked #lockb{display:inline-flex}
.slide{position:absolute;left:0;right:0;top:60px;bottom:0;padding:10px 56px 88px;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:18px;z-index:2}
.slide.on{display:flex;animation:in .4s cubic-bezier(.2,.7,.2,1)}
@keyframes in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
h1{font:800 72px/1.04 var(--head);letter-spacing:-.025em}
h2{font:800 56px/1.08 var(--head);letter-spacing:-.02em}
p{font-size:30px;line-height:1.4;color:var(--dim)}
p b,.card b{color:var(--text);font-weight:700}
.cursor{display:inline-block;width:.09em;height:.85em;margin-left:.12em;background:var(--green);vertical-align:-.08em;animation:blink 1.05s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.illu{display:block;flex:none;animation:float 5s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-8px)}}
.row{display:flex;gap:20px;justify-content:center;align-items:stretch}
.card{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:20px 22px;font-size:30px;line-height:1.28;color:var(--text);box-shadow:0 3px 0 var(--line)}
.card h3{font:800 34px/1.1 var(--head);margin-bottom:6px}
.ico{width:76px;height:76px;border-radius:20px;display:grid;place-items:center;font-size:42px;background:var(--tint-g);color:var(--green);margin:0 auto 12px;flex:none}
.ico.b{background:var(--tint-b);color:var(--blue)}
.ico.o{background:var(--tint-o);color:var(--orange-t)}
.arrow{align-self:center;font-size:44px;color:var(--dim)}
.code{display:block;text-align:left;font:600 30px/1.35 ui-monospace,Menlo,Consolas,monospace;background:var(--tint-b);border-radius:14px;padding:12px 16px;margin-top:10px;white-space:pre;color:var(--text)}
.twocol{display:flex;gap:40px;align-items:center;text-align:left}
.txt{display:flex;flex-direction:column;gap:16px}
.twocol h1,.twocol h2{text-align:left}
.pillrow{display:flex;gap:12px;flex-wrap:wrap}
.pillrow .badge{font-size:26px;padding:8px 20px}
.pts{display:flex;flex-direction:column;gap:14px;width:720px}
.pt{display:flex;align-items:center;gap:18px;text-align:left;background:var(--surface);border:2px solid var(--line);border-radius:18px;padding:12px 20px;font-size:30px;line-height:1.25;box-shadow:0 3px 0 var(--line)}
.pt .ico{margin:0;width:60px;height:60px;font-size:34px}
#photo{width:300px;height:300px;border-radius:50%;object-fit:cover;border:6px solid var(--green);box-shadow:0 14px 30px rgba(11,27,58,.2)}
#qr{width:280px;height:280px;background:#fff;border-radius:20px;padding:12px;border:2px solid var(--line)}
#joinqr svg{width:330px;height:330px;background:#fff;border-radius:20px;padding:12px;display:block;border:2px solid var(--line)}
.url{font:800 40px var(--head);color:var(--navy);letter-spacing:-.01em;word-break:break-all}
.only-laptop{display:none!important}
.mode-laptop .only-hp{display:none!important}
.mode-laptop .only-laptop{display:flex!important}
.mode-laptop h2.only-laptop,.mode-laptop p.only-laptop{display:block!important}
.bigurl{font:800 64px/1 var(--head);color:var(--navy);letter-spacing:-.02em;background:var(--tint-b);border-radius:24px;padding:20px 32px}
.codebox{display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700}
.codebox span{font:800 72px/1 var(--head);letter-spacing:.14em;background:var(--navy);color:#fff;border-radius:20px;padding:12px 28px 12px 40px}
.gtiles{display:grid;grid-template-columns:repeat(8,1fr);gap:10px;width:1150px}
.gtiles div{border:2px dashed var(--line);border-radius:16px;padding:10px 4px;font:700 28px var(--head);color:var(--dim)}
.gtiles div.on{border:2px solid var(--green);background:var(--tint-g);color:var(--text)}
.chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:1140px;min-height:54px;align-content:flex-start}
.chips span,.chips button{display:inline-flex;align-items:center;font:600 28px var(--body);color:var(--text);background:var(--surface);border:2px solid var(--line);border-radius:999px;padding:5px 20px;animation:pop .4s cubic-bezier(.2,1.4,.4,1) both}
.chips button{cursor:pointer}
.chips button:active{background:var(--tint-o)}
.chips.joined{max-height:330px;overflow:hidden;justify-content:flex-start;gap:8px}
.chips.joined span{font-size:24px;padding:3px 14px}
.t-poll .mgrid{grid-template-columns:repeat(5,56px);grid-auto-rows:56px;gap:5px;padding:8px}
.t-poll .mgrid .cell{font-size:32px;border-radius:10px}
@keyframes pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.hint{font:700 40px var(--head);color:var(--dim);display:none}
.empty .hint{display:block}
.stepcard{text-align:left;width:1060px;padding:16px 28px;display:flex;flex-direction:column;gap:10px}
.stepcard div{display:flex;align-items:center;gap:18px;font-size:30px;line-height:1.25}
.stepcard i{font:800 26px/44px var(--head);font-style:normal;width:44px;height:44px;border-radius:50%;text-align:center;background:var(--green);color:#fff;flex:none}
.timer{font:800 56px var(--head);color:var(--navy);min-width:150px}
.timer.huge{font-size:190px;line-height:1;letter-spacing:.02em}
.timer.done{color:var(--orange-t)}
.deck-btn{font-size:28px}
#ctl{position:absolute;right:16px;bottom:12px;display:flex;gap:10px;z-index:8;height:64px;align-items:center;padding:0 10px;background:rgba(255,255,255,.96);border:2px solid var(--line);border-radius:999px;transition:opacity .4s}
#ctl .btn{font-size:20px;min-height:48px;padding:.3em 1em}
#ctl [hidden]{display:none}
#ctl .btn span{white-space:nowrap}
/* kuis dan poll */
.qlabel{display:flex;gap:14px;align-items:center;justify-content:center}
.qlabel .badge{font-size:26px;padding:6px 20px 6px 14px}
.qlabel .ic{font-size:30px;color:var(--blue)}
.tpill{font:800 34px var(--head);background:var(--navy);color:#fff;border-radius:999px;padding:2px 20px;min-width:96px;display:none}
.tpill.on{display:inline-block}
.tpill.low{background:var(--orange);color:var(--navy)}
.t-quiz,.t-poll{gap:14px}
.shuf{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.shuf span{font:700 30px var(--body);background:var(--tint-o);border:2px solid var(--orange);border-radius:999px;padding:2px 18px}
.opts{display:flex;flex-direction:column;gap:12px;width:1120px}
.opt{position:relative;display:flex;align-items:center;gap:20px;text-align:left;background:var(--surface);border:3px solid var(--line);border-radius:var(--r);padding:10px 20px 10px 12px;min-height:80px;font:600 36px/1.15 var(--body);overflow:hidden;transition:opacity .4s,border-color .3s}
.opt .bar{position:absolute;left:0;top:0;bottom:0;width:0;background:#DDE5F3;transition:width .8s cubic-bezier(.2,.8,.2,1);z-index:0}
.opt>*{position:relative;z-index:1}
.opt b{width:58px;height:58px;border-radius:16px;display:grid;place-items:center;font:800 34px var(--head);color:#fff;flex:none}
.opt.a b{background:var(--green)}.opt.b b{background:var(--orange);color:var(--navy)}.opt.c b{background:var(--blue)}
.opt .t{flex:1;min-width:0}
.opt .n{font:800 34px var(--head);color:var(--dim);min-width:60px;text-align:right}
.opt .ck,.opt .xk{display:none;width:46px;height:46px;padding:8px;border-radius:50%;flex:none;stroke-width:3}
.opt .ck{background:var(--green);color:#fff}
.opt .xk{background:#fff;color:var(--dim);border:2px solid var(--line);width:36px;height:36px;padding:6px}
.opt.win{border-color:var(--green);border-width:6px;background:var(--tint-g)}
.opt.win .bar{background:#B7E4C7}
.opt.win .ck{display:block}
.opt.lose{opacity:.62}
.opt.lose .xk{display:block}
.live{font-size:30px;font-weight:600;color:var(--dim);min-height:38px}
.why{font-size:32px;min-height:42px;font-weight:700;color:var(--green);visibility:hidden}
.shown .why{visibility:visible;animation:in .4s}
.locked .t-quiz .live::after{content:" - jawaban dikunci"}
/* game robot */
.game{display:flex;gap:36px;align-items:center}
#grid,.mgrid{display:grid;grid-template-columns:repeat(5,96px);grid-auto-rows:96px;gap:8px;padding:12px;background:#E9F0FC;border:2px solid var(--line);border-radius:24px}
.cell{background:var(--surface);border:2px solid var(--line);border-radius:16px;font-size:54px;display:flex;align-items:center;justify-content:center;color:var(--dim)}
.cell.bot{color:var(--green);border-color:var(--green);background:var(--tint-g)}
.cell.goal{color:var(--orange-t);border-color:var(--orange);background:var(--tint-o)}
.cell.wall{color:#51648d;background:repeating-linear-gradient(45deg,#DCE4F4 0 8px,#EEF3FB 8px 16px)}
.panel{width:500px;display:flex;flex-direction:column;gap:12px;align-items:center}
#level{font-size:30px;font-weight:700;color:var(--dim)}
#program,.progrow{min-height:80px;width:100%;background:var(--surface);border:2px dashed var(--line);border-radius:18px;padding:8px 14px;font-size:38px;display:flex;flex-wrap:wrap;gap:6px 10px;align-content:flex-start;justify-content:flex-start;color:var(--blue)}
#msg{font-size:30px;font-weight:700;min-height:40px;color:var(--green)}
.arrows .btn{font-size:34px;width:100px;height:64px;padding:0}
.panel .row{gap:10px}
/* juara */
.titlerow{display:flex;gap:20px;align-items:center;justify-content:center}
.bcols{display:flex;gap:36px;align-items:flex-start}
.bcol{display:flex;flex-direction:column;gap:10px}
.bcol h3{font:800 34px var(--head);display:flex;gap:10px;align-items:center;justify-content:center}
.board{width:560px;display:flex;flex-direction:column;gap:9px}
.board.one{width:760px}
.brow{position:relative;display:flex;align-items:center;gap:14px;background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:6px 20px 6px 8px;font-size:30px;font-weight:700;overflow:hidden;min-height:56px}
.brow .bar{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--tint-g);transition:width 1s cubic-bezier(.2,.8,.2,1)}
.brow>*{position:relative}
.brow .rk{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:800 24px var(--head);background:var(--navy);color:#fff;flex:none}
.brow:first-child .rk{background:var(--orange);color:var(--navy)}
.brow:first-child{border-color:var(--navy);border-width:3px}
.brow .nm{flex:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.brow .nm small{font-size:24px;font-weight:600;color:var(--dim);margin-left:8px}
.brow .sc{font:800 32px var(--head);color:var(--navy)}
#rxl{position:absolute;left:0;right:0;top:60px;bottom:0;pointer-events:none;z-index:6;overflow:hidden}
.rx{position:absolute;bottom:20px;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;font-size:38px;color:#fff;border:3px solid #fff;animation:up 2.6s ease-out forwards}
@keyframes up{to{transform:translateY(-560px) scale(1.15);opacity:0}}
/* overlay pertanyaan dan cek paham */
#qover{position:absolute;inset:60px 0 0 0;background:#F6F9FF;z-index:7;display:none;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:40px 80px;text-align:center}
#qover.on{display:flex}
#qover .badge{font-size:26px}
#qtext{font:800 56px/1.12 var(--head);letter-spacing:-.01em;max-width:1100px;overflow-wrap:anywhere}
#qmeta{font-size:30px;color:var(--dim);font-weight:600}
#pbox{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);width:760px;z-index:6;background:var(--surface);border:3px solid var(--navy);border-radius:24px;padding:14px 20px;display:none;flex-direction:column;gap:8px}
#pbox.on{display:flex}
#pbox h4{font:800 30px var(--head);text-align:center}
.pr{position:relative;display:flex;align-items:center;gap:14px;border:2px solid var(--line);border-radius:16px;padding:6px 16px;min-height:54px;font:700 32px var(--body);overflow:hidden;text-align:left}
.pr .bar{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--tint-g);transition:width .6s}
.pr:nth-of-type(2) .bar{background:var(--tint-o)}.pr:nth-of-type(3) .bar{background:var(--tint-b)}
.pr>*{position:relative}.pr .t{flex:1}.pr .n{font:800 32px var(--head)}
.prs{width:900px;display:flex;flex-direction:column;gap:14px}
.prs .pr{min-height:96px;font-size:44px;border-width:3px;padding:8px 24px}
.prs .pr .n{font-size:48px}
.prs .pr .ic{font-size:48px}
/* masuk host */
#login{position:absolute;inset:0;background:rgba(246,249,255,.98);z-index:9;display:flex;align-items:center;justify-content:center}
#login[hidden]{display:none}
.lcard{width:640px;display:flex;flex-direction:column;align-items:stretch;gap:14px;padding:32px;background:var(--surface);border:2px solid var(--line);border-radius:28px;text-align:center;box-shadow:0 6px 0 var(--line)}
.lcard h2{font-size:44px}
#login input{font:600 26px var(--body);padding:12px;border-radius:999px;border:2px solid var(--line);background:#fff;color:var(--text);text-align:center;outline:none}
#login input:focus{border-color:var(--green)}
#login .btn{font-size:24px}
.seg{display:flex;border:2px solid var(--navy);border-radius:999px;overflow:hidden}
.seg button{flex:1;font:700 24px var(--body);padding:10px;border:0;background:#fff;color:var(--text);cursor:pointer;min-height:48px}
.seg button.on{background:var(--navy);color:#fff}
#loginmsg{color:var(--orange-t);font-size:24px;min-height:30px;font-weight:600}

/* v1.2 */
.t-winner{gap:8px}
.t-winner h2{font-size:44px}
.t-winner .titlerow .illu{width:84px;height:90px}
.t-winner .brow{min-height:46px;font-size:26px;padding-top:2px;padding-bottom:2px}
.t-winner .board{gap:6px}
.t-winner .brow .rk{width:34px;height:34px;font-size:20px}
.t-split .pt{padding:8px 18px;font-size:28px}
.t-split .pts{gap:10px}
.t-quiz .opt,.t-poll .opt{font-size:32px;min-height:68px;padding:6px 16px 6px 10px}
.t-quiz .opts,.t-poll .opts{gap:10px}
.t-quiz h2,.t-poll h2{font-size:50px}
.shuf span{font-size:24px;padding:0 14px}
.qfoot{display:grid;justify-items:center}
.qfoot>*{grid-area:1/1}
.shown .qfoot .live{visibility:hidden}
.t-mission h2{font-size:40px}
.opt3 .card{padding:8px 12px}
.opt3 ol{font-size:24px;line-height:1.25;margin-left:22px}
.opt3 li{margin-bottom:2px}
.wc.empty + .wtop + .hint{display:block}
.t-mission h2{font-size:44px}
.t-mission .stepcard div{font-size:26px}
.t-mission .stepcard{padding:12px 22px;gap:8px}
.opt3 ol{font-size:18px}
.opt3 h3{font-size:24px}
.t-mission .twocol{gap:24px}
#cfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30}
#hint{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);z-index:9;background:var(--navy);color:#fff;border-radius:999px;padding:10px 26px;font:700 26px var(--body);opacity:0;transition:opacity .4s;pointer-events:none}
#hint.on{opacity:1}
.idle{cursor:none}
.idle #ctl{opacity:0;pointer-events:none}
.fs #ctl .hostonly{display:none}
#lbl{font-size:18px!important;padding:2px 12px!important;font-weight:800;letter-spacing:.06em}
.slide h2{max-width:1160px;overflow-wrap:anywhere}
.slide p{max-width:1100px}
.blk{display:inline-flex;align-items:center;gap:.35em;padding:.16em .75em;border-radius:.55em;font:700 .86em/1.2 var(--body);color:var(--navy);border:2px solid rgba(11,27,58,.35);vertical-align:middle;margin:.12em .1em}
.blk.e{background:#FFBF00}.blk.m{background:#4C97FF}.blk.l{background:#9966FF;color:#fff;border-color:rgba(11,27,58,.45)}.blk.c{background:#FFAB19}
.blk .flag{width:1.25em;height:1.25em;flex:none}
.stack{display:flex;flex-direction:column;align-items:flex-start;gap:6px;font-size:30px}
.stack .nest{margin-left:26px;padding:6px 0 6px 16px;border-left:12px solid;display:flex;flex-direction:column;gap:6px;border-radius:0 0 0 14px}
.nest.e{border-color:#FFBF00}.nest.m{border-color:#4C97FF}.nest.l{border-color:#9966FF}.nest.c{border-color:#FFAB19}
.sb{font-size:30px}
.bl{gap:30px;justify-content:center}
.bl .bigarrow{font-size:54px;color:var(--dim)}
.bl .card{text-align:left}
.cap{display:block;font-size:20px;color:var(--dim);margin-top:6px}
.cmp{display:flex;gap:28px;justify-content:center;align-items:stretch}
.cmp .card{width:520px;text-align:left;display:flex;flex-direction:column;gap:6px}
.cmp h3{font:800 34px/1.1 var(--head)}
.cmp h3.b{color:var(--blue)}.cmp h3.o{color:var(--orange-t)}
.cmp p{font-size:26px}
.code{font-size:28px}
.crow{width:1160px;justify-content:center}
.crow .card.flex{flex:1;min-width:0;text-align:center;font-size:26px;padding:16px 14px}
.crow .card h3{font-size:30px;overflow-wrap:anywhere;margin-bottom:4px}
.flow .card.flex{flex:1 1 0;padding:14px 8px}
.flow .card h3{font-size:26px}
.flow .ico{width:64px;height:64px;font-size:34px}
.arrow{font-size:40px;display:flex;align-items:center}
.lead{gap:22px;justify-content:center}
.lead p{max-width:820px;text-align:left}
.cgrid{display:grid;gap:16px;width:1140px}
.cgrid.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
.cgrid.c4{grid-template-columns:repeat(4,minmax(0,1fr))}
.cgrid .card{display:flex;flex-direction:column;align-items:center;font-size:26px;padding:14px 12px;text-align:center;min-width:0}
.cgrid .card h3{font-size:30px}
.cgrid .ico{width:64px;height:64px;font-size:34px;margin-bottom:6px}
.tl{display:flex;gap:10px;width:1180px;justify-content:center;position:relative}
.tl::before{content:"";position:absolute;left:60px;right:60px;top:50px;height:6px;background:var(--line);border-radius:3px;z-index:0}
.tli{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:24px;line-height:1.25;color:var(--dim);text-align:center}
.tli .ico{width:100px;height:100px;font-size:50px;border:6px solid var(--bg);margin-bottom:4px}
.tli h3{font:800 28px/1.1 var(--head);color:var(--text)}
.opt3{display:flex;gap:16px;width:1180px}
.opt3 .card{flex:1;min-width:0;text-align:left;padding:12px 16px}
.opt3 h3{font-size:26px;color:var(--blue)}
.opt3 ol{margin:6px 0 0 20px;font-size:20px;line-height:1.28}
.opt3 li{margin-bottom:3px}
.mrow{align-items:center;flex-wrap:wrap}
.mdone{font:700 28px var(--head);background:var(--tint-g);border-radius:999px;padding:6px 20px}
.mnote{font-size:22px}
.t-mission{gap:10px}
.t-mission .stepcard{width:880px}
.t-mission .twocol .stepcard{width:640px}
.scr{display:grid;grid-template-columns:150px 200px;grid-template-rows:120px 130px;gap:8px;font-size:20px;font-weight:700;text-align:left;width:360px}
.scr>div{border:3px solid var(--navy);border-radius:12px;padding:6px 8px;background:#fff;display:flex;flex-direction:column;gap:2px;position:relative}
.scr b{position:absolute;right:6px;top:4px;width:30px;height:30px;line-height:30px;text-align:center;border-radius:50%;background:var(--navy);color:#fff;font:800 18px/30px var(--head)}
.scr small{font-size:15px;font-weight:600;color:var(--dim);line-height:1.1}
.scr-p{grid-row:1/3;background:var(--tint-b)!important}
.scr-p .blk{font-size:16px}
.scr-a{background:#fff}
.scr-s{background:#EEF3FB!important}
.scr-t{grid-column:2}
.scr-bar{display:flex;align-items:center;gap:8px}
.scr-bar .flag{width:28px;height:28px}
.scr-bar .stop{width:22px;height:22px;background:#EC5959;border:2px solid #B33;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}
.wc{display:flex;flex-wrap:wrap;gap:6px 22px;justify-content:center;align-items:center;align-content:center;max-width:1120px;width:1120px;height:370px;overflow:hidden}
.wc button{font:800 28px/1.05 var(--head);background:none;border:0;cursor:pointer;position:relative;padding:0 6px;animation:pop .5s cubic-bezier(.2,1.4,.4,1) both;transition:font-size .5s;max-width:100%;overflow-wrap:anywhere}
.wc button i{font:800 18px var(--head);font-style:normal;background:var(--navy);color:#fff;border-radius:999px;min-width:28px;height:28px;line-height:28px;display:inline-block;text-align:center;vertical-align:top;margin-left:4px}
.wc.empty{display:none}
.wtop{font:700 30px var(--head);color:var(--dim);min-height:38px}
.codewrap{display:flex;gap:18px;width:1180px;height:420px;text-align:left}
.ed,.pv{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}
.ed .pre{gap:8px;flex-wrap:wrap;justify-content:flex-start}
.ed .pre .btn{font-size:20px;min-height:48px;padding:.2em 1em}
#codein{flex:1;font:600 28px/1.35 ui-monospace,Menlo,Consolas,monospace;padding:12px 16px;border-radius:16px;border:3px solid var(--navy);background:#fff;color:var(--text);resize:none;outline:none;tab-size:2;white-space:pre-wrap;overflow-wrap:anywhere}
.pv{border:3px solid var(--line);border-radius:16px;background:#fff;overflow:hidden}
.pvh{font:700 20px var(--body);padding:6px 14px;background:var(--tint-b);color:var(--text);display:flex;gap:8px;align-items:center}
#codeout{flex:1;border:0;width:100%;background:#fff}
.ringbox{position:relative;width:360px;height:360px;flex:none;display:grid;place-items:center}
.ring{position:absolute;inset:0;transform:rotate(-90deg)}
.ring circle{fill:none;stroke-width:12}
.rb{stroke:var(--line)}.rf{stroke:var(--green);stroke-linecap:round;stroke-dasharray:565;stroke-dashoffset:0;transition:stroke-dashoffset .3s linear}
.ringbox .timer.huge{font-size:96px;min-width:0;position:relative}
.fact{width:100%;text-align:left;font-size:26px;min-height:150px}
.fact small{display:block;font:800 18px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--orange-t);margin-bottom:6px}
.t-break .doa,.backn{font-size:24px}
.stars{display:flex;gap:14px;font-size:84px;color:var(--orange)}
.stars .ic{fill:var(--tint-o)}
.doa{font-size:24px}
.seg.small button{font-size:20px;min-height:44px}
.timer{min-width:110px}
.timer.run{color:var(--green)}
.timer.done{color:var(--orange-t)}
/* latar bergerak (hanya transform dan opacity) */
#bgl{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
#bgl i{position:absolute;display:block;opacity:.0;will-change:transform,opacity;animation:drift var(--d) ease-in-out var(--dl) infinite alternate}
#bgl i.b{border-radius:50%}
#bgl i.ic-b{color:var(--c);display:grid;place-items:center}
#bgl svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@keyframes drift{0%{transform:translate(0,0) rotate(0);opacity:var(--o)}50%{opacity:calc(var(--o)*1.5)}100%{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:var(--o)}}
#stage.nobg #bgl,#stage.paused #bgl{display:none}
.bgmesh{position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(520px 380px at 0% 100%,rgba(21,128,61,.10),transparent 70%),radial-gradient(520px 380px at 100% 0%,rgba(29,78,216,.10),transparent 70%),radial-gradient(420px 320px at 100% 100%,rgba(249,115,22,.09),transparent 70%)}
@media (prefers-reduced-motion:reduce){#bgl i{animation:none!important;opacity:var(--o)}}

/* agenda dan pembatas bab */
.t-agenda{gap:6px}.t-agenda h2{font-size:48px}
.agl{list-style:none;display:flex;flex-direction:column;gap:5px;width:880px;text-align:left}
.agl li{display:flex;align-items:center;gap:16px;background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:2px 18px;min-height:50px;font:700 27px var(--head)}
.agn{width:36px;height:36px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font:800 22px var(--head);flex:none}
.agi{width:34px;height:34px;color:var(--blue);flex:none}.agi svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.agt{flex:1}
.agm{font:700 26px var(--body);color:var(--dim)}
.agd{font:600 24px var(--body);color:var(--dim);width:150px;text-align:right}
.t-bab{gap:16px}
.babmain{display:flex;align-items:center;gap:22px}
.babico{width:96px;height:96px;border-radius:26px;background:var(--surface);border:3px solid var(--navy);color:var(--blue);display:grid;place-items:center;flex:none}
.babico svg{width:60px;height:60px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.t-bab h2{font-size:58px}
.babtop{font-size:28px;padding:6px 22px}
.babp{font:500 30px/1.3 var(--body);max-width:1000px}
.babdur{font-size:26px;padding:6px 20px}
.stp{list-style:none;display:flex;gap:0;margin-top:14px}
.stp li{display:flex;flex-direction:column;align-items:center;gap:6px;width:136px;position:relative;font:700 22px var(--body);color:var(--dim)}
.stp li::before{content:"";position:absolute;top:21px;right:50%;width:100%;height:4px;background:var(--line)}
.stp li:first-child::before{display:none}
.stp li.done::before,.stp li.cur::before{background:var(--green)}
.sc{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--line);color:var(--dim);font:800 24px var(--head);position:relative;z-index:1}
.sc svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.stp li.done .sc{background:var(--green);color:#fff}
.stp li.cur .sc{background:var(--blue);color:#fff;box-shadow:0 0 0 5px #DCE6FF}
.stp li.cur{color:var(--text)}
.slide.on.t-bab .babmain,.slide.on.t-bab .babp,.slide.on.t-bab .stp,.slide.on.t-bab .babtop,.slide.on.t-bab .babdur{animation:babin .5s ease-out both}
.slide.on.t-bab .babp{animation-delay:.1s}.slide.on.t-bab .babdur{animation-delay:.15s}.slide.on.t-bab .stp{animation-delay:.2s}
@keyframes babin{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.slide.on.t-bab *{animation:none!important}#prog i b{transition:none}}
"""
