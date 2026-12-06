import re,glob,json
PREF=["北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知","三重","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]
JID=["北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","山梨","新潟","長野","富山","石川","福井","静岡","愛知","三重","岐阜","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","香川","徳島","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]
def sec(t):
    m=re.match(r'(?:(\d+):)?(\d+)\.(\d+)$',t)
    if not m: return None
    return (int(m.group(1) or 0))*60+int(m.group(2))+int(m.group(3))/100
out={}
for ev in ['800','1500','3000']:
    for p in range(1,48):
        s=open(f'jaaf_chu/{ev}_{p}.html',encoding='utf-8',errors='ignore').read()
        rows=re.findall(r'<tr[^>]*>(.*?)</tr>',s,re.S)
        ts=[]
        for r in rows[1:]:
            c=[re.sub(r'<[^>]+>','',x).strip() for x in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>',r,re.S)]
            if len(c)>=6 and c[3]==JID[p-1] and c[5]=='3年':
                t=sec(c[1]);
                if t: ts.append(t)
        ts.sort()
        out.setdefault(JID[p-1],{})[ev]=ts
json.dump(out,open('chu_ranks.json','w'),ensure_ascii=False)
for p in PREF:
    d=out[p]
    def g(ev,k):
        ts=d[ev]; return ts[k-1] if len(ts)>=k else None
    print(p, {ev:(len(d[ev]),g(ev,1),g(ev,8),g(ev,16)) for ev in d})
