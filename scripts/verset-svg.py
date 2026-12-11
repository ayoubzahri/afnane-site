# Versets du site en SVG : le texte uthmani exact de src/lib/coran.ts (jamais retouché), mis en forme par HarfBuzz
# avec la police officielle du Complexe du roi Fahd (KFGQPC Uthmanic Script HAFS, celle de quran.com, faite pour ce
# codage), puis converti en tracés. Le rendu ne dépend plus des polices du téléphone. Écrit src/lib/coran-svg.ts.
# Police : paquet npm kfgqpc-uthmanic-script-hafs-regular (arabic.otf), utilisée ici seulement, jamais publiée.
# Usage : pip install uharfbuzz fonttools ; npm pack kfgqpc-uthmanic-script-hafs-regular (extraire arabic.otf)
#         python3 scripts/verset-svg.py chemin/vers/arabic.otf
import io, json, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/hafs/package/arabic.otf"
CHIFFRES = "٠١٢٣٤٥٦٧٨٩"
num = lambda n: "".join(CHIFFRES[int(c)] for c in str(n))

src = open("src/lib/coran.ts", encoding="utf8").read()
afnane = re.search(r'afnaneVerset = \{ ref: "55:48", texte: "([^"]+)"', src).group(1)
alaq = re.findall(r'^    "([^"]+)",$', re.search(r"versets: \[(.*?)\]", src, re.S).group(0), re.M)
assert len(alaq) == 5

tt = TTFont(FONT); buf = io.BytesIO(); tt.save(buf)
face = hb.Face(buf.getvalue()); font = hb.Font(face)
gs = tt.getGlyphSet(); order = tt.getGlyphOrder(); asc = tt["hhea"].ascent

def svg(texte, n, label):
    # Le numéro seul après le verset : cette police le dessine dans son médaillon de fin de verset
    b = hb.Buffer(); b.add_str(texte + " " + num(n)); b.guess_segment_properties(); hb.shape(font, b, {})
    x = 0; paths = []; boites = []
    for info, pos in zip(b.glyph_infos, b.glyph_positions):
        g = order[info.codepoint]; assert g != ".notdef", texte
        t = (1, 0, 0, -1, x + pos.x_offset, asc - pos.y_offset)
        pen = SVGPathPen(gs); bp = BoundsPen(gs)
        gs[g].draw(TransformPen(pen, t)); gs[g].draw(TransformPen(bp, t))
        if pen.getCommands(): paths.append(pen.getCommands())
        if bp.bounds: boites.append(bp.bounds)
        x += pos.x_advance
    m = 40
    x0 = min(b[0] for b in boites) - m; x1 = max(b[2] for b in boites) + m
    y0, y1 = 300, 2780  # bande verticale commune : tous les versets à la même échelle
    y0 = min(y0, min(b[1] for b in boites) - m); y1 = max(y1, max(b[3] for b in boites) + m)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{round(x0)} {round(y0)} {round(x1 - x0)} {round(y1 - y0)}" '
            f'role="img" aria-label="{label}"><path fill="currentColor" d="{" ".join(paths)}"/></svg>')

out = {"afnane": svg(afnane, 48, afnane), "alAlaq": [svg(v, i + 1, v) for i, v in enumerate(alaq)]}
ts = ("// Généré par scripts/verset-svg.py depuis src/lib/coran.ts : NE PAS MODIFIER À LA MAIN.\n"
      f"export const versetAfnaneSvg = {json.dumps(out['afnane'], ensure_ascii=False)};\n"
      f"export const alAlaqSvg: string[] = {json.dumps(out['alAlaq'], ensure_ascii=False, indent=2)};\n")
open("src/lib/coran-svg.ts", "w", encoding="utf8").write(ts)
print("ok", len(ts))
