"""python long/tools/post.py <episode> <slot>  (in the main folder, after tools/wait.sh got the video result)
Writes posts/<slot>.json, the hand-over file, with the real chapter times from results/timing.json."""
import json, os, sys
e, slot = sys.argv[1:3]; x = json.load(open(f'long/episodes/{e}/texts.json', encoding='utf-8')); at = {s['name']: s['at'] for s in json.load(open('results/timing.json'))['scenes']}
T = [0 if i == 0 else int(at[n] - .3) for i, (n, _) in enumerate(x['chapters'])]
assert all(b - a >= 10 for a, b in zip(T, T[1:])), 'chapters must be at least 10 seconds long'
text = x['description'].replace('{CHAPTERS}', 'Chapters\n' + '\n'.join(f'{t // 60}:{t % 60:02d} {c[1]}' for t, c in zip(T, x['chapters']))).replace('{SOURCES}', 'Sources\n' + '\n'.join(x['sources']))
assert len(text.encode()) < 4900 and not set('<>') & set(text)
os.makedirs('posts', exist_ok=True); json.dump({'title': x['title'], 'description': text}, open(f'posts/{slot}.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print(text)
