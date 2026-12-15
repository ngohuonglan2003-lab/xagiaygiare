# In mốc từng chữ (whisper) trong 1 đoạn: python3 plan_nf/word_probe.py voice.mp3 t0 t1
import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
f,t0,t1=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-ss',str(t0),'-t',str(t1-t0),'-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
m=WhisperModel('/tmp/claude-0/wm/m',device='cpu',compute_type='int8')
seg,_=m.transcribe(a,language='en',word_timestamps=True)
print(' '.join(f"{w.word.strip()}[{t0+w.start:.2f}-{t0+w.end:.2f}]" for s in seg for w in s.words))
