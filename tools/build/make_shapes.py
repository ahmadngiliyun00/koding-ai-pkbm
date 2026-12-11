import random, math, os, zipfile, shutil
from PIL import Image, ImageDraw
random.seed(12)
OUT = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/bentuk"
shutil.rmtree(OUT, ignore_errors=True)
for k in ["Lingkaran","Persegi","Segitiga","uji"]: os.makedirs(f"{OUT}/{k}")
BG = [(246,249,255),(255,244,214),(224,240,255),(236,255,236),(255,230,230),(240,240,240),(255,255,255)]
FG = [(21,128,61),(29,78,216),(249,115,22),(190,24,93),(11,27,58),(124,58,237),(202,138,4)]
def draw(kind, i, path):
    S = 224
    bg = random.choice(BG); fg = random.choice([c for c in FG if sum(abs(a-b) for a,b in zip(c,bg))>150])
    im = Image.new("RGB", (S,S), bg); d = ImageDraw.Draw(im)
    r = random.randint(34, 78); cx = random.randint(r+22, S-r-22); cy = random.randint(r+22, S-r-22)
    ang = random.uniform(0, 360)
    if kind=="Lingkaran":
        d.ellipse([cx-r,cy-r,cx+r,cy+r], fill=fg)
    else:
        n = 4 if kind=="Persegi" else 3
        rr = r*1.2 if n==4 else r*1.1
        off = 45 if n==4 else -90
        pts = [(cx+rr*math.cos(math.radians(ang+k*360/n+off)), cy+rr*math.sin(math.radians(ang+k*360/n+off))) for k in range(n)]
        d.polygon(pts, fill=fg)
    for _ in range(random.randint(0,3)):
        x,y = random.randint(0,S), random.randint(0,S); q = random.randint(2,6)
        d.ellipse([x,y,x+q,y+q], fill=tuple(min(255,c+40) for c in bg))
    im.save(path)
for k in ["Lingkaran","Persegi","Segitiga"]:
    for i in range(40): draw(k, i, f"{OUT}/{k}/{k.lower()}-{i+1:02d}.png")
for i,k in enumerate(["Lingkaran","Persegi","Segitiga","Lingkaran","Persegi","Segitiga"]): draw(k, i, f"{OUT}/uji/uji-{i+1}-{k.lower()}.png")
z = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/misi-assets/bentuk.zip"
if os.path.exists(z): os.remove(z)
with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, _, files in os.walk(OUT):
        for f in sorted(files):
            p = os.path.join(root, f); zf.write(p, os.path.relpath(p, os.path.dirname(OUT)))
print(os.path.getsize(z)//1024, "KB", sum(len(f) for _,_,f in os.walk(OUT)), "gambar")
