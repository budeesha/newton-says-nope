"""python sound/voice.py <episode> <kokoro folder> <part> <parts>  -> build/voice/<scene>.wav"""
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
E,A,p,P=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); os.makedirs('build/voice',exist_ok=True)
k=Kokoro(os.path.join(A,'kokoro-v1.0.onnx'),os.path.join(A,'voices-v1.0.bin'))
for i,(n,s) in enumerate(json.load(open(f'episodes/{E}/script.json',encoding='utf-8'))):
    if i%P!=p: continue
    f=f'build/voice/{n}'
    if os.path.exists(f+'.txt') and open(f+'.txt',encoding='utf-8').read()==s: continue
    x,sr=k.create(s.replace('*',''),voice='am_michael',speed=1.06,lang='en-us'); l=np.where(np.abs(x)>.02*np.abs(x).max())[0]; x=x[max(0,l[0]-300):l[-1]+1500]; sf.write(f+'.wav',x,sr); open(f+'.txt','w',encoding='utf-8').write(s); print(n,round(len(x)/sr,2),flush=True)
