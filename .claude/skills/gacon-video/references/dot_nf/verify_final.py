# Nghe lại giọng đã đặt của mỗi tập (voice_<MÃ>/voice_en.wav) so với kịch bản
import sys,json,subprocess,re,difflib,numpy as np
from faster_whisper import WhisperModel
E_=json.load(open('plan_nf/eps.json')); m=WhisperModel('/tmp/claude-0/wm/m',device='cpu',compute_type='int8')
N=lambda s:re.sub(r'[^a-z ]',' ',s.lower().replace('-',' ')).split()
for c in open('plan_nf/order.txt').read().split():
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'voice_{c}/voice_en.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    seg,_=m.transcribe(a,language='en',beam_size=5,condition_on_previous_text=False); got=' '.join(x.text for x in seg).strip()
    kb=' '.join(t for _,t in E_[c]['lines']); r=difflib.SequenceMatcher(None,N(kb),N(got)).ratio()
    print(f"{'  ' if r>0.85 else '**'} {c} r={r:.2f} | {got}",flush=True)
