# Nghe lại MỌI câu đã cắt: in KB vs NGHE, đánh dấu ** nếu chữ đầu/cuối lệch. python3 plan_nf/verify_all.py voice.mp3 plan_nf/eps.json order.txt cfgprefix
import sys,json,subprocess,re,difflib,numpy as np
from faster_whisper import WhisperModel
f,epsf,orderf,pre=sys.argv[1:5]; EPS=json.load(open(epsf))
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
m=WhisperModel('/tmp/claude-0/wm/m',device='cpu',compute_type='int8')
N=lambda s:re.sub(r'[^a-z ]',' ',s.lower().replace('-',' ')).split()
for c in open(orderf).read().split():
    cuts=json.load(open(f'{pre}_{c}.json'))['cuts']['en']
    for k,(s,e) in enumerate(cuts):
        seg,_=m.transcribe(np.concatenate([np.zeros(4000,np.float32),a[int(s*16000):int(e*16000)],np.zeros(4000,np.float32)]),language='en',beam_size=5,condition_on_previous_text=False)
        got=' '.join(x.text for x in seg).strip(); A,B=N(EPS[c]['lines'][k][1]),N(got)
        ok=A and B and difflib.SequenceMatcher(None,A[0],B[0]).ratio()>.6 and difflib.SequenceMatcher(None,A[-1],B[-1]).ratio()>.6 and len(B)<=len(A)+1
        print(('   ' if ok else '** ')+f"{c} c{k} {s:.2f}-{e:.2f} | KB: {EPS[c]['lines'][k][1]} | NGHE: {got}",flush=True)
