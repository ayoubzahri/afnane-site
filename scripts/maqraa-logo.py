# Logo Maqraat Afnane sur fond transparent (couleurs intactes) + version toute blanche pour le thème sombre.
# Source : public/images/maqraa-afnane.jpg (fond blanc). « Couleur vers alpha » depuis le blanc, comme GIMP.
# Usage : python3 scripts/maqraa-logo.py
from PIL import Image
import numpy as np
src = Image.open("public/images/maqraa-afnane.jpg").convert("RGB")
a = np.asarray(src).astype(np.float32)
alpha = (255 - a).max(axis=2) / 255.0            # distance au blanc
alpha[alpha < 0.04] = 0                          # bruit JPEG du fond
safe = np.where(alpha > 0, alpha, 1)[..., None]
rgb = 255 - (255 - a) / safe                     # couleur d'origine, sans le blanc mélangé
rgba = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype(np.uint8)
img = Image.fromarray(rgba, "RGBA")
bbox = img.getbbox(); img = img.crop(bbox)
img = img.resize((480, round(img.height * 480 / img.width)), Image.LANCZOS)
img.save("public/images/maqraa-afnane.png", optimize=True)
blanc = np.zeros_like(np.asarray(img)); blanc[..., :3] = 255; blanc[..., 3] = np.clip(np.asarray(img)[..., 3].astype(np.float32) / 0.3, 0, 255).astype(np.uint8)  # tout blanc, opaque
Image.fromarray(blanc, "RGBA").save("public/images/maqraa-afnane-blanc.png", optimize=True)
print(img.size)
