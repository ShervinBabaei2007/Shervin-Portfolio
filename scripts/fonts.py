"""Trims the self-hosted variable fonts to the weights the site uses, so each visit downloads less.

The Latin subsets come from the @fontsource-variable packages; this keeps every glyph and narrows the weight axis
(Geist, JetBrains Mono and Source Serif 4 to 400-700, Bricolage Grotesque to 500-700, keeping the optical-size axis
on Bricolage Grotesque and Source Serif 4), then writes WOFF2 files to src/assets/fonts/, which src/fonts.css loads.
Re-run after upgrading a font package or using a new weight. Requires fontTools with brotli: pip install fonttools brotli
Usage: python -I scripts/fonts.py
"""

import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parent.parent
packages = root / "node_modules" / "@fontsource-variable"
out = root / "src" / "assets" / "fonts"

# (source file, output name, weight range): the ranges match the font-weight values used in src/.
fonts = [
    ("geist/files/geist-latin-wght-normal.woff2", "geist-latin-wght-400-700.woff2", (400, 700)),
    (
        "bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2",
        "bricolage-grotesque-latin-opsz-wght-500-700.woff2",
        (500, 700),
    ),
    ("jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2", "jetbrains-mono-latin-wght-400-700.woff2", (400, 700)),
    (
        "source-serif-4/files/source-serif-4-latin-opsz-normal.woff2",
        "source-serif-4-latin-opsz-wght-400-700.woff2",
        (400, 700),
    ),
]

out.mkdir(parents=True, exist_ok=True)
for source, name, (low, high) in fonts:
    font = TTFont(packages / source)
    trimmed = instantiateVariableFont(font, {"wght": (low, high)})
    trimmed.flavor = "woff2"
    trimmed.save(out / name)
    before, after = (packages / source).stat().st_size, (out / name).stat().st_size
    print(f"{name}: {before // 1024} KB -> {after // 1024} KB", file=sys.stderr)
