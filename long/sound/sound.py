"""Voice + made effects + quiet made music   python sound/sound.py <episode>  -> build/mix.wav"""
import sys, json, re, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
E=sys.argv[1]; SR=48000; T=json.load(open('build/timing.json')); n=int(SR*T['total']); V=np.zeros(n); F=np.zeros(n); R=np.random.default_rng(4); S={s['name']:s for s in T['scenes']}
def at(s,w=None,k=0): return S[s]['at'] if w is None else [x[1] for x in S[s]['words'] if re.sub('[^a-z0-9]','',x[0].lower())==w][k]
def end(s): return S[s]['at']+S[s]['len']
def add(o,x,t,g=1):
    i=int(t*SR); x=x[:max(0,n-i)]; o[i:i+len(x)]+=x*g
def band(d,a,b): return (lambda y:y/np.sqrt(np.mean(y**2)))(sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),R.standard_normal(int(d*SR))))
def env(x,a,r): k=len(x); t=np.arange(k)/SR; return x*np.minimum(1,t/a)*np.minimum(1,(k/SR-t)/r)
def ring(fs,d,q): t=np.arange(int(d*SR))/SR; return sum(a*np.sin(2*np.pi*f*t) for f,a in fs)*np.exp(-t*q)*np.minimum(1,t/.0008)
def motor(d,f): t=np.arange(int(d*SR))/SR; p=2*np.pi*f*t+.4*np.sin(2*np.pi*3.1*t); return (np.sin(p)+.5*np.sin(2*p)+.35*np.sin(3*p+1))*.5+band(d,200,900)*.22*(1+.5*np.sin(p))
thud=lambda: ring([(52,1),(83,.6)],.9,6)+env(band(.9,60,500),.002,.85)*np.exp(-np.arange(int(.9*SR))/SR*9)*.5
tap=lambda v=1: ring([(640*v,.8),(1510*v,.6),(2730*v,.45),(4100*v,.2)],.5,13)+ring([(210,.6)],.5,40)
for s in T['scenes']:
    x,sr=sf.read(f"build/voice/{s['name']}.wav"); g=np.gcd(SR,sr); add(V,resample_poly(x,SR//g,sr//g),s['at'])
V*=.13/np.sqrt(np.mean(V[np.abs(V)>.01]**2))
def whoosh(d,rise=1): x=band(d,150,1500); u=np.arange(len(x))/len(x); return x*(.25+.75*(u**2 if rise else (1-u)))*np.minimum(1,(1-u)*d/.06)*np.minimum(1,u*d/.05)
def alarm(d): t=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*760*t)*(np.sin(2*np.pi*2.6*t)>0)*np.minimum(1,(d-t)/.05)
clang=lambda: ring([(330,.8),(870,.6),(1930,.5),(3370,.3)],1.4,3.4)
def blub(f=420,d=.16): t=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.exp(-t*14)*np.minimum(1,t/.004)
nope=lambda t: (add(F,thud(),t,.7),add(F,ring([(155,1),(147,.8),(310,.3)],.5,6),t,.22))
chime=lambda t: [add(F,ring([(h,.6),(2*h,.2)],1.2,4),t+.08*i,.09) for i,h in enumerate((523,659,784))]
wind=lambda a,b,v,lo=150,hi=900: add(F,env(band(b-a,lo,hi),.3,.3),a,v)
ding=lambda t,f=1900: add(F,ring([(f,.6),(f*2.7,.3),(f*4.1,.12)],.7,9),t,.12)
pop=lambda t,g=.1: add(F,ring([(620,.7),(930,.4)],.18,26),t,g)
wo=lambda t,d=.6,g=.07,r=1: add(F,whoosh(d,r),t,g)
hit=lambda t,g=.8: (add(F,thud(),t,g),add(F,env(band(.6,200,4000),.001,.55),t,.09))
boom=lambda t: (hit(t,.9),add(F,ring([(98,.8),(196,.4),(294,.2)],1.8,2.6),t,.2))
beeps=lambda a,b,s=.25: [add(F,ring([(2100,.5)],.08,60),x,.07) for x in np.arange(a,b,s)]
exec(compile(open(f'episodes/{E}/sfx.py',encoding='utf-8').read(),f'episodes/{E}/sfx.py','exec'))
D=np.zeros(n); hz=lambda m: 440*2**((m-69)/12)
from functools import lru_cache
@lru_cache(None)
def pluck(m,d=1.1): t=np.arange(int(d*SR))/SR; f=hz(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*5)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*4.2)*np.minimum(1,t/.004)
@lru_cache(None)
def pad(ms,d): t=np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*hz(m)*t*(1+q))+.25*np.sin(4*np.pi*hz(m)*t) for m in ms for q in (-.0012,.0012))/len(ms)/2*np.clip(t/1.2,0,1)*np.clip((d-t)/1.2,0,1)
def bed(a,b,chords,bpm=92,style='curious',vol=1):
    B=60/bpm; bar=4*B; k=0; o=np.zeros(int((b-a)*SR)+SR*6)
    def put(x,t,g):
        i=int(t*SR); x=x[:max(0,len(o)-i)]; o[i:i+len(x)]+=x*g
    while k*bar<b-a:
        c=chords[k%len(chords)]; t=k*bar; put(pad(tuple(m-12 for m in c),bar+1.2),t,.5)
        if style!='still':
            seq={'curious':[0,None,1,2,None,1,None,2],'drive':[0,1,2,1,0,1,2,1],'happy':[0,2,None,1,2,None,1,2]}[style]
            for h,q in enumerate(seq):
                if q is not None: put(pluck(c[q]+(12 if (h+k)%5==0 else 0)),t+h*B/2,.3+.1*R.random())
            for h in ((0,2) if style!='drive' else (0,1,2,3)): put(ring([(hz(c[0]-24),1),(hz(c[0]-12),.3)],.5,7),t+h*B,.55)
            for h in range(1,8,2): put(env(band(.05,5000,12000),.001,.045),t+h*B/2,.035)
        k+=1
    m=int((b-a)*SR); f=np.arange(m)/SR; add(D,o[:m]*np.clip(f/1.2,0,1)*np.clip((b-a-f)/1.5,0,1),a,vol)
AM,F_,CC,GG,DM,EM=[57,60,64],[53,57,60],[55,60,64],[55,59,62],[57,62,65],[55,59,64]
exec(compile(open(f'episodes/{E}/music.py',encoding='utf-8').read(),f'episodes/{E}/music.py','exec'))
D*=.020/np.sqrt(np.mean(D[np.abs(D)>1e-4]**2))
v=np.convolve(np.abs(V[::48]),np.ones(150)/150,'same'); duck=1-.45*np.clip(np.interp(np.arange(n),np.arange(len(v))*48,v)/.06,0,1)
y=V+F*duck+D*(1.25-.6*np.clip(np.interp(np.arange(n),np.arange(len(v))*48,v)/.06,0,1)); y=np.tanh(y*1.25)/1.02; y*=min(1,.89/np.abs(y).max()); sf.write('build/mix.wav',np.stack([y,y],1),SR); print('length',n/SR,'peak',np.abs(y).max())
