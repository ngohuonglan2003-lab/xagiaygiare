# Lịch + caption + lời thoại + spec cho lô NF. python3 plan_nf/make_docs_nf.py
import json,datetime
EPS=json.load(open('plan_nf/eps.json'))
start=datetime.date(2026,12,16)
DAYS=[['NF09','NF15','NF01'],['NF10','NF16','NF02'],['NF11','NF17','NF03'],['NF12','NF18','NF04'],['NF13','NF19','NF05'],['NF14','NF20','NF06'],['NF07','NF21','NF08']]
SLOTS=[('06:30','6:30 PM ET (tối hôm trước ở Mỹ)'),('19:30','7:30 AM ET (sáng ở Mỹ)'),('21:30','9:30 AM ET (sáng ở Mỹ)')]
TH=['T2','T3','T4','T5','T6','T7','CN']
order=[c for d in DAYS for c in d]
PL={'queue':'Me First! Wait Your Turn Songs','share':'Mine! Sharing Songs','routine':'Little Chick Says NO! Routine Songs'}
DESC={'queue':"👉 Parents: sing the chant together while you wait in line at home, the park or daycare!",
      'share':"👉 Parents: sing it when toddlers fight over a toy. Your turn, my turn!",
      'routine':"👉 Parents: play it before the routine, then sing the chant together."}
TT={'queue':'#toddlersoftiktok #takingturns #toddlermom #kidssongs #momsoftiktok','share':'#toddlersoftiktok #sharing #toddlermom #kidssongs #momsoftiktok','routine':'#toddlersoftiktok #toddlerroutine #toddlermom #kidssongs #momsoftiktok'}
L=['# Lịch đăng + caption · 21 Short format mới (câu hát lặp)\n',
 '**3 video/ngày theo giờ Mỹ, 16/12 → 22/12/2026.** Chỉ đăng bản tiếng Anh trên @littlechickforbaby.\n',
 '**Cài đặt mỗi video:** Made for Kids = CÓ · Danh mục Education · Ngôn ngữ video English · tải phụ đề `<MÃ>.srt` · ảnh bìa = **khung đầu tiên** (chữ đỏ to + mặt Gà Con).',
 '**Playlist:** '+' · '.join(f'"{v}"' for v in PL.values())+'.',
 '**Mẹo loop:** video không có màn kết, hết điệp khúc quay lại từ đầu. Đừng cắt bớt đoạn cuối.\n',
 '> Nhịp mỗi ngày: 06:30 = "Mine!" (chia sẻ) · 19:30 = "No!" (việc hằng ngày) · 21:30 = "Me First!" (series đang hot nhất, đăng vào giờ ba mẹ Mỹ cho bé xem buổi sáng).\n']
for di,d in enumerate(DAYS):
    day=start+datetime.timedelta(days=di); L.append(f'\n## {TH[day.weekday()]} {day:%d/%m}\n')
    for (vn,et),c in zip(SLOTS,d):
        e=EPS[c]
        L+= [f'### {vn} VN · {et} · {c}',
             f'**Tiêu đề YouTube:** {e["title"]} #shorts',
             f'**Mô tả:** {e["cap"]}\n{DESC[e["plot"]]}\n{e["tt"]} #toddler #shorts',
             f'**Playlist:** {PL[e["plot"]]}',
             f'**TikTok:** {e["cap"]} {TT[e["plot"]]}\n']
open('plan_nf/LichDang_Caption_NF.md','w').write('\n'.join(L))
txt=' '.join(' '.join(f'[{t}] {s}' for t,s in EPS[c]['lines']) for c in order)
open('plan_nf/LoiThoai_NF_21tap.md','w').write(f'''# Lời thoại 21 tập format mới (1 file giọng)

Tạo **1 file âm thanh** từ toàn bộ đoạn dưới, đặt tên **`NF.mp3`**.
- **Giọng:** nữ trẻ, **giọng Mỹ (American accent)**, vui tươi, giống đợt US. Giữ tốc độ **0,75**, mình sẽ tự tăng tốc.
- **Câu hát** ("Wait, wait, wait your turn!", "Your turn, my turn, sharing is fun!", "Brush, brush, brush your teeth!"…) **đọc có nhịp như hát**.
- **Không có câu "See you soon!"** ở cuối mỗi tập (format mới phát lặp).
- **Độ dài:** {len(txt):,} ký tự. Nếu ElevenLabs giới hạn ký tự mỗi lần, tạo thành nhiều phần **đúng thứ tự** rồi ghép thành 1 file, hoặc gửi các phần theo thứ tự, mình ghép giúp.
- **Thứ tự:** giữ nguyên, vì mình tách tập theo thứ tự đăng: {', '.join(order)}

```
{txt}
```
''')
json.dump({'episodes':[{'name':c,'dur':json.load(open(f'plan_nf/meta/{c}.json'))['dur'],'targets':json.load(open(f'plan_nf/meta/{c}.json'))['targets']} for c in order]},open('plan_nf/spec_NF.json','w'))
open('plan_nf/order.txt','w').write('\n'.join(order)+'\n')
json.dump([{'date':str(start+datetime.timedelta(days=di)),'time_vn':vn,'code':c} for di,d in enumerate(DAYS) for (vn,_),c in zip(SLOTS,d)],open('plan_nf/schedule_nf.json','w'),indent=1)
print(len(txt),'ký tự;',order)
