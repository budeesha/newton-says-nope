"""Listen to the narration and find when each word is said -> timing.json"""
import sys, json, re, difflib, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
def hear(p): x,sr=sf.read(p); k=np.gcd(16000,sr); return resample_poly(x,16000//k,sr//k).astype('float32')   # the listener wants 16 kHz
E=sys.argv[1]; bad=[]; m=WhisperModel('small.en',device='cpu',compute_type='int8'); gap={'hook':.3,'try':.5,'stop':.35}; t=.1; out=[]; N=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
for n,s in json.load(open(f'episodes/{E}/script.json',encoding='utf-8')):
    L=sf.info(f'build/voice/{n}.wav').duration; W=[w for g in m.transcribe(hear(f'build/voice/{n}.wav'),word_timestamps=True,beam_size=3,initial_prompt=s.replace('*',''))[0] for w in g.words]; S=s.split()
    a=[None]*len(S)
    for b in difflib.SequenceMatcher(None,[N(w) for w in S],[N(w.word) for w in W],autojunk=False).get_matching_blocks():
        for i in range(b.size): a[b.a+i]=(W[b.b+i].start,W[b.b+i].end)
    miss=sum(x is None for x in a); bad+=[f'{n}: {w}' for w,x in zip(S,a) if x is None]; i=0
    while i<len(a):                                                # fill the words it wrote another way
        if a[i] is None:
            j=i
            while j<len(a) and a[j] is None: j+=1
            p=a[i-1][1] if i else 0; q=a[j][0] if j<len(a) else L; q=max(q,p+.05)
            for h in range(i,j): a[h]=(p+(q-p)*(h-i)/(j-i),p+(q-p)*(h-i+1)/(j-i))
            i=j
        else: i+=1
    out.append(dict(name=n,at=round(t,3),len=round(L,3),words=[[w,round(t+x[0],3),round(t+x[1],3)] for w,x in zip(S,a)])); print(n,round(t,2),round(L,2),'missing',miss,'| heard:',''.join(w.word for w in W)); t+=L+gap.get(n,.22)
json.dump(dict(total=round(t+.3,2),scenes=out),open('build/timing.json','w')); print('total',t+.3)

json.dump(bad,open('build/unheard.json','w'))
