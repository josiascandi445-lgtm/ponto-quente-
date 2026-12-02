"""PNG transparente (assets-src/png) -> WebP com alfa (public/img). Uso: python3 tools/export-webp.py"""
import glob, os
from PIL import Image
os.makedirs("public/img", exist_ok=True)
tot = 0
for f in sorted(glob.glob("assets-src/png/*.png")):
    im = Image.open(f).convert("RGBA")
    name = os.path.splitext(os.path.basename(f))[0].replace("_", "-")
    out = f"public/img/{name}.webp"
    im.save(out, "WEBP", quality=88, method=6, alpha_quality=95)
    tot += os.path.getsize(out)
    print(out, im.size, os.path.getsize(out) // 1024, "KB")
print("total", tot // 1024, "KB")
