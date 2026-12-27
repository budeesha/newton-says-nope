"""Voice + made effects + a low, quiet drone python sound/sound.py <episode>  -> build/mix.wav"""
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
exec(compile(open(f'episodes/{E}/sfx.py',encoding='utf-8').read(),f'episodes/{E}/sfx.py','exec'))
t=np.arange(n)/SR; D=(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*55.4*t)+.35*np.sin(2*np.pi*82.5*t+.6*np.sin(t*.5)))*(.6+.4*np.sin(2*np.pi*t/9)); D*=.010*np.minimum(1,t/1)*np.minimum(1,(T['total']-t)/1)
v=np.convolve(np.abs(V[::48]),np.ones(150)/150,'same'); duck=1-.45*np.clip(np.interp(np.arange(n),np.arange(len(v))*48,v)/.06,0,1)
y=V+F*duck+D; y=np.tanh(y*1.25)/1.02; y*=min(1,.89/np.abs(y).max()); sf.write('build/mix.wav',np.stack([y,y],1),SR); print('length',n/SR,'peak',np.abs(y).max())
