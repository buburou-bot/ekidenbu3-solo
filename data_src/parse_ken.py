# 2025年 県中学総体（都道府県大会）の男子 800/1500/3000m 上位8人の実記録を集計 → real_ken_top8.json
# 出典: 陸上競技 速報・結果ブログ「○○県中学校総体陸上 2025 結果・速報（リザルト）」(blog.neet-shikakugets.com) に転載された各県中体連・陸協の公式リザルト。
#   取得URLは ken/urls.txt。学年別に分かれている種目は、1年を除く（2年・3年・2・3年）の記録を合算して上位8人を取る（共通種目はそのまま）。
#   ブログに2025年の記事がない県（北海道・山形・神奈川・富山・石川・福井・岐阜・静岡・三重・滋賀・大阪・広島・徳島・高知・鹿児島）は未収録。
import re, json, glob, os
P = {}
for f in sorted(glob.glob('ken/neet/[0-9][0-9]_*.html')):
    s = open(f, encoding='utf-8', errors='ignore').read()
    if '男子' not in s or len(s) < 50000 or '2025年' not in s: continue
    pid = int(os.path.basename(f)[:2])
    body = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
    heads = [(m.start(), re.sub(r'<[^>]+>', '', m.group(1)).strip()) for m in re.finditer(r'<h[2-5][^>]*>(.*?)</h[2-5]>', body, flags=re.S)]
    ev = []
    for i, (pos, h) in enumerate(heads):
        if '男子' not in h or '女子' in h or not re.search(r'(800|1500|3000)\s*m', h): continue
        end = heads[i + 1][0] if i + 1 < len(heads) else len(body)
        rows = []
        for tr in re.findall(r'<tr[^>]*>(.*?)</tr>', body[pos:end], flags=re.S):
            tds = [re.sub(r'<[^>]+>', '', x).strip() for x in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', tr, flags=re.S)]
            if len(tds) >= 3 and re.match(r'^\d+$', tds[0]): rows.append(tds[:4])
        ev.append((h, rows))
    P[pid] = ev
def sec(t):
    t = t.strip().replace('"', '.').replace("'", ':')
    m = re.match(r'^(\d+)[:.](\d{1,2})[.](\d{1,2})$', t)   # 4:15.54 / 4.15.54
    if m: return int(m.group(1)) * 60 + int(m.group(2)) + float('0.' + m.group(3))
    return None
real = {}
for pid, ev in P.items():
    out = {}
    for dist in ('800', '1500', '3000'):
        lst = [(h, [sec(r[1]) for r in rows if sec(r[1])]) for h, rows in ev if rows and re.search(dist + r'\s*m', h) and '男子1年' not in h and 'B決勝' not in h]
        allt = []
        for h, ts in lst:
            if '総合結果' in h: allt += ts
            elif not any('総合結果' in h2 and h2.split(' ')[0] == h.split(' ')[0] for h2, _ in lst): allt += ts
        out[dist] = sorted(allt)[:8]
    real[pid] = out
# ブログ側で組が欠けていた種目の手動補正（県公式リザルトPDFで確認）
MANUAL = {
    # 福岡県 第77回福岡県中学校陸上競技大会 男子共通3000m 決勝（2025/7/27） https://www.fukuriku.com/ （リザルトPDF）
    40: {'3000': [516.52, 526.65, 532.32, 534.35, 544.76, 546.21, 558.39, 562.99]},
}
for k, v in MANUAL.items():
    real.setdefault(k, {}).update(v)
json.dump(real, open('real_ken_top8.json', 'w'), ensure_ascii=False, indent=0)
print(len(real), 'prefectures')
