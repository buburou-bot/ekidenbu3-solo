# 世界陸上2025東京・パリ五輪2024の男子800/1500/5000/10000mのラウンド別タイムを src/data_world.js に書き出す
# 出典: Wikipedia（英語版）各種目の結果ページ（2026-12 取得）。parse_world.py の parsed.json を使う。
import json, re
d = json.load(open('parsed.json'))
JP = {'Kenya':'ケニア','United States':'アメリカ','France':'フランス','Spain':'スペイン','Ethiopia':'エチオピア','Belgium':'ベルギー','Australia':'オーストラリア','Italy':'イタリア','Canada':'カナダ','Ireland':'アイルランド','Norway':'ノルウェー','Netherlands':'オランダ','Great Britain':'イギリス','Great Britain & N.I.':'イギリス','Algeria':'アルジェリア','Botswana':'ボツワナ','South Africa':'南アフリカ','Uganda':'ウガンダ','Morocco':'モロッコ','Sweden':'スウェーデン','Poland':'ポーランド','Germany':'ドイツ','Portugal':'ポルトガル','Jamaica':'ジャマイカ','Japan':'日本','New Zealand':'ニュージーランド','Refugee Olympic Team':'難民選手団','Burundi':'ブルンジ','Eritrea':'エリトリア','Czech Republic':'チェコ','Mexico':'メキシコ','Bahrain':'バーレーン','Switzerland':'スイス','Uruguay':'ウルグアイ','Austria':'オーストリア','Saint Vincent and the Grenadines':'セントビンセント','Qatar':'カタール','Palestine':'パレスチナ','Armenia':'アルメニア','South Sudan':'南スーダン','Nigeria':'ナイジェリア','Somalia':'ソマリア','Dominica':'ドミニカ国','Venezuela':'ベネズエラ','Cambodia':'カンボジア','Djibouti':'ジブチ','Guatemala':'グアテマラ','Athlete Refugee Team':'難民選手団','Croatia':'クロアチア','India':'インド','Serbia':'セルビア','Malta':'マルタ','Kuwait':'クウェート','Myanmar':'ミャンマー','Solomon Islands':'ソロモン諸島','Ghana':'ガーナ','Brazil':'ブラジル','Rwanda':'ルワンダ','Kyrgyzstan':'キルギス','Luxembourg':'ルクセンブルク','Denmark':'デンマーク','Guam':'グアム','Fiji':'フィジー','Argentina':'アルゼンチン','Nepal':'ネパール'}
# 各ラウンドの設定（実際の方式。nh=組数、auto=各組の着順通過、total=次ラウンドの人数、kind=heat/rep/semi/final）
PLAN = {
 'wch': {
  '800':  [dict(kind='heat',name='予選',nh=7,auto=3,total=24),dict(kind='semi',name='準決勝',nh=3,auto=2,total=8),dict(kind='final',name='決勝')],
  '1500': [dict(kind='heat',name='予選',nh=4,auto=6,total=24),dict(kind='semi',name='準決勝',nh=2,auto=6,total=12),dict(kind='final',name='決勝')],
  '5000': [dict(kind='heat',name='予選',nh=2,auto=8,total=16),dict(kind='final',name='決勝')],
  '10000':[dict(kind='final',name='決勝')]},
 'oly': {
  '800':  [dict(kind='heat',name='予選',nh=6,auto=3,total=18,toRep=True),dict(kind='rep',name='敗者復活',nh=4,auto=1,total=6),dict(kind='semi',name='準決勝',nh=3,auto=2,total=8),dict(kind='final',name='決勝')],
  '1500': [dict(kind='heat',name='予選',nh=3,auto=6,total=18,toRep=True),dict(kind='rep',name='敗者復活',nh=2,auto=3,total=6),dict(kind='semi',name='準決勝',nh=2,auto=6,total=12),dict(kind='final',name='決勝')],
  '5000': [dict(kind='heat',name='予選',nh=2,auto=8,total=16),dict(kind='final',name='決勝')],
  '10000':[dict(kind='final',name='決勝')]},
}
FILES = {('wch','800'):'2025_World_Athletics_Championships_____Men_s_800_metres.html',('wch','1500'):'2025_World_Athletics_Championships_____Men_s_1500_metres.html',('wch','5000'):'2025_World_Athletics_Championships_____Men_s_5000_metres.html',('wch','10000'):'2025_World_Athletics_Championships_____Men_s_10_000_metres.html',
 ('oly','800'):'Athletics_at_the_2024_Summer_Olympics_____Men_s_800_metres.html',('oly','1500'):'Athletics_at_the_2024_Summer_Olympics_____Men_s_1500_metres.html',('oly','5000'):'Athletics_at_the_2024_Summer_Olympics_____Men_s_5000_metres.html',('oly','10000'):'Athletics_at_the_2024_Summer_Olympics_____Men_s_10_000_metres.html'}
import sys
sys.path.insert(0,'.')
from bs4 import BeautifulSoup
def nations(f):  # 各表の（時間のある行の）国名を表の順に返す
    s = BeautifulSoup(open(f, encoding='utf-8'), 'lxml'); out = []
    for t in s.select('table.wikitable'):
        rows = t.select('tr'); hdr = [x.get_text(' ', strip=True) for x in rows[0].select('th,td')]
        if 'Nation' in hdr and 'Athlete' in hdr and ('Time' in hdr or 'Result' in hdr):
            ni, ti = hdr.index('Nation'), (hdr.index('Time') if 'Time' in hdr else hdr.index('Result')); L = []
            for r in rows[1:]:
                cs = [c.get_text(' ', strip=True) for c in r.select('th,td')]
                if len(cs) > max(ni, ti): L.append(cs[ni])
            out.append(L)
    return out
res = {}
for (comp, dist), f in FILES.items():
    tabs = d[f]; nat = nations(f)
    assert len(tabs) == len(nat), (f, len(tabs), len(nat))
    stages = {}
    for t, ns in zip(tabs, nat):
        ctx = ' '.join(t['ctx'])
        st = 'rep' if 'Repechage' in ctx else 'semi' if 'Semi' in ctx else 'final' if re.search(r'Final$', t['ctx'][-1]) or t['ctx'][-1] == 'Final' else 'heat'
        L = stages.setdefault(st, {'t': [], 'nat': []})
        for r, n in zip(t['rows'], ns):
            if r['t'] and 'DSQ' not in r['n'] and 'DQ' not in r['n']:
                L['t'].append(int(round(r['t'] * 100))); L['nat'].append(JP.get(n, n))
    plan = PLAN[comp][dist]
    order = [p['kind'] for p in plan]
    stg = []
    for k in order:
        L = stages[k]; idx = sorted(range(len(L['t'])), key=lambda i: L['t'][i])
        lo = L['t'][idx[0]]; idx = [i for i in idx if L['t'][i] <= lo * 1.10]  # 転倒・棄権に近い極端な遅れは除く
        stg.append({'t': [L['t'][i] for i in idx], 'nat': [L['nat'][i] for i in idx]})
    res.setdefault(comp, {})[dist] = {'plan': plan, 'stages': stg}
    print(comp, dist, [(p['kind'], len(s['t']), s['t'][0], s['t'][-1]) for p, s in zip(plan, stg)])
out = {'std': {'wch': {'800': 10300, '1500': 21000, '5000': 77000, '10000': 160800},
               'oly': {'800': 10300, '1500': 21000, '5000': 77000, '10000': 160800}},
       'tol': {'800': 0.035, '1500': 0.035, '5000': 0.035, '10000': 0.04},
       'ev': res}
with open('../../src/data_world.js', 'w', encoding='utf-8') as fo:
    fo.write('// 世界陸上・オリンピック男子トラックのラウンド別タイム（data_src/world/make_world.py で生成）\n')
    fo.write('// 出典: 世界陸上2025東京・パリ五輪2024の男子800/1500/5000/10000mの結果（Wikipedia 英語版、2026-12取得）。参加標準記録は World Athletics の Beijing 2027 / LA28 要項。\n')
    fo.write('var WORLD = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
