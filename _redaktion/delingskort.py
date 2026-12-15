"""Lokale delingskort til Open Graph. Genbrug samme kort ved uændret indhold."""
from functools import lru_cache
import hashlib
from pathlib import Path
import re

FONT = Path(__file__).with_name('inter-latin.ttf')  # assets/fonts/OFL-Inter.txt
MOTIVER = {
    'Forskning': ('atom', 'planet', 'chip'),
    'Politik & jura': ('soejler', 'netvaerk'),
    'Samfund & etik': ('netvaerk', 'planet', 'spiral'),
    'Penge & marked': ('marked', 'solvind'),
    'Lanceringer': ('lysring', 'hvirvel', 'signal'),
    'Hverdags-AI': ('silke', 'spiral', 'lysring'),
}


@lru_cache(maxsize=32)
def skrift(px, vaegt):
    from PIL import ImageFont
    font = ImageFont.truetype(str(FONT), px)
    font.set_variation_by_axes([vaegt])
    return font


def ombryd(titel):
    ordliste = titel.split()
    bedste = None
    for px in range(72, 31, -2):
        font = skrift(px, 700)
        bredde = 670
        # Find afbalancerede linjer og undgå en kort rest på sidste linje.
        @lru_cache(None)
        def deling(i):
            if i == len(ordliste):
                return 0, []
            valg = []
            for j in range(i+1, len(ordliste)+1):
                tekst = ' '.join(ordliste[i:j])
                luft = bredde - font.getlength(tekst)
                if luft < 0:
                    break
                pris, hale = deling(j)
                valg.append((pris + luft**2, [tekst]+hale))
            return min(valg, default=(float('inf'), []))
        pris, linjer = deling(0)
        if linjer and len(linjer)*px*1.14 <= 330:
            point = px - 7*pris/bredde**2 - 3*len(linjer)
            if not bedste or point > bedste[0]:
                bedste = (point, linjer, font, px)
        if bedste and px < bedste[0]:
            break
    if bedste:
        return bedste[1:]
    # Usædvanligt lange produktnavne må ikke ramme billedets kant.
    tekst = ' '.join(titel.split())
    linjer = []
    while tekst and len(linjer) < 8:
        n = min(50, len(tekst))
        while n > 1 and font.getlength(tekst[:n] + '…') > 670:
            n -= 1
        linjer.append(tekst[:n])
        tekst = tekst[n:]
    if tekst:
        linjer[-1] += '…'
    return linjer, font, px


def lav(root, artikel, slug, dato):
    from PIL import Image, ImageDraw, ImageOps
    titel = artikel['rubrik']
    kategori = artikel.get('kategori') or 'AI-nyt'
    motiver = MOTIVER.get(kategori, ('lysring',))
    motiv = motiver[int(hashlib.sha256(slug.encode()).hexdigest()[:6], 16) % len(motiver)]
    baggrund = root / f'assets/lys/{motiv}-1600.webp'
    foto = artikel.get('billede') or ''
    if not re.fullmatch(r'data/img/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|webp|png)', foto) or not (root/foto).is_file():
        foto = ''
    signatur = hashlib.sha256(repr(('v1', titel, kategori, dato, motiv, foto)).encode()).hexdigest()[:10]
    fil = root / f'data/deling/{slug}-{signatur}.jpg'
    if fil.is_file():
        return fil.relative_to(root).as_posix()
    grund = '#0c0e12'
    lime = '#d5ff5f'
    kort = Image.new('RGB', (1200, 630), grund)
    with Image.open(baggrund) as lys:
        grafik = ImageOps.fit(lys.convert('RGB'), (755, 630))
    maske = Image.linear_gradient('L').rotate(90).resize(grafik.size)
    maske = maske.point(lambda x: max(0, min(255, (x-42)*1.25)) * (.34 if foto else 1))
    kort.paste(grafik, (445, 0), maske)
    if foto:
        with Image.open(root/foto) as original:
            billede = original.convert('RGBA')
        billede.thumbnail((430, 465), Image.Resampling.LANCZOS)
        kort.paste(billede, (965-billede.width//2, 315-billede.height//2), billede)
    pen = ImageDraw.Draw(kort)
    # Det samme mærke som assets/ai-mark.svg.
    pen.rounded_rectangle((62, 52, 126, 116), radius=16, fill=lime)
    for punkter, farve in [([(10,46),(24,18),(33,18),(41,46),(31,46),(30,40),(21,40),(18,46)],grund),
                           ([(24,32),(29,32),(27,24)],lime), ([(46,18),(55,18),(49,46),(40,46)],grund)]:
        pen.polygon([(x+62,y+52) for x,y in punkter], fill=farve)
    pen.text((136, 81), 'nyheder', font=skrift(44, 730), fill='white', anchor='lm')
    pen.text((64, 183), kategori.upper(), font=skrift(23, 700), fill=lime, anchor='lm')
    linjer, font, px = ombryd(titel)
    for i, linje in enumerate(linjer):
        pen.text((60, 204 + round(px * 1.14 * i)), linje, font=font, fill='#f6f7fa', anchor='la')
    pen.text((64, 568), 'ainyheder.com' + ('    /    ' + dato if dato else ''), font=skrift(23, 500),
             fill='#b9bdc6', anchor='lm')
    fil.parent.mkdir(parents=True, exist_ok=True)
    kort.save(fil, quality=87, optimize=True, subsampling=0)
    return fil.relative_to(root).as_posix()
