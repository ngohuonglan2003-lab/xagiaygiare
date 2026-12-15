"""Giọng đọc liền (khoảng lặng < 0,1 s): ranh giới nào chưa nằm trong khoảng lặng thì dời vào điểm NHỎ TIẾNG NHẤT (khung 20 ms)
trong cửa sổ [A1-0.2, B0+0.3]. OVR: ép cửa sổ tìm cho từng ranh giới (sau khi nghe/xem mốc chữ whisper).
python3 plan_nf/snap_min.py voice.mp3 order.txt cfgprefix"""
import sys,json,subprocess,numpy as np
src,orderf,pre=sys.argv[1:4]
OVR={('NF17',2):(108.0,108.3),('NF18',4):(159.70,159.86),('NF08',0):(289.15,289.55)}
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
H=160; db=np.array([20*np.log10(np.sqrt(np.mean(a[i:i+320]**2))+1e-9) for i in range(0,len(a)-320,H)])
codes=open(orderf).read().split(); C={c:json.load(open(f'{pre}_{c}.json')) for c in codes}
seq=[(c,i) for c in codes for i in range(len(C[c]['cuts']['en']))]; get=lambda ci:C[ci[0]]['cuts']['en'][ci[1]]
for k in range(len(seq)-1):
    A,B=get(seq[k]),get(seq[k+1])
    if seq[k] in OVR: lo,hi=OVR[seq[k]]
    else:
        # đã nằm trong khoảng lặng thật thì giữ
        if B[0]-A[1]>=0.04 and db[int(A[1]*100):int(B[0]*100)+1].max()<-40: continue
        lo,hi=A[1]-0.2,B[0]+0.3
    i0,i1=int(lo*100),int(hi*100); j=i0+int(np.argmin(db[i0:i1])); t=j/100+0.01
    if abs(t-A[1])>0.03 or seq[k] in OVR: print(f"{seq[k][0]} c{seq[k][1]}|{seq[k+1][0]} c{seq[k+1][1]}: {A[1]}/{B[0]} -> {t-0.01:.2f}/{t+0.01:.2f} ({db[j]:.0f} dB)")
    A[1],B[0]=round(t-0.01,2),round(t+0.01,2)
for c in codes: json.dump(C[c],open(f'{pre}_{c}.json','w'))
