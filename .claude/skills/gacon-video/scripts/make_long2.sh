#!/bin/bash
# Video dài 16:9 ghép từ tập bất kỳ đã có giọng. bash make_long2.sh "Chữ màn mở đầu" OUT list.txt
# list.txt mỗi dòng: html|thư_mục_giọng|file_mix|thời_lượng|Tên chương[|cắt_đuôi giây, mặc định 0.9; tập NF dùng 0.15]
set -e; NAME=$1; OUT=$2; LIST=$3
sed "s/ep:'Kindness Stories'/ep:'$NAME'/" title_body.js > _title_body.js && python3 mk_ep.py _title_body.js _title_long.html
python3 -c "
import sys; sys.path.insert(0,'.')
from sfxlib import *
T=Track(5.6); music(T); intro_sfx(T); T.write('_music_title.wav')"
rm -f _long_*.mp4; LAND=1 EP_FILE=_title_long.html DUR=5.6 node render.js en _long_00.mp4 _music_title.wav >/dev/null 2>&1 &
k=0; while IFS='|' read -r h v m d nm; do [ -z "$h" ] && continue; k=$((k+1))
  (LAND=1 ENV_DIR=$v EP_FILE=$h DUR=$d node render.js en _long_$(printf %02d $k).mp4 $m >/dev/null 2>&1) &
  while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 2; done; done < $LIST; wait
mapfile -t NM < <(sed '/^$/d' $LIST | cut -d'|' -f5); mapfile -t TR < <(sed '/^$/d' $LIST | awk -F'|' '{print ($6==""?0.9:$6)}')
files=$(ls _long_*.mp4 | sort); N=$(echo "$files" | wc -l); args=""; filt=""; i=0; t=0; echo "0:00 Intro" > ${OUT}_chapters.txt
for f in $files; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); [ $i -gt 0 ] && [ $i -lt $((N-1)) ] && d=$(python3 -c "print($d-${TR[$((i-1))]})")
  if [ $i -gt 0 ]; then echo "$(python3 -c "t=int($t);print(f'{t//60}:{t%60:02d}')") ${NM[$((i-1))]}" >> ${OUT}_chapters.txt; fi
  args="$args -t $d -i $f"; filt="$filt[$i:v][$i:a]"; t=$(python3 -c "print($t+$d)"); i=$((i+1)); done
ffmpeg -loglevel error -y $args -filter_complex "${filt}concat=n=$N:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -movflags +faststart $OUT.mp4
rm -f _long_*.mp4; echo "OK $OUT.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT.mp4)s"; cat ${OUT}_chapters.txt
