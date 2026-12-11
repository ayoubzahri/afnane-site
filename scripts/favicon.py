# Favicons depuis l'emblème officiel sans texte (public/images/logo-source/logo-embleme@7x.png).
# Usage : python3 scripts/favicon.py
from PIL import Image
src = Image.open("public/images/logo-source/logo-embleme@7x.png").convert("RGBA")
def carre(taille, marge=0.0, fond=None):
    c = Image.new("RGBA", (taille, taille), fond or (0, 0, 0, 0))
    inner = round(taille * (1 - 2 * marge))
    im = src.copy(); im.thumbnail((inner, inner), Image.LANCZOS)
    c.alpha_composite(im, ((taille - im.width) // 2, (taille - im.height) // 2))
    return c
carre(32).save("public/favicon-32.png", optimize=True)
carre(48).save("public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
carre(180, 0.14, (15, 14, 12, 255)).convert("RGB").save("public/apple-touch-icon.png", optimize=True)
carre(192, 0.14, (15, 14, 12, 255)).save("public/icon-192.png", optimize=True)
carre(512, 0.14, (15, 14, 12, 255)).save("public/icon-512.png", optimize=True)
print("ok")
