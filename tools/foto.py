# Фото для обложки в цветах сайта: python3 tools/foto.py исходник public/foto/<id>.webp [слева,сверху,справа,снизу в долях]
import sys
from PIL import Image, ImageOps

src, out = sys.argv[1:3]
im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
if len(sys.argv) > 3:
    l, t, r, b = map(float, sys.argv[3].split(','))
    im = im.crop((int(l * im.width), int(t * im.height), int(r * im.width), int(b * im.height)))
im = ImageOps.fit(im, (1600, 900), Image.LANCZOS)
gray = ImageOps.autocontrast(ImageOps.grayscale(im), cutoff=1)
tone = ImageOps.colorize(gray, black='#0b0f14', mid='#3f6f70', white='#dcf5ec', midpoint=105)
Image.blend(tone, im, 0.12).save(out, 'WEBP', quality=80, method=6)
