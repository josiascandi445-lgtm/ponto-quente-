"""
Remoção de fundo branco -> PNG com transparência real.
Uso: python3 tools/cutout.py <pasta_com_jpgs>
Método: flood-fill a partir das bordas (só o fundo ligado ao exterior),
suavização do alfa e descontaminação da cor nos bordos (sem halo branco).
"""
import sys, glob, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

def cutout(img, thr=238):
    a = np.asarray(img.convert("RGB")).astype(np.float32)
    near_white = a.min(axis=2) >= thr
    lab, n = ndi.label(near_white)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    fg = ~bg
    fg = ndi.binary_opening(fg, iterations=1)
    fg = ndi.binary_fill_holes(fg)
    lab2, n2 = ndi.label(fg)
    if n2:
        sizes = ndi.sum(fg, lab2, range(1, n2 + 1))
        keep = [i + 1 for i, s in enumerate(sizes) if s >= 60]
        fg = np.isin(lab2, keep)
    fg = ndi.binary_erosion(fg, iterations=1)
    alpha = ndi.gaussian_filter(fg.astype(np.float32), 0.9)
    alpha = np.clip((alpha - 0.15) / 0.7, 0, 1)
    core = ndi.binary_erosion(fg, iterations=3)
    idx = ndi.distance_transform_edt(~core, return_distances=False, return_indices=True)
    rgb = a[idx[0], idx[1]]
    edge_zone = (alpha > 0) & (~core)
    out = a.copy()
    out[edge_zone] = rgb[edge_zone]
    rgba = np.dstack([out, alpha * 255]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA"), fg

def trim(im, pad=6):
    bb = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if not bb: return im
    l, t, r, b = bb
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))

def split(im, fg, min_area=4000):
    lab, n = ndi.label(ndi.binary_erosion(fg, iterations=2))
    objs = ndi.find_objects(lab)
    items = []
    for i, sl in enumerate(objs):
        if sl is None: continue
        mask = ndi.binary_dilation(lab == i + 1, iterations=3) & fg
        if mask.sum() < min_area: continue
        al = np.asarray(im.getchannel("A")).copy()
        al[~mask] = 0
        part = im.copy()
        part.putalpha(Image.fromarray(al))
        crop = part.crop((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop))
        items.append((sl, trim(crop)))
    items.sort(key=lambda t: (round(t[0][0].start / 150), t[0][1].start))
    return [p for _, p in items]

def defringe(label, p):
    """Remove restos de itens vizinhos que ficaram colados no bordo inferior."""
    a = np.asarray(p).copy()
    h = a.shape[0]
    band = np.zeros(a.shape[:2], bool); band[h - 16:, :] = True
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    if label == "egg":
        bad = band & (r > 190) & (g > 120) & (g < 200) & (b < 90)
    elif label == "tomato":
        bad = band & (g > r)
    else:
        return p
    bad = ndi.binary_dilation(bad, iterations=2) & band
    a[bad, 3] = 0
    return trim(Image.fromarray(a, "RGBA"))

SHEETS = {
    # folha 6d12ae (sem marcas de água visíveis)
    "6d12ae": {
        "bun_top": (0, 0, 372, 350), "bun_bottom": (372, 0, 736, 350),
        "tomato": (0, 350, 340, 650), "egg": (360, 350, 736, 662),
        "lettuce": (0, 640, 350, 980), "cheese": (352, 664, 736, 1003),
        "patty": (0, 975, 350, 1308), "cucumber": (390, 1005, 736, 1308),
    },
    # folha b9b1bd (hambúrguer: só aproveitamos a cebola; o disco de carne tem marca de água)
    "b9b1bd": {
        "onion": (380, 0, 736, 330), "lettuce_b": (0, 0, 380, 330),
        "patty_wm": (380, 990, 736, 1308),
    },
}

def largest(fg):
    lab, n = ndi.label(fg)
    if n <= 1: return fg
    sizes = ndi.sum(fg, lab, range(1, n + 1))
    return lab == (int(np.argmax(sizes)) + 1)

if __name__ == "__main__":
    src = sys.argv[1]
    out = "assets-src/png"
    os.makedirs(out, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(src, "*.jpg"))):
        name = os.path.splitext(os.path.basename(f))[0][:6]
        im = Image.open(f).convert("RGB")
        if name in SHEETS:
            for label, box in SHEETS[name].items():
                rgba, fg = cutout(im.crop(box))
                al = np.asarray(rgba.getchannel("A")).copy()
                core = largest(ndi.binary_erosion(fg, iterations=4))
                al[~(ndi.binary_dilation(core, iterations=5) & fg)] = 0
                rgba.putalpha(Image.fromarray(al))
                p = trim(rgba)
                p = defringe(label, p)
                p.save(f"{out}/ing_{label}.png", optimize=True)
                print("ing", label, p.size)
        else:
            rgba, fg = cutout(im)
            full = trim(rgba)
            full.save(f"{out}/raw_{name}.png", optimize=True)
            print(name, im.size, "->", full.size)
