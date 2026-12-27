"""Narration, one file per scene.  python sound/voice.py <episode> <kokoro folder>  -> build/voice/<scene>.wav"""
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
E,A=sys.argv[1:3]; os.makedirs('build/voice',exist_ok=True); k=Kokoro(os.path.join(A,'kokoro-v1.0.onnx'),os.path.join(A,'voices-v1.0.bin'))
for n,s in json.load(open(f'episodes/{E}/script.json',encoding='utf-8')):
    x,sr=k.create(s.replace('*','').replace('GPS','G P S').replace('p.m.','P M').replace('a.m.','A M'),voice='am_michael',speed=1.12,lang='en-us'); l=np.where(np.abs(x)>.02*np.abs(x).max())[0]; x=x[max(0,l[0]-300):l[-1]+1500]; sf.write(f'build/voice/{n}.wav',x,sr); print(n,round(len(x)/sr,2),flush=True)
