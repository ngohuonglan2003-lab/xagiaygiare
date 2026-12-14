# Dựng lại toàn bộ 21 tập NF từ nf_lib.js + episodes_nf.py
python3 plan_nf/episodes_nf.py && for i in $(seq -w 1 21); do python3 mk_ep.py sb_NF${i}_body.js sb_NF${i}.html; done
