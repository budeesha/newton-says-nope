"""python sound/timing.py <episode>  joins the scene times -> build/timing.json. A longer pause before each new part."""
import sys, os, json, re
E=sys.argv[1]; t=.4; out=[]; s=json.load(open(f'episodes/{E}/script.json',encoding='utf-8')); P=f'episodes/{E}/pauses.json'; G=json.load(open(P)) if os.path.exists(P) else {}
for i,(n,_) in enumerate(s):
    d=json.load(open(f'build/voice/{n}.json')); part=lambda q:re.sub(r'\d','',q)
    out.append(dict(name=n,at=round(t,3),len=d['len'],words=[[w,round(t+a,3),round(t+b,3)] for w,a,b in d['words']])); t+=d['len']+G.get(n,.45 if i+1<len(s) and part(s[i+1][0])==part(n) else 1.0)
json.dump(dict(total=round(t+.8,2),scenes=out),open('build/timing.json','w')); print('total',round(t+.8,1))
