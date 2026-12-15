# Sau khi có giọng: dựng lại theo độ dài giọng thật → meta, nhạc/SFX, cập nhật targets/dur trong voice_in/cfg_*.json
set -e; bash plan_nf/build.sh >/dev/null
for c in $(cat plan_nf/order.txt); do node export_meta.js sb_$c.html > plan_nf/meta/$c.json; python3 audio_auto.py plan_nf/meta/$c.json music_sfx_$c.wav >/dev/null
  python3 -c "import json;m=json.load(open('plan_nf/meta/$c.json'));x=json.load(open('voice_in/cfg_$c.json'));x['dur']=m['dur'];x['targets']=m['targets'];json.dump(x,open('voice_in/cfg_$c.json','w'))"; done
python3 -c "
import json;o=open('plan_nf/order.txt').read().split();json.dump({'episodes':[{'name':c,'dur':json.load(open(f'plan_nf/meta/{c}.json'))['dur'],'targets':json.load(open(f'plan_nf/meta/{c}.json'))['targets']} for c in o]},open('plan_nf/spec_NF.json','w'))"
echo retimed
