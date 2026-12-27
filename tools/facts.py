"""python tools/facts.py <episode folder>    opens the page of every claim in choices.json and looks for its proof words. It finds words, not their meaning: the weekly review reads some pages itself"""
import concurrent.futures, html, io, json, re, sys, unicodedata, urllib.parse, urllib.request
d = sys.argv[1]; c = json.load(open(d + '/choices.json', encoding='utf-8')); script = json.load(open(d + '/script.json', encoding='utf-8')); claims = c['claims']
flat = lambda s: ' '.join(re.sub(r'[^a-z0-9.%]+', ' ', re.sub(r'(?<=\d),(?=\d)', '', unicodedata.normalize('NFKC', s).lower())).replace('. ', ' ').strip('. ').split())
def page(url):
    try:
        q = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; fact check)', 'Accept': 'text/html,*/*'})
        with urllib.request.urlopen(q, timeout=25) as r: raw, kind = r.read(6_000_000), r.headers.get('Content-Type', '')
        if 'html' not in kind and 'text' not in kind: return None
        t = raw.decode(r.headers.get_content_charset() or 'utf-8', 'replace'); t = re.sub(r'(?is)<(script|style)\b.*?</\1>|<!--.*?-->|<sup\b.*?</sup>', ' ', t)
        t = flat(html.unescape(re.sub(r'<[^>]+>', ' ', t))); return t if len(t) > 800 else None      # shorter is a "are you a robot" page
    except Exception: return None
urls = sorted({x['url'] for x in claims if x.get('url')})
with concurrent.futures.ThreadPoolExecutor(8) as pool: P = dict(zip(urls, pool.map(page, urls)))
bad, found = [], []
for x in claims:
    if not x.get('url'): print('CALCULATED', x['say']); continue
    t = P[x['url']]; ok = t and f" {flat(x['proof'])} " in f' {t} '
    print('FOUND     ' if ok else 'NOT OPENED' if t is None else 'NOT FOUND ', x['say'], '|', x['url'])
    if ok: found.append(x)
    elif t is not None: bad.append(f'"{x["proof"]}" is not on {x["url"]}. Copy the words exactly from the page, or use another page')
linked = [x for x in claims if x.get('url')]; site = lambda u: '.'.join(urllib.parse.urlsplit(u).hostname.split('.')[-2:])
if len(found) < 2 or len(found) < .6 * len(linked): bad.append(f'only {len(found)} of {len(linked)} claims are proven. At least 2, and 6 out of 10, are needed. Replace pages that don\'t open')
if len({site(x['url']) for x in found}) < 2: bad.append('all proofs are from one site. Use at least 2')
most = 2 / 3 if 'long/episodes' in d.replace('\\', '/') else 1 / 2      # a long story follows our own simulation, so it calculates more
if len(claims) - len(linked) > len(claims) * most: bad.append('too many claims are only calculated. Find pages for more of them')
number = re.compile(r'\b(hundred|thousand|million|billion|trillion|percent|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:-\w+)?|(?:\w+) (?:miles|mph|degrees|pounds|tons|feet|gs))\b')
have = {x['scene'] for x in claims}
for n, s in script:
    m = number.search(s.lower().replace('*', ''))
    if m and n not in have: bad.append(f'scene {n} says "{m.group(0)}" but has no claim')
print('FACTS NOT OK\n- ' + '\n- '.join(bad) if bad else f'FACTS OK: {len(found)} proven, {len(claims) - len(linked)} calculated'); sys.exit(bool(bad))
