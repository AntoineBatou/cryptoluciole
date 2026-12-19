"""Convertit les figures SVG d'un dossier en module TS pour le site.

Usage : python3 drafts/articles/convert_figures.py <dossier_figures> <ts_sortie> <NOM_CONST> <slug>

Chaque figN.svg devient l'entrée « <slug>-N ». Les id et les classes sont préfixés :
plusieurs SVG dans une même page partageraient sinon leurs filtres et leurs styles.
"""
import glob, json, os, re, sys

src, out, const, slug = sys.argv[1:5]
figs = {}
for f in glob.glob(os.path.join(src, "fig*.svg")):
    n = int(re.search(r"fig(\d+)\.svg$", f).group(1))
    s = open(f, encoding="utf-8").read()
    p = f"{slug}-{n}-"
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r'\bid="([^"]+)"', lambda m: f'id="{p}{m.group(1)}"', s)
    s = re.sub(r"url\(#([^)]+)\)", lambda m: f"url(#{p}{m.group(1)})", s)
    s = re.sub(r'href="#([^"]+)"', lambda m: f'href="#{p}{m.group(1)}"', s)
    s = re.sub(r"<style>(.*?)</style>", lambda m: "<style>" + re.sub(r"\.([a-zA-Z][\w-]*)(?=\s*[{,])", lambda c: f".{p}{c.group(1)}", m.group(1)) + "</style>", s, flags=re.S)
    s = re.sub(r'class="([^"]+)"', lambda m: 'class="' + " ".join(p + c for c in m.group(1).split()) + '"', s)
    s = s.replace("Newsreader,Georgia", "var(--font-serif),Newsreader,Georgia")
    figs[n] = re.sub(r"\n\s*", "\n", s).strip()
with open(out, "w", encoding="utf-8") as h:
    h.write("// GÉNÉRÉ par drafts/articles/convert_figures.py — ne pas éditer à la main.\n")
    h.write(f"export const {const}: Record<string, string> = {{\n")
    for n in sorted(figs):
        h.write(f'  "{slug}-{n}": {json.dumps(figs[n], ensure_ascii=False)},\n')
    h.write("};\n")
print(len(figs), "figures ->", out)
