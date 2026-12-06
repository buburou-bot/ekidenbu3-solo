#!/bin/bash
# 全国高校リモート陸上 2025 JAAF ranking (男子, 全学年, 都道府県別)
cd "$(dirname "$0")/jaaf_hs"
for ev in 104:800 105:1500 106:5000; do
  id=${ev%%:*}; nm=${ev##*:}
  for p in $(seq 1 47); do
    f="${nm}_${p}.html"
    [ -s "$f" ] && continue
    echo "$id $nm $p"
  done
done | xargs -P 4 -L 1 bash -c 'curl -sS -A "Mozilla/5.0" "https://www.jaaf.or.jp/remote/highschool/2025/ranking/?event_id=$0&type_id=2&prefecture_id=$2" -o "$1_$2.html"; sleep 0.3'
