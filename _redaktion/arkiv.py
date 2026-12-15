"""Byg søgeregistret alene fra publicerede hovedhistorier i sitemappet."""
import html
import json
import re
from pathlib import Path


def skriv(root: Path, sider: list[Path]):
    register = []
    for side in sider:
        try:
            tekst = side.read_text(encoding="utf-8")
            metadata = re.search(r'<script type="application/ld\+json">(.*?)</script>', tekst, re.S)
            titel = re.search(r'<meta property="og:title" content="([^"]*)"', tekst)
            if not metadata or not titel or not re.fullmatch(r'[a-zA-Z0-9_-]+', side.stem):
                continue
            data = json.loads(metadata[1])
            register.append({
                'id': side.stem, 'rubrik': html.unescape(titel[1]),
                'resume': data.get('description', ''), 'kategori': data.get('articleSection', ''),
                'dato': (data.get('datePublished') or '')[:10],
            })
        except (OSError, ValueError):
            print(f'Kunne ikke indeksere {side.name}')
    register.sort(key=lambda a: a['dato'], reverse=True)
    fil = root / 'data/arkiv.json'
    fil.parent.mkdir(parents=True, exist_ok=True)
    fil.write_text(json.dumps(register, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    return len(register)


if __name__ == '__main__':
    rod = Path(__file__).resolve().parents[1]
    navne = re.findall(r'/artikel/([a-zA-Z0-9_-]+\.html)</loc>', (rod/'sitemap-artikler.xml').read_text())
    print(skriv(rod, [rod/'artikel'/navn for navn in navne]), 'artikler i arkivet')
