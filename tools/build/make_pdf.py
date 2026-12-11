from PIL import JpegImagePlugin
from PIL import Image, ImageDraw, ImageFont
import math
A4 = (1654, 2339)  # 200 dpi
FP = "/System/Library/Fonts/Supplemental/Arial.ttf"; FB = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
def F(sz, b=False): return ImageFont.truetype(FB if b else FP, sz)
NAVY=(11,27,58); GREEN=(21,128,61); BLUE=(29,78,216); ORANGE=(249,115,22); LINE=(180,190,210)
def page(): im = Image.new("RGB", A4, "white"); return im, ImageDraw.Draw(im)
def wrap(d, text, font, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur+" "+w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines
def shape(d, kind, cx, cy, r, col):
    if kind=="o": d.ellipse([cx-r,cy-r,cx+r,cy+r], outline=col, width=10)
    elif kind=="s": d.rectangle([cx-r,cy-r,cx+r,cy+r], outline=col, width=10)
    else: d.polygon([(cx,cy-r*1.1),(cx+r*1.1,cy+r*0.8),(cx-r*1.1,cy+r*0.8)], outline=col, width=10)
# ---- Kartu Misi Tanpa Kamera ----
pages=[]
im,d = page()
d.text((100,100),"Misi 1 tanpa kamera: Jadilah AI", font=F(70,True), fill=NAVY)
d.text((100,200),"Pelatihan Koding dan Kecerdasan Artifisial - Mas Ilyun - PKBM Wina", font=F(34), fill=(70,80,110))
steps=["Gunting kartu bentuk di halaman berikut (lingkaran, persegi, segitiga). Gambar sendiri 6 kartu lagi per bentuk dengan gaya berbeda (besar, kecil, miring, warna lain).",
"Satu teman menjadi MESIN. Ia melihat kartu-kartu contoh yang sudah diberi nama bentuk, lalu menutup mata sebentar.",
"Teman lain menunjukkan KARTU BARU yang belum pernah dilihat mesin. Mesin menebak: lingkaran, persegi, atau segitiga.",
"Catat di lembar tebakan: tebakan mesin, benar atau salah, dan kenapa kalau salah.",
"Tukar peran sampai semua pernah jadi mesin.",
"Diskusi: kapan mesin salah tebak? Apakah karena contoh kurang banyak, gambar aneh, atau miring? Ini sama dengan AI di Teachable Machine."]
y=320
for i,t in enumerate(steps,1):
    d.ellipse([100,y,170,y+70], fill=GREEN); d.text((122,y+8), str(i), font=F(46,True), fill="white")
    for ln in wrap(d,t,F(40),1250): d.text((200,y+10), ln, font=F(40), fill=NAVY); y+=56
    y+=40
d.rounded_rectangle([100,y+20,1554,y+260], radius=30, outline=ORANGE, width=6)
for k,ln in enumerate(wrap(d,"Ingat: AI belajar dari contoh. Semakin banyak dan beragam contohnya, semakin baik tebakannya. Data kurang atau berat sebelah membuat AI keliru.",F(40,True),1300)): d.text((140,y+50+k*60), ln, font=F(40,True), fill=NAVY)
pages.append(im)
im,d = page()
d.text((100,80),"Kartu bentuk (gunting di garis)", font=F(60,True), fill=NAVY)
cols,rows=3,4; cw,ch=500,430; x0,y0=70,190
kinds=["o","s","t"]; cl=[GREEN,BLUE,ORANGE,NAVY]
for r in range(rows):
    for c in range(cols):
        x=x0+c*(cw+20); y=y0+r*(ch+20)
        d.rectangle([x,y,x+cw,y+ch], outline=LINE, width=3)
        k=kinds[c]; shape(d,k,x+cw//2,y+ch//2-20,[120,90,150,100][r],cl[(r+c)%4])
        d.text((x+20,y+ch-60),{"o":"Lingkaran","s":"Persegi","t":"Segitiga"}[k], font=F(36,True), fill=(90,100,130))
pages.append(im)
im,d = page()
d.text((100,80),"Lembar tebakan", font=F(60,True), fill=NAVY)
d.text((100,170),"Nama kelompok: ________________________   Mesin: ________________", font=F(38), fill=NAVY)
heads=["Kartu ke","Tebakan mesin","Benar / salah","Kenapa mesin salah?"]; xs=[100,330,780,1130,1554]
y=260
for i,h in enumerate(heads): d.text((xs[i]+10,y+14),h,font=F(34,True),fill=NAVY)
for r in range(0,16):
    yy=y+r*100
    d.line([100,yy,1554,yy],fill=LINE,width=3)
    if 0<r<15: d.text((xs[0]+40,yy+25),str(r),font=F(40),fill=(110,120,150))
for x in xs: d.line([x,y,x,y+1500],fill=LINE,width=3)
d.line([100,y+1500,1554,y+1500],fill=LINE,width=3)
pages.append(im)
[p.resize((551,780)).save(f"/private/tmp/claude-501/s/638102165326/scratchpad/pdfprev{i}.jpg") for i,p in enumerate(pages)]
pages[0].save("/Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/Kartu Misi Tanpa Kamera.pdf", save_all=True, append_images=pages[1:], resolution=200)
# ---- Kartu Jawaban ABC ----
pages=[]; im,d=page()
d.text((100,70),"Kartu Jawaban ABC (cadangan bila laptop atau jaringan bermasalah)", font=F(44,True), fill=NAVY)
d.text((100,135),"Gunting satu kartu per kelompok. Angkat huruf pilihan kelompok. Mas Ilyun mencatatnya lewat remote (tab Peserta).", font=F(30), fill=(70,80,110))
for g in range(8):
    c=g%2; r=g//2; x=80+c*790; y=230+r*520
    d.rectangle([x,y,x+740,y+470], outline=LINE, width=3)
    d.text((x+30,y+20),f"Kelompok {g+1}",font=F(48,True),fill=NAVY)
    for i,(ch,col) in enumerate([("A",GREEN),("B",ORANGE),("C",BLUE)]):
        bx=x+40+i*230; d.rounded_rectangle([bx,y+110,bx+200,y+420], radius=30, fill=col)
        d.text((bx+100,y+265),ch,font=F(170,True),fill="white" if ch!="B" else NAVY,anchor="mm")
pages.append(im)
pages[0].save("/Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/Kartu Jawaban ABC.pdf", resolution=200)
print("pdf ok")
