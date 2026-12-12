// Pemeriksa ritme slide. Jalankan: node tools/ritme-lint.mjs
// Membaca array SLIDES dari deck.html (tanpa peramban).
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";
const here = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(here, "..", "deck.html"), "utf8");
const m = html.match(/const SLIDES = (\[[\s\S]*?\n\]);/);
if (!m) { console.error("SLIDES tidak ditemukan"); process.exit(2); }
const SLIDES = new Function("DOA", "return " + m[1])("");
const KIND = {quiz:"kuis", poll:"poll", word:"kata", mission:"misi", break:"jeda", code:"demo", game:"demo",
  split:"materi", cards:"materi", flow:"materi", blocks:"materi", timeline:"materi",
  hero:"lain", bab:"bab", agenda:"bab", intro:"lain", join:"lain", ask:"lain", pulse:"lain", winner:"lain", feedback:"lain", end:"penutup"};
const errs = [];
const kinds = SLIDES.map(s => KIND[s.type] || "lain");
const idx = Object.fromEntries(SLIDES.map((s,i) => [s.id, i]));
const isTeach = k => k==="materi" || k==="demo" || k==="misi";
// 1. teaches
const QUIZ_V11 = 13;
const quizzes = SLIDES.filter(s => s.type==="quiz");
for (const q of quizzes) {
  if (!q.teaches || !q.teaches.length) { errs.push(`kuis ${q.id} tidak punya teaches`); continue; }
  for (const t of q.teaches) {
    if (!(t in idx)) errs.push(`kuis ${q.id}: teaches ${t} tidak ada`);
    else if (idx[t] >= idx[q.id]) errs.push(`kuis ${q.id}: materi ${t} berada sesudah soal`);
    else if (!isTeach(kinds[idx[t]])) errs.push(`kuis ${q.id}: ${t} bukan slide materi`);
  }
}
// 2. blok kuis
const blocks = []; let cur = null;
SLIDES.forEach((s,i) => {
  if (s.type==="quiz") { if (!cur) { cur = {start:i, n:0, ids:[]}; blocks.push(cur); } cur.n++; cur.ids.push(s.id); }
  else cur = null;
});
const juara = b => b.ids.every(id => id.startsWith("kj"));
// kuis juara tampil berurutan: ia dipisah oleh pulse dan ask dari materi, jadi gabungkan blok juara
const merged = [];
for (const b of blocks) {
  if (juara(b)) { const last = merged[merged.length-1]; if (last && juara(last)) { last.n += b.n; last.ids.push(...b.ids); continue; } }
  merged.push({...b});
}
let tooMany = 0;
for (const b of merged) {
  if (juara(b)) { if (b.n !== 5) errs.push(`blok juara berisi ${b.n} soal (harus 5)`); continue; }
  if (b.n > 2) { errs.push(`blok kuis ${b.ids.join(",")} berisi ${b.n} kuis berurutan`); tooMany++; }
}
// 3. minimal 3 materi di antara blok
const regular = blocks.filter(b => !juara(b));
const all = blocks;
for (let i = 1; i < all.length; i++) {
  const a = all[i-1], b = all[i];
  const from = a.start + a.n, to = b.start;
  let cnt = 0; for (let k = from; k < to; k++) if (isTeach(kinds[k])) cnt++;
  const bothJuara = juara(a) && juara(b);
  if (!bothJuara && cnt < 3) errs.push(`antara blok ${a.ids.join(",")} dan ${b.ids.join(",")} hanya ${cnt} slide materi (minimal 3)`);
}
// juara didahului minimal 3 materi
const jb = all.find(juara);
if (jb) { let cnt = 0; for (let k = jb.start-1; k >= 0 && cnt < 3; k--) { if (isTeach(kinds[k])) cnt++; else if (kinds[k]==="kuis") break; } if (cnt < 3) errs.push("kuis juara tidak didahului 3 slide materi"); }
// 4. poll dan kata tidak lebih dari 2 berurutan
let run = 0;
kinds.forEach((k,i) => { if (k==="poll" || k==="kata") { run++; if (run > 2) errs.push(`lebih dari 2 interaksi berurutan di slide ${i+1}`); } else run = 0; });
// 4b. slide bab: tepat satu per bagian, nomor berurutan, agenda ada dan berada sebelum bab pertama
const babs = SLIDES.filter(s => s.type==="bab");
babs.forEach((b,i) => { if (!b.bagian || b.bagian.n !== i+1) errs.push(`bab ${b.id}: nomor bagian harus ${i+1}`); if (!b.belajar) errs.push(`bab ${b.id}: belajar kosong`); });
if (new Set(babs.map(b => b.bagian && b.bagian.nama)).size !== babs.length) errs.push("nama bagian ganda");
const ia = SLIDES.findIndex(s => s.type==="agenda");
if (ia < 0) errs.push("slide agenda tidak ada"); else if (babs.length && ia > SLIDES.indexOf(babs[0])) errs.push("agenda harus sebelum bab pertama");
for (let i = 1; i < SLIDES.length; i++) if (SLIDES[i].type==="bab" && SLIDES[i-1].type==="bab") errs.push("dua slide bab berurutan");
// 5. total durasi
const total = SLIDES.reduce((a,s) => a + (s.dur || 0), 0);
if (total !== 210) errs.push(`total durasi ${total} menit (harus 210)`);
// 6. catatan
SLIDES.forEach(s => { if (!s.notes || s.notes.length < 40) errs.push(`catatan pemateri slide ${s.id} terlalu pendek`); if (isTeach(KIND[s.type]) && s.type!=="game" && !s.id) errs.push("slide materi tanpa id"); });
// 7. jumlah kuis
if (quizzes.length < QUIZ_V11) errs.push(`jumlah kuis ${quizzes.length} kurang dari ${QUIZ_V11} (v1.1)`);
const counts = {}; kinds.forEach(k => counts[k] = (counts[k]||0)+1);
console.log("Slide:", SLIDES.length, "| kuis:", quizzes.length, "| durasi:", total, "menit |", JSON.stringify(counts));
console.log("Bagian:", babs.map(b => b.bagian.n + "=" + b.bagian.nama).join(" | "));
console.log("Blok kuis:", all.map(b => b.ids.join("+")).join("  "));
if (errs.length) { console.log("RITME-LINT GAGAL:\n- " + errs.join("\n- ")); process.exit(1); }
console.log("RITME-LINT: LULUS");
