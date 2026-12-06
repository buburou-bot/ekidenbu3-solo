#!/bin/bash
# 全中通信 2025 JAAF ranking (3年男子, 指定大会記録) per prefecture
cd "$(dirname "$0")/jaaf_chu"
for ev in 104:800 105:1500 144:3000; do
  id=${ev%%:*}; nm=${ev##*:}
  for p in $(seq 1 47); do
    f="${nm}_${p}.html"
    [ -s "$f" ] && continue
    echo "$id $nm $p"
  done
done | xargs -P 4 -L 1 bash -c 'curl -sS -A "Mozilla/5.0" "https://www.jaaf.or.jp/remote/juniorhighschool/2025/ranking/?event_id=$0&type_id=2&prefecture_id=$2&school_year=3" -o "$1_$2.html"; sleep 0.3'
