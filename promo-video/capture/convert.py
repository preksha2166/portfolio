"""Shrinks the raw PNG captures into the JPEGs the video uses (public/img)."""
from PIL import Image
import glob, os
here = os.path.dirname(os.path.abspath(__file__))
dst = os.path.join(here, "..", "public", "img")
os.makedirs(dst, exist_ok=True)
for f in glob.glob(os.path.join(here, "raw", "*.png")):
    im = Image.open(f).convert("RGB")
    name = os.path.basename(f)[:-4]
    maxw = 900 if name == "fullpage" else (1300 if name.startswith("m-") else 2400)
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(os.path.join(dst, name + ".jpg"), quality=92, optimize=True)
    print(name, im.size)
