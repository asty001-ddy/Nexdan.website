#!/usr/bin/env python3
"""Rebuild the self-hosted web fonts in src/assets/fonts/ from the Fontsource packages.

Why: the site needs only Arabic and Latin. Fontsource's Arabic files also carry Urdu, Persian,
Arabic Extended and presentation-form code points that Saudi Arabic copy never uses, and its CSS
adds Cyrillic, Latin Extended and Vietnamese faces (some inlined as base64 into every page).

What it does:
  - Arabic faces: subset to the core Arabic block (U+0600-06FF) plus joiners, the dotted circle
    and a few honorific ligatures. Shaping (GSUB/GPOS) and hinting are kept, so text renders
    exactly as before; the contextual forms are kept through the layout closure.
  - Latin faces: copied unchanged (Fontsource's Latin subset is already tight).
  - woff2 only (every supported browser reads it).

  - Label faces: English pages show Arabic only in the language switch ("ع" in the header,
    "العربية" in the footer). Two tiny subsets cover those words (and "عربي"), so English pages
    no longer download the full Arabic faces (about 60 KB) for eight glyphs. If the switch
    label changes to letters outside LABEL_TEXT, add them here and re-run.

The unicode-range values in src/styles/fonts.css must match ARABIC / LATIN below.
Needs fonttools and brotli:  pip install fonttools brotli
Run from the repo root:      python3 scripts/subset-fonts.py
Optional --unhinted drops TrueType hinting from every face (about 25% smaller Plex files; text
looks the same on phones and Macs, slightly softer on Windows at small sizes). Not used by
default: see nexdan-work/perf-notes.md.
Both fonts are SIL OFL 1.1 without Reserved Font Names, so subsets may keep their names.
"""
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NM = ROOT / 'node_modules'
OUT = ROOT / 'src' / 'assets' / 'fonts'

ARABIC = 'U+0600-06FF,U+200C-200F,U+2010-2011,U+204F,U+25CC,U+2E41,U+FD3E-FD3F,U+FDF2,U+FDFA,U+FDFC-FDFD'

# Letters of the language-switch labels (see src/i18n/site.ts langSwitch); shaping closure kept.
LABEL_TEXT = 'العربية عربي'

PLEX = NM / '@fontsource' / 'ibm-plex-sans-arabic' / 'files'
ALEX = NM / '@fontsource-variable' / 'alexandria' / 'files'

JOBS = [
    # (source, output, subset to Arabic?)
    (ALEX / 'alexandria-arabic-wght-normal.woff2', 'alexandria-arabic-wght.woff2', True),
    (ALEX / 'alexandria-latin-wght-normal.woff2', 'alexandria-latin-wght.woff2', False),
]
for w in (400, 500, 600):
    JOBS.append((PLEX / f'ibm-plex-sans-arabic-arabic-{w}-normal.woff2', f'plex-arabic-{w}.woff2', True))
    JOBS.append((PLEX / f'ibm-plex-sans-arabic-latin-{w}-normal.woff2', f'plex-latin-{w}.woff2', False))

HINTING = [] if '--unhinted' not in sys.argv else ['--no-hinting']

OUT.mkdir(parents=True, exist_ok=True)
for src, name, arabic in JOBS:
    dst = OUT / name
    if arabic or HINTING:
        subprocess.run([
            'pyftsubset', str(src), f'--unicodes={ARABIC}' if arabic else '--unicodes=*',
            "--layout-features=*", "--name-IDs=*", '--flavor=woff2', f'--output-file={dst}', *HINTING,
        ], check=True)
    else:
        shutil.copyfile(src, dst)
    print(f'{name:32} {src.stat().st_size:7,} -> {dst.stat().st_size:7,} bytes')

for src, name in [
    (ALEX / 'alexandria-arabic-wght-normal.woff2', 'label-alexandria-arabic-wght.woff2'),
    (PLEX / 'ibm-plex-sans-arabic-arabic-400-normal.woff2', 'label-plex-arabic-400.woff2'),
]:
    dst = OUT / name
    subprocess.run([
        'pyftsubset', str(src), f'--text={LABEL_TEXT}', "--layout-features=*",
        "--name-IDs=*", '--flavor=woff2', f'--output-file={dst}', *HINTING,
    ], check=True)
    print(f'{name:32} {src.stat().st_size:7,} -> {dst.stat().st_size:7,} bytes')
