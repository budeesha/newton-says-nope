"""The choices that the video maker takes and writes down in <episode>/choices.json.
python tools/choices.py check <episode folder> <slot>    is the list complete?
python tools/choices.py list                             writes the newest ones into the skill (choices.md). GitHub runs this"""
import glob, json, os, re, sys
OUT = '.claude/skills/newton-says-nope/choices.md'

def problems(c, slot, scenes):
    bad, text = [], lambda v, n=15: isinstance(v, str) and len(v.strip()) >= n
    def need(ok, m):
        if not ok: bad.append(m)
    q, h, a, p, t = (c.get(k) if isinstance(c.get(k), dict) else {} for k in ('question', 'hook', 'answer', 'pictures', 'title'))
    many = lambda v, n: isinstance(v, list) and len(v) >= n
    need(c.get('slot') == slot, f'slot must be {slot}'); need(text(c.get('made_by'), 5), 'made_by: the program and the model')
    need(text(q.get('picked'), 10) and text(q.get('why')) and many(q.get('not_picked'), 2) and all(isinstance(x, list) and len(x) == 2 for x in q['not_picked']), 'question: picked, why, and not_picked with at least 2 pairs ["other question", "why not"]')
    need(text(h.get('picked')) and text(h.get('why')) and many(h.get('not_picked'), 1), 'hook: picked, why, and at least 1 other opening in not_picked')
    need(text(a.get('text')) and a.get('sure') in ('high', 'medium') and text(a.get('why')), 'answer: text, sure ("high" or "medium") and why. Not sure enough? Choose another question')
    need(text(p.get('main_place'), 5) and text(p.get('hardest_part')), 'pictures: main_place and hardest_part'); need(text(t.get('picked'), 10) and many(t.get('not_picked'), 1), 'title: picked and at least 1 other title in not_picked')
    need(many(c.get('claims'), 3), 'claims: at least 3')
    for i, x in enumerate(c.get('claims') or [], 1):
        need(isinstance(x, dict) and x.get('scene') in scenes and text(x.get('say'), 5) and (text(x.get('calculation'), 20) or (str(x.get('url', '')).startswith('https://') and 2 <= len(str(x.get('proof', '')).split()) <= 14)),
             f'claim {i}: scene (a real one), say, and either url (https) with proof (2 to 14 words copied exactly from that page) or calculation')
    need(isinstance(c.get('left_out'), list), 'left_out: a list, empty if nothing was left out'); need(many(c.get('weak_points'), 1), 'weak_points: at least 1. Every video has one'); need(isinstance(c.get('skill_problems'), list), 'skill_problems: a list, empty if the skill was clear')
    need(isinstance(c.get('rounds'), list) and all(isinstance(r, dict) and text(r.get('saw')) and text(r.get('changed'), 4) for r in c['rounds']), 'rounds: a list, each with saw and changed')
    return bad

if __name__ == '__main__' and sys.argv[1] == 'check':
    d, slot = sys.argv[2:4]
    try: c = json.load(open(d + '/choices.json', encoding='utf-8')); bad = problems(c, slot, [n for n, _ in json.load(open(d + '/script.json', encoding='utf-8'))])
    except (OSError, ValueError, KeyError, TypeError) as e: bad = [f'choices.json or script.json is missing or not valid ({e})']
    print('CHOICES NOT COMPLETE\n- ' + '\n- '.join(bad) if bad else 'CHOICES OK'); sys.exit(bool(bad))
elif __name__ == '__main__':
    rows = []
    for f in glob.glob('episodes/*/choices.json') + glob.glob('long/episodes/*/choices.json'):
        try: rows.append((json.load(open(f, encoding='utf-8')), os.path.dirname(f).replace('\\', '/')))
        except ValueError: print('not valid:', f)
    rows.sort(key=lambda r: str(r[0].get('slot')), reverse=True); one = lambda s: re.sub(r'\s+', ' ', str(s)).strip()
    o = ['# The newest choices of the video maker', '', 'Written by the maker itself in `choices.json` of each episode, and put here by GitHub. Don\'t edit this file.',
         'Use it to be different from the last videos, and to avoid the weak points that come back.', '']
    for c, d in rows[:14]:
        q, h, a = c['question'], c['hook'], c['answer']
        o += [f"## {one(c['slot'])}: {one(q['picked'])}", f"`{d}`, made by {one(c['made_by'])}", f"- Why this question: {one(q['why'])}", '- Not picked: ' + '; '.join(f'{one(x[0])} ({one(x[1])})' for x in q['not_picked']),
              f"- Opening: {one(h['picked'])} ({one(h['why'])})", f"- Answer: {one(a['text'])} (sure: {a['sure']}, {one(a['why'])})", f"- Main place: {one(c['pictures']['main_place'])}. Hardest: {one(c['pictures']['hardest_part'])}",
              '- Weak points: ' + '; '.join(map(one, c['weak_points']))] + (['- Problems with the skill: ' + '; '.join(map(one, c['skill_problems']))] if c['skill_problems'] else []) + ['']
    open(OUT, 'w', encoding='utf-8', newline='\n').write('\n'.join(o if rows else o + ['No choices yet.', ''])); print(len(rows), 'episodes with choices')
