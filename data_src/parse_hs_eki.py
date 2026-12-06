import re,json
L=open('hs2025.txt',encoding='utf-8').read().split('\n')
JID=["北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","山梨","新潟","長野","富山","石川","福井","静岡","愛知","三重","岐阜","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","香川","徳島","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]
out={}
for i,l in enumerate(L):
    m=re.match(r'^\s*(\d+)\s+(\d+)\s+(\d):(\d\d):(\d\d)\s+(\S+)',l)
    if not m: continue
    t=int(m.group(3))*3600+int(m.group(4))*60+int(m.group(5))
    pref=None
    for j in (i+1,i,i+2):
        mm=re.match(r'^\s{8,}((?:[^\sA-Za-z0-9ｱ-ﾝ(\-]\s?){2,5})(?:\s{2,}|$)',L[j])
        if mm:
            pref=mm.group(1).replace(' ',''); break
    if pref in JID and pref not in out: out[pref]={'t':t,'team':m.group(6),'rank':int(m.group(1))}
print(len(out),[p for p in JID if p not in out])
json.dump(out,open('hs_eki.json','w'),ensure_ascii=False)
for p in JID: 
    if p in out: print(p,out[p])
