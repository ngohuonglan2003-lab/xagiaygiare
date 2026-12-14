# Meta + nhạc/SFX + bản xem trước 540x960 cho 21 tập NF (4 luồng)
set -e; mkdir -p plan_nf/meta
for i in $(seq -w 1 21); do c=NF$i; node export_meta.js sb_$c.html > plan_nf/meta/$c.json; python3 audio_auto.py plan_nf/meta/$c.json plan_nf/music_sfx_$c.wav >/dev/null; done
for i in $(seq -w 1 21); do c=NF$i; d=$(python3 -c "import json;print(json.load(open('plan_nf/meta/$c.json'))['dur'])")
  (EP_FILE=sb_$c.html ENV_DIR=none DUR=$d node render.js en plan_nf/Preview_$c.mp4 plan_nf/music_sfx_$c.wav preview >/dev/null 2>&1) &
  while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 2; done; done; wait; echo DONE
