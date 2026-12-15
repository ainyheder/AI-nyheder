"""Kontrollér de lokale delingskort uden at ændre den aktive udgave."""
from pathlib import Path
import json
import re
import sys
import tempfile
from PIL import Image

root = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root))
from _redaktion import delingskort

kort = set()
for a in json.loads((root/'data/articles.json').read_text())['artikler']:
    if not a.get('side'):
        continue
    side = root / a['side']
    html = side.read_text()
    match = re.search(r'<meta property="og:image" content="https://ainyheder.com/(data/deling/[a-z0-9-]+.jpg)">', html)
    assert match, side
    fil = root/match[1]
    assert fil.is_file() and fil not in kort
    assert f'content="https://ainyheder.com/{match[1]}"' in html.split('name="twitter:image"')[1]
    with Image.open(fil) as im:
        assert im.size == (1200,630)
        im.verify()
    kort.add(fil)

with tempfile.TemporaryDirectory() as folder:
    tmp = Path(folder)
    (tmp/'assets').symlink_to(root/'assets', target_is_directory=True)
    test = dict(rubrik='Danske udviklere udgiver en ny model til tale og oversættelse', kategori='Lanceringer')
    first = delingskort.lav(tmp, test, '1234', '01.07.2026')
    assert first == delingskort.lav(tmp, test, '1234', '01.07.2026')
    test['rubrik'] = 'Ændret overskrift'
    assert first != delingskort.lav(tmp, test, '1234', '01.07.2026')
print('OK:', len(kort), 'unikke delingskort, cache og ændret rubrik.')
