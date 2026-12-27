"""python sound/align.py <episode> <part> <parts>  listens to the voice -> build/voice/<scene>.json (word times)"""
import sys, os, json, re, difflib, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
E,p,P=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4); N=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
def hear(x,sr): q=np.gcd(16000,sr); return resample_poly(x,16000//q,sr//q).astype('float32')
for i,(n,s) in enumerate(json.load(open(f'episodes/{E}/script.json',encoding='utf-8'))):
    if i%P!=p: continue
    f=f'build/voice/{n}'
    if os.path.exists(f+'.json') and json.load(open(f+'.json'))['text']==s: continue
    x,sr=sf.read(f+'.wav'); L=len(x)/sr
    S=s.split(); best=None
    for hint in (s.replace('*',''),None):          # with the script as a hint it sometimes skips a sentence, so try again without
        W=[w for g in m.transcribe(hear(x,sr),word_timestamps=True,beam_size=3,initial_prompt=hint)[0] for w in g.words]; a=[None]*len(S)
        for b in difflib.SequenceMatcher(None,[N(w) for w in S],[N(w.word) for w in W],autojunk=False).get_matching_blocks():
            for j in range(b.size): a[b.a+j]=(W[b.b+j].start,W[b.b+j].end)
        if best is None or a.count(None)<best[0].count(None): best=(a,W)
        if not re.search('xx','' .join('x' if y is None else '.' for y in a)): break
    a,W=best
    miss=[w for w,y in zip(S,a) if y is None]; j=0
    while j<len(a):
        if a[j] is None:
            e=j
            while e<len(a) and a[e] is None: e+=1
            u=a[j-1][1] if j else 0; q=a[e][0] if e<len(a) else L; q=max(q,u+.05)
            for h in range(j,e): a[h]=(u+(q-u)*(h-j)/(e-j),u+(q-u)*(h-j+1)/(e-j))
            j=e
        else: j+=1
    json.dump(dict(text=s,len=round(L,3),words=[[w,round(y[0],3),round(y[1],3)] for w,y in zip(S,a)],unheard=miss),open(f+'.json','w')); print(n,round(L,2),miss, '| heard:'+''.join(w.word for w in W) if miss else '',flush=True)
