# 都道府県レベル表を生成: src/data_pref.js
#  入力: chu_ranks.json (JAAF 全中通信2025 ランキング 男子3年 指定大会記録), hs_ranks.json (JAAF 全国高校リモート2025 男子 全学年),
#        hs_eki.json (全国高校駅伝2025 男子 都道府県代表の記録), 下の CHU_EKI (全国中学駅伝2025 男子 都道府県代表の記録)
import json, math, statistics
JIS=["北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知","三重","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]
def mmss(s): m,x=s.split(':'); return int(m)*60+int(x)
CHU_EKI={k:mmss(v) for k,v in {"群馬":"57:01","宮崎":"57:38","神奈川":"57:52","千葉":"57:58","長野":"57:58","兵庫":"58:21","福岡":"58:35","京都":"58:42","山口":"58:53","熊本":"58:54","福井":"58:56","鹿児島":"59:13","新潟":"59:13","福島":"59:15","埼玉":"59:19","岩手":"59:29","大分":"59:31","茨城":"59:34","愛知":"59:35","石川":"59:39","東京":"59:47","高知":"59:50","広島":"59:53","栃木":"59:55","秋田":"59:57","愛媛":"59:57","岐阜":"59:58","山形":"60:00","宮城":"60:02","静岡":"60:04","山梨":"60:19","大阪":"60:20","滋賀":"60:31","鳥取":"60:35","三重":"60:35","青森":"60:47","奈良":"60:49","岡山":"61:23","島根":"61:36","佐賀":"61:46","和歌山":"61:52","香川":"62:01","富山":"62:11","徳島":"62:24","沖縄":"62:36","北海道":"62:42","長崎":"63:00"}.items()}
assert len(CHU_EKI)==47
chu=json.load(open('chu_ranks.json')); hs=json.load(open('hs_ranks.json')); hse=json.load(open('hs_eki.json'))
NKEEP=72
def keep(ts):
    """上位記録そのもの（秒, 0.1秒単位）を最大72位まで保存。72位に満たない県は存在する分だけ（足りない分は実行時に末尾の傾きで外挿）"""
    return [round(t,1) for t in ts[:NKEEP]]
rows=[]
for p in JIS:
    rows.append({'n':p,
      'chu':{ev:keep(chu[p][ev]) for ev in ['800','1500','3000']},
      'hs':{ev:keep(hs[p][ev]) for ev in ['800','1500','5000']},
      'ekiC':CHU_EKI[p],'ekiH':hse[p]['t'],'ekiHteam':hse[p]['team'],'ekiHrank':hse[p]['rank']})
# 駅伝レベル指数（県総体補正の前の全中通信ランキングから算出）: 3000m(5000m) の12位相当タイム と 全国駅伝代表の記録 を、全県の中央値に対する比で平均
def at(f,k):
    return f[k-1] if len(f)>=k else f[-1]+(k-len(f))*3.0
mC3=statistics.median(at(r['chu']['3000'],12) for r in rows)
mH5=statistics.median(at(r['hs']['5000'],12) for r in rows)
mEC=statistics.median(r['ekiC'] for r in rows); mEH=statistics.median(r['ekiH'] for r in rows)
for r in rows:
    r['idxC']=round(0.5*(at(r['chu']['3000'],12)/mC3-1)+0.5*(r['ekiC']/mEC-1),4)
    r['idxH']=round(0.5*(at(r['hs']['5000'],12)/mH5-1)+0.5*(r['ekiH']/mEH-1),4)
# --- 2025年 県中学総体の実測上位8人（parse_ken.py）で上位を補正（中学の記録表のみ）---
#  ・全中通信ランキングは「指定大会に出た3年生の年間ベスト」なので、県によっては上位が実際の県総体より遅い/速い。
#  ・1〜8位: 実測値と表の同順位のうち速い方（県総体にエース級が不出場／ブログ転載で速い組が欠けた場合に、実力より遅くしないため）。
#  ・9位以降: 表の記録のうち、補正後8位より遅いものを残す（足りない分は prefTime が末尾傾きで外挿）。
KEN=json.load(open('real_ken_top8.json'))
nken=0
for i,r in enumerate(rows):
    kr=KEN.get(str(i+1))
    if not kr: continue
    nken+=1; r['ken']=1
    for ev in ['800','1500','3000']:
        R=kr[ev]; T=r['chu'][ev]
        top=[round(min(R[k], T[k]) if k<len(T) else R[k],1) for k in range(len(R))]
        top.sort()
        tail=[t for t in T if t>top[-1]]
        r['chu'][ev]=(top+tail)[:NKEEP]
print('県総体の実測で補正した県:',nken)
# --- 800m / 3000m の厚さを 1500m と整合させる（ラウンド2.3）---
#  全中通信ランキングは「指定大会に出た3年生の年間ベスト」で、3000m は掲載人数が少ない県が多い（中央値24人。愛媛9人）。
#  実際の中学大会は1人2種目まで（県総体・通信）で、1500m上位は3000m・800mも走るので、種目別の厚さは1500mとほぼ同じになる。
#  2025年 県総体の実測上位8人(32県)では 3000m/1500m ≒ 2.20（3位以降）、1500m/800m ≒ 2.05→2.03 だった。
#  → 3000m = 1500m×2.205, 800m = 1500m÷2.04 を「同順位の目安」とし、記録表がそれより遅い順位は目安に置き換える（速い方は残す）。
#    県総体の実測がある順位（上位8人）はそのまま。実測のない県は1位から目安と比較する。順位は必ず非減少にする。
RATIO={'3000':2.205,'800':1/2.04}
def extend(B,k):
    n=len(B)
    if k<n: return B[k]
    k0=max(0,n-6); slope=max(1.5,(B[-1]-B[k0])/max(1,n-1-k0)) if n>1 else 3
    return B[-1]+(k-(n-1))*slope
chg={}
for i,r in enumerate(rows):
    B=r['chu']['1500']
    for ev in ['3000','800']:
        T=r['chu'][ev]; L=max(len(B),len(T)); kr=KEN.get(str(i+1))
        keep=len(kr[ev]) if kr else 0
        new=[]
        for k in range(L):
            d=extend(B,k)*RATIO[ev]
            if k<keep and k<len(T): v=T[k]
            elif k<len(T): v=min(T[k],d)
            else: v=d
            if new and v<new[-1]: v=new[-1]
            new.append(round(v,1))
        chg.setdefault(ev,[]).append((T,new))
        r['chu'][ev]=new
for ev,lst in chg.items():
    out=[]
    for k in (1,3,8,9,12,24,48):
        ds=[]
        for T,new in lst:
            a=T[k-1] if len(T)>=k else None; b=new[k-1] if len(new)>=k else None
            if a is None and len(T)>0: a=T[-1]+(k-len(T))*3
            if a and b: ds.append(b/a-1)
        out.append('%d位:%+.1f%%(n=%d)'%(k,100*statistics.median(ds),len(ds)))
    print('中学',ev,'の中央値変化',' '.join(out), '／ 配列長の中央値 %d→%d'%(statistics.median(len(T) for T,_ in lst),statistics.median(len(n) for _,n in lst)))

js="// 自動生成: data_src/make_pref.py （出典は README.md 参照）\n// chu/hs: 各都道府県の記録を速い順に並べたもの（種目別、最大72人）[秒]。k位の相手選手のタイム = 配列[k-1]（下位の補間・頭打ちは logic_game.js の prefTime）\n// idxC/idxH: 県駅伝の強さ指数（正=弱い/負=強い）。ekiC/ekiH: 全国中学/高校駅伝2025の都道府県代表の記録[秒]\nconst PREFDATA = [null,\n"+",\n".join(json.dumps(r,ensure_ascii=False) for r in rows)+"\n];\n"
open('../src/data_pref.js','w',encoding='utf-8').write(js)
print(len(rows),'prefs; median chu3000@12=%.1f hs5000@12=%.1f'%(mC3,mH5))
for r in rows:
    f=lambda k,ev,c='chu': at(r[c][ev],k)
    print('%-4s chu1500 k1=%.1f k8=%.1f k48=%.1f (n=%d) | 800 k1=%.1f | 3000 k1=%.1f k12=%.1f| hs1500 k1=%.1f k48=%.1f hs5000 k1=%.0f k12=%.0f k48=%.0f | idxC=%+.3f idxH=%+.3f'%(r['n'],f(1,'1500'),f(8,'1500'),f(48,'1500'),len(r['chu']['1500']),f(1,'800'),f(1,'3000'),f(12,'3000'),f(1,'1500','hs'),f(48,'1500','hs'),f(1,'5000','hs'),f(12,'5000','hs'),f(48,'5000','hs'),r['idxC'],r['idxH']))
