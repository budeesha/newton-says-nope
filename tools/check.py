"""python tools/check.py text <episode> [slot]   before rendering: words, title, description, sources, no repeats
python tools/check.py video <episode>       after rendering build/video.mp4: size, length, loudness, frozen or black parts"""
import glob, json, os, re, subprocess, sys

mode, e = sys.argv[1:3]
bad = []
def need(ok, text):
    if not ok: bad.append(text)

if mode == 'text':
    d = f'episodes/{e}/'
    for f in ('script.json', 'story.js', 'sfx.py', 'texts.json'): need(os.path.exists(d + f), 'missing ' + d + f)
    if not bad:
        s, x = json.load(open(d + 'script.json', encoding='utf-8')), json.load(open(d + 'texts.json', encoding='utf-8'))
        names, words = [n for n, _ in s], sum(len(w.split()) for _, w in s)
        need(names[0] == 'hook' and names[-1] == 'end', 'the first scene is "hook" and the last one is "end"')
        need(len(set(names)) == len(names) and all(re.fullmatch('[a-z]+[0-9]*', n) for n in names), 'scene names: small letters, each used once')
        need(7 <= len(s) <= 10, f'{len(s)} scenes, should be 7 to 10')
        need(85 <= words <= 135, f'{words} spoken words, should be 85 to 135')
        for n, w in s: need(not re.search(r'(?<!\d)(?!\d{4}\b)\d+', w), f'{n}: write numbers as words (years are fine)')
        t, text = x['title'], x['description']
        need(len(t) <= 80 and t.endswith(' #shorts'), 'title: at most 80 letters, ending in " #shorts"')
        need(not set('<>') & set(t + text) and 150 <= len(text) <= 1500, 'description: 150 to 1500 letters, no < or >')
        need(2 <= len(re.findall(r'(?<!\S)#\w+', text)) <= 4, 'description: 3 hashtags on the last line')
        if len(sys.argv) > 3: need(sum(u.startswith('http') for u in x['sources']) >= 2, 'at least 2 source links')
        for o in glob.glob('episodes/*/texts.json'):
            if os.path.basename(os.path.dirname(o)) != e: need(json.load(open(o, encoding='utf-8'))['title'].lower() != t.lower(), 'title already used in ' + o)
else:
    v = 'build/video.mp4'
    info = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v], capture_output=True, text=True, check=True).stdout)
    pic, length = next(s for s in info['streams'] if s['codec_type'] == 'video'), float(info['format']['duration'])
    need((pic['width'], pic['height']) == (1080, 1920), 'not 1080x1920'); need(any(s['codec_type'] == 'audio' for s in info['streams']), 'no sound')
    need(30 <= length <= 55, f'{length:.1f} s long, should be 30 to 55')
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', v, '-vf', 'scale=270:-2,freezedetect=n=0.0005:d=2,blackdetect=d=0.3', '-af', 'loudnorm=print_format=summary', '-f', 'null', '-'], capture_output=True, text=True).stderr
    for m in re.findall(r'freeze_start: ([\d.]+)', log): need(False, f'the picture stands still from {m} s')
    for m in re.findall(r'black_start:([\d.]+)', log): need(False, f'black picture at {m} s')
    lufs = float(re.search(r'Input Integrated:\s+(-?[\d.]+|-inf)', log).group(1)); need(-19 < lufs < -12, f'loudness {lufs} LUFS, should be about -15')
    print(f'{length:.1f} s, {lufs} LUFS, {os.path.getsize(v) >> 20} MB')
print('CHECK FAILED\n- ' + '\n- '.join(bad) if bad else f'CHECK OK {mode}')
sys.exit(bool(bad))
# x
