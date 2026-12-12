import sys, glob, re
from PIL import Image, ImageChops
import numpy as np
from scipy import ndimage
def frames(name):
    fs = sorted(glob.glob(f"kf/{name}_*.png"), key=lambda f: float(re.search(r'_(\d+(?:_\d+)?)\.png',f).group(1).replace('_','.')))
    return fs
for name, base_t in [("besar1920","11"),("besar1440","9"),("sedang1920","7"),("kecil390","5")]:
    fs = frames(name); base = np.array(Image.open(fs[-1]).convert("RGB")).astype(int)
    print(name)
    for f in fs[:-1]:
        t = re.search(r'_(\d+(?:_\d+)?)\.png',f).group(1).replace('_','.')
        a = np.array(Image.open(f).convert("RGB")).astype(int)
        d = np.abs(a-base).sum(axis=2) > 90
        h,w = d.shape
        lab,n = ndimage.label(d)
        sizes = ndimage.sum(d, lab, range(1,n+1)) if n else []
        big = [s for s in sizes if s>=40]
        # lebar rata-rata bounding box
        objs = ndimage.find_objects(lab)
        ws = [o[1].stop-o[1].start for o,s in zip(objs,sizes) if s>=40]
        print(f"  t={t:>4}  persen={100*d.mean():5.2f}  kiri={100*d[:,:w//2].mean():5.2f} kanan={100*d[:,w//2:].mean():5.2f} atas1/3={100*d[:h//3].mean():5.2f}  partikel~{len(big)} lebar_med={np.median(ws) if ws else 0:.0f}")
