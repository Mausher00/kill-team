#!/usr/bin/env python3
"""Genera el logo y los iconos de Kill Zone a partir de herramientas/logo/fuente/ (logo.png e icono.png,
hechos con ComfyUI / Flux 2 Klein sobre fondo negro).
Uso:  python3 herramientas/logo/generar.py     (después, herramientas/pwa/generar_sw.py)
Salidas en imagenes/app/: logo-kz.webp, logo-kz-sm.webp, icono-192/512, icono-maskable-512, apple-touch-icon
"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
SRC, OUT = Path(__file__).parent / 'fuente', ROOT / 'imagenes' / 'app'
FONDO = (10, 10, 10)

def brillo(im):
    r, g, b = im.split()
    return ImageChops.lighter(ImageChops.lighter(r, g), b)

def recortar(im):
    """Quita el negro exterior (conectado con el borde) y ajusta al contenido."""
    m = brillo(im).point(lambda v: 255 if v < 26 else 0)
    ImageDraw.floodfill(m, (0, 0), 128)
    a = m.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.GaussianBlur(.8))
    im = im.copy(); im.putalpha(a)
    return im.crop(a.point(lambda v: 255 if v > 60 else 0).getbbox())

logo = recortar(Image.open(SRC / 'logo.png').convert('RGB'))
for w, name in ((937, 'logo-kz.webp'), (440, 'logo-kz-sm.webp')):
    im = logo.resize((w, round(w * logo.height / logo.width)), Image.LANCZOS)
    im.save(OUT / name, quality=90, method=6); print(name, im.size)

ico = Image.open(SRC / 'icono.png').convert('RGB')
ico = ico.crop(brillo(ico).point(lambda v: 255 if v > 60 else 0).getbbox())

def icono(size, escala, redondo):
    S = 1024
    k = S * escala / max(ico.size)
    e = ico.resize((round(ico.width * k), round(ico.height * k)), Image.LANCZOS)
    im = Image.new('RGB', (S, S), FONDO)
    e = ImageChops.lighter(e, Image.new('RGB', e.size, FONDO))
    im.paste(e, ((S - e.width) // 2, (S - e.height) // 2))
    if redondo:
        a = Image.new('L', (S * 2, S * 2), 0)
        ImageDraw.Draw(a).rounded_rectangle((32, 32, S * 2 - 32, S * 2 - 32), radius=400, fill=255)
        im.putalpha(a.resize((S, S), Image.LANCZOS))
    return im.resize((size, size), Image.LANCZOS)

for size, name, escala, redondo in ((512, 'icono-512.png', .86, True), (192, 'icono-192.png', .86, True),
                                    (512, 'icono-maskable-512.png', .78, False), (180, 'apple-touch-icon.png', .86, False)):
    icono(size, escala, redondo).save(OUT / name, optimize=True)
