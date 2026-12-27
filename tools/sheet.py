"""The test pictures of each scene (4 a row) -> build/sheet1.jpg and build/sheet2.jpg"""
import json
from PIL import Image, ImageDraw
ts, names = open('build/s-times.txt').read().split(','), [s['name'] for s in json.load(open('build/timing.json'))['scenes']]
rows = [ts[i:i + 4] for i in range(0, len(ts), 4)]; half = (len(rows) + 1) // 2
for k, part in enumerate((rows[:half], rows[half:]), 1):
    # two scenes side by side
    S = Image.new('RGB', (8 * 306, (len(part) + 1) // 2 * 570), '#fff'); d = ImageDraw.Draw(S)
    for r, row in enumerate(part):
        for c, t in enumerate(row):
            x, y = (r % 2 * 4 + c) * 306, r // 2 * 570; S.paste(Image.open(f'build/s-{t}.jpg').resize((300, 533)), (x, y + 30)); d.text((x + 6, y + 8), f'{names[(k - 1) * half + r]}  {t} s', fill='#000', font_size=18)
    S.save(f'build/sheet{k}.jpg', quality=86)
