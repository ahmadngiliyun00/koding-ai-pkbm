import glob,re,sys
from PIL import Image, ImageDraw
def sheet(name,out,cols,w):
    fs = sorted(glob.glob(f"kf/{name}_*.png"), key=lambda f: float(re.search(r'_(\d+(?:_\d+)?)\.png',f).group(1).replace('_','.')))
    ims=[]
    for f in fs:
        t=re.search(r'_(\d+(?:_\d+)?)\.png',f).group(1).replace('_','.')
        im=Image.open(f).convert("RGB"); h=int(im.height*w/im.width); im=im.resize((w,h))
        ImageDraw.Draw(im).rectangle([0,0,90,22],fill=(11,27,58)); ImageDraw.Draw(im).text((6,5),f"{t} detik",fill=(255,255,255))
        ims.append(im)
    rows=(len(ims)+cols-1)//cols; H=ims[0].height
    S=Image.new("RGB",(cols*w+(cols+1)*6,rows*H+(rows+1)*6),(200,205,215))
    for i,im in enumerate(ims): S.paste(im,(6+(i%cols)*(w+6),6+(i//cols)*(H+6)))
    S.save(out,quality=85)
import os; os.makedirs("/Users/ahmadngiliyun/Sites/koding-ai-pkbm/laporan-visual",exist_ok=True)
L="/Users/ahmadngiliyun/Sites/koding-ai-pkbm/laporan-visual/"
sheet("besar1920",L+"konfeti-besar.jpg",3,620)
sheet("sedang1920",L+"konfeti-sedang.jpg",3,620)
sheet("kecil390",L+"konfeti-kecil-hp.jpg",6,200)
