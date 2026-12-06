#!/bin/bash
# ken/urls.txt の各ページを ken/neet/NN_pref.html に保存（parse_ken.py の入力）
cd "$(dirname "$0")"; mkdir -p ken/neet
grep -v '^#' ken/urls.txt | while read id r url; do
  curl -sSL -A "Mozilla/5.0" -m 30 "$url" -o "ken/neet/$(printf %02d $id)_$r.html"; sleep 0.3
done
