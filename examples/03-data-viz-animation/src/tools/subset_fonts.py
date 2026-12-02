#!/usr/bin/env python3
"""Rebuild assets/DemoSans-*.otf (and DemoSerif-Bold.otf when present) so they contain every character your scene uses.

Why: the fonts shipped with this example are tiny subsets of Noto Sans / Serif CJK TC (SIL OFL 1.1) that hold only the
demo copy. When you change the on-screen text, run this script from the project folder, otherwise new characters show as blanks.

    pip install fonttools
    python3 tools/subset_fonts.py                       # uses /usr/share/fonts/opentype/noto/*.ttc
    python3 tools/subset_fonts.py --sans-bold X.ttc --sans-regular Y.ttc --serif-bold Z.ttc   # other paths (.ttc or .otf)
Download the full Noto CJK fonts from https://github.com/notofonts/noto-cjk if you do not have them.
"""
import argparse, pathlib, re, sys
from fontTools import subset
from fontTools.ttLib import TTCollection, TTFont

NOTO = pathlib.Path('/usr/share/fonts/opentype/noto')
ap = argparse.ArgumentParser()
ap.add_argument('--sans-bold', default=str(NOTO / 'NotoSansCJK-Bold.ttc'))
ap.add_argument('--sans-regular', default=str(NOTO / 'NotoSansCJK-Regular.ttc'))
ap.add_argument('--serif-bold', default=str(NOTO / 'NotoSerifCJK-Bold.ttc'))
a = ap.parse_args()
root = pathlib.Path(__file__).resolve().parent.parent

chars = set(chr(c) for c in range(0x20, 0x7F))
for f in (root / 'scenes').rglob('*'):
    if f.is_file() and f.suffix in ('.ts', '.json'):
        chars |= {ch for ch in f.read_text('utf-8') if ord(ch) > 0x7E}
chars |= {'，', '。', '、', '！', '？', '：', '「', '」', '（', '）'}

def load(path):
    p = pathlib.Path(path)
    if p.suffix.lower() == '.ttc':
        for font in TTCollection(str(p)).fonts:
            if 'TC' in font['name'].getDebugName(1) or 'TC' in (font['name'].getDebugName(4) or ''):
                return font
        return TTCollection(str(p)).fonts[0]
    return TTFont(str(p))

def cut(src, out):
    if not pathlib.Path(src).exists():
        print('! missing', src); return
    opts = subset.Options(); opts.layout_features = ['*']; opts.name_IDs = ['*']; opts.notdef_outline = True
    font = load(src); sub = subset.Subsetter(opts); sub.populate(text=''.join(sorted(chars))); sub.subset(font)
    (root / 'assets').mkdir(exist_ok=True); font.save(str(root / 'assets' / out))
    print(f'{out}: {(root / "assets" / out).stat().st_size / 1024:.0f} KB, {len(chars)} characters')

cut(a.sans_bold, 'DemoSans-Bold.otf'); cut(a.sans_regular, 'DemoSans-Regular.otf')
if any('fam: SERIF' in f.read_text('utf-8') for f in (root / 'scenes').glob('*.ts')):
    cut(a.serif_bold, 'DemoSerif-Bold.otf')
