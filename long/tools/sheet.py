"""4 test pictures of each scene, 12 scenes on a sheet -> build/sheet1.jpg ... build/sheet6.jpg"""
import json
from PIL import Image, ImageDraw
ts, names = open('build/s-times.txt').read().split(','), [s['name'] for s in json.load(open('build/timing.json'))['scenes']]
rows = [ts[i:i + 4] for i in range(0, len(ts), 4)]
for k in range(0, len(rows), 12):
    S = Image.new('RGB', (8 * 306, (len(rows[k:k + 12]) + 1) // 2 * 204), '#fff'); d = ImageDraw.Draw(S)
    for r, row in enumerate(rows[k:k + 12]):
        for c, t in enumerate(row): x, y = (r % 2 * 4 + c) * 306, r // 2 * 204; S.paste(Image.open(f'build/s-{t}.jpg').resize((302, 170)), (x, y + 28)); d.text((x + 4, y + 4), f'{names[k + r]} {t}', fill='#000', font_size=18)
    S.save(f'build/sheet{k // 12 + 1}.jpg', quality=88)
