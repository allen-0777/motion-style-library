#!/usr/bin/env python3
"""Rebuild the small font subsets in assets/ from the characters used in scenes/main.ts.

Why: Mografy loads every registered font on open, so we ship only the glyphs the demo copy needs (about 20-60 KB each
instead of 4-5 MB). If you change the copy to characters that are not in the subset, run this script again.

Usage (from the example folder, needs `pip install fonttools`):
  python3 tools/make_fonts.py --sans  --extra "要額外加入的字"      # Noto Sans CJK TC Bold
  python3 tools/make_fonts.py --serif                               # Noto Serif CJK TC Bold
  python3 tools/make_fonts.py --mono                                # Noto Sans Mono CJK TC Bold
Source fonts (SIL OFL 1.1): Noto CJK from https://github.com/notofonts/noto-cjk (the .ttc files). On Debian/Ubuntu they
are in /usr/share/fonts/opentype/noto/ (package fonts-noto-cjk); pass another location with --sans-src/--serif-src/--mono-src.
"""
import argparse, pathlib, sys
from fontTools.ttLib import TTCollection, TTFont
from fontTools import subset

ap = argparse.ArgumentParser()
for k in ('sans', 'serif', 'mono'): ap.add_argument('--' + k, action='store_true'); ap.add_argument(f'--{k}-src', default='')
ap.add_argument('--extra', default='')
a = ap.parse_args()
root = pathlib.Path(__file__).resolve().parent.parent
D = '/usr/share/fonts/opentype/noto/'
SRC = {'sans': (a.sans_src or D + 'NotoSansCJK-Bold.ttc', 'Noto Sans CJK TC', 'NotoSansCJKtc-Bold-film.otf'),
       'serif': (a.serif_src or D + 'NotoSerifCJK-Bold.ttc', 'Noto Serif CJK TC', 'NotoSerifCJKtc-Bold-film.otf'),
       'mono': (a.sans_src or D + 'NotoSansCJK-Bold.ttc', 'Noto Sans Mono CJK TC', 'NotoSansMonoCJKtc-Bold-film.otf')}
text = set((root / 'scenes' / 'main.ts').read_text('utf-8')) | set(a.extra)
text = {c for c in text if ord(c) > 0x7E} | {chr(i) for i in range(0x20, 0x7F)}
(root / 'assets').mkdir(exist_ok=True)
for k, (path, fam, out) in SRC.items():
    if not getattr(a, k): continue
    if path.lower().endswith('.ttc'):
        idx = next(i for i, f in enumerate(TTCollection(path).fonts) if f['name'].getDebugName(1) == fam)
    else: idx = -1
    opt = subset.Options(); opt.layout_features = ['*']; opt.name_IDs = ['*']; opt.notdef_outline = True; opt.glyph_names = False
    f = TTFont(path, fontNumber=idx) if idx >= 0 else TTFont(path)
    s = subset.Subsetter(opt); s.populate(text=''.join(text)); s.subset(f)
    f.save(root / 'assets' / out)
    miss = [c for c in text if ord(c) > 0x7E and ord(c) not in f.getBestCmap()]
    print(k, '->', out, (root / 'assets' / out).stat().st_size // 1024, 'KB', 'missing:', ''.join(miss))
