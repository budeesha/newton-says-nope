"""In the folder long/:  python tools/check.py text <episode>     before rendering: words, title, description, sources, no repeats
                      python tools/check.py video                after rendering build/video.mp4: size, length, loudness, still or black parts"""
import concurrent.futures, glob, json, os, re, subprocess, sys

bad = []
def need(ok, text):
    if not ok: bad.append(text)

if sys.argv[1] == 'text':
    e = sys.argv[2]; d = f'episodes/{e}/'
    for f in ('script.json', 'lib.js', 'one.js', 'two.js', 'thumb.js', 'sfx.py', 'music.py', 'texts.json'): need(os.path.exists(d + f), 'missing ' + d + f)
    if not bad:
        s, x = json.load(open(d + 'script.json', encoding='utf-8')), json.load(open(d + 'texts.json', encoding='utf-8'))
        names, words = [n for n, _ in s], sum(len(w.split()) for _, w in s)
        need(len(set(names)) == len(names) and all(re.fullmatch('[a-z]+[0-9]+', n) for n in names), 'scene names: small letters and a number, each used once')
        need(48 <= len(s) <= 66, f'{len(s)} scenes, should be 48 to 66'); need(1450 <= words <= 1700, f'{words} spoken words, should be 1450 to 1700')
        for n, w in s:
            need(not re.search(r'(?<!\d)(?!\d{4}\b)\d+', w), f'{n}: write numbers as words (years are fine)'); need(len(w.split()) <= 48, f'{n}: over 48 words, split it')
        t, text, ch = x['title'], x['description'], x['chapters']
        need(len(t) <= 70 and '#' not in t, 'title: at most 70 letters, no hashtag'); need(not set('<>') & set(t + text), 'no < or >')
        need('{CHAPTERS}' in text and '{SOURCES}' in text and 200 <= len(text) <= 2500, 'description: 200 to 2500 letters, with {CHAPTERS} and {SOURCES}')
        need(2 <= len(re.findall(r'(?<!\S)#\w+', text)) <= 4, 'description: 3 hashtags on the last line')
        need(sum(u.startswith('http') for u in x['sources']) >= 5, 'at least 5 source links')
        need(8 <= len(ch) <= 18 and ch[0][0] == names[0] and [names.index(c[0]) if c[0] in names else -9 for c in ch] == sorted({names.index(c[0]) for c in ch if c[0] in names}), 'chapters: 8 to 18, real scene names in order, the first scene first')
        for o in glob.glob('episodes/*/texts.json'):
            if os.path.basename(os.path.dirname(o)) != e: need(json.load(open(o, encoding='utf-8'))['title'].lower() != t.lower(), 'title already used in ' + o)
else:
    v = 'build/video.mp4'
    info = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v], capture_output=True, text=True, check=True).stdout)
    pic, length = next(s for s in info['streams'] if s['codec_type'] == 'video'), float(info['format']['duration'])
    need((pic['width'], pic['height']) == (1920, 1080), 'not 1920x1080'); need(any(s['codec_type'] == 'audio' for s in info['streams']), 'no sound')
    need(482 <= length <= 660, f'{length:.0f} s long, should be 482 to 660 (over 8 minutes)'); need(os.path.getsize(v) < 380_000_000, 'the file is over 380 MB')
    log = lambda *a: subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *a, '-f', 'null', '-'], capture_output=True, text=True).stderr
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        q = length / 3
        pics = [(i * q, pool.submit(log, '-ss', str(i * q), '-t', str(q + 4), '-i', v, '-an', '-vf', 'scale=384:-2,freezedetect=n=0.0005:d=4,blackdetect=d=0.3')) for i in range(3)]
        sound = pool.submit(log, '-i', v, '-vn', '-af', 'loudnorm=print_format=summary')
        for a, p in pics:
            for m in re.findall(r'freeze_start: ([\d.]+)', p.result()): need(False, f'the picture stands still from {a + float(m):.1f} s')
            for m in re.findall(r'black_start:([\d.]+)', p.result()): need(False, f'black picture at {a + float(m):.1f} s')
    lufs = float(re.search(r'Input Integrated:\s+(-?[\d.]+|-inf)', sound.result()).group(1)); need(-17 < lufs < -12, f'loudness {lufs} LUFS, should be about -14')
    print(f'{int(length) // 60}:{int(length) % 60:02d} long, {lufs} LUFS, {os.path.getsize(v) >> 20} MB')
print('CHECK FAILED\n- ' + '\n- '.join(bad) if bad else f'CHECK OK {sys.argv[1]}')
sys.exit(bool(bad))
