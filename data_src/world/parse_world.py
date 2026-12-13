# 世界陸上2025東京・パリ五輪2024の男子800/1500/5000/10000mの結果表（Wikipedia）をラウンド別に取り出す
import re, json, glob, sys
from bs4 import BeautifulSoup
def tsec(s):
    s=s.strip().replace('\u2009','')
    m=re.match(r'^(?:(\d+):)?(\d+):(\d\d(?:\.\d+)?)$',s)  # h:mm:ss or m:ss.xx
    if m:
        if m.group(1) is not None: return int(m.group(1))*3600+int(m.group(2))*60+float(m.group(3))
        return int(m.group(2))*60+float(m.group(3))
    m=re.match(r'^(\d+\.\d+)$',s)
    return float(m.group(1)) if m else None
def parse(f):
    s=BeautifulSoup(open(f,encoding='utf-8'),'lxml')
    out=[]; ctx=[]
    body=s.select_one('div.mw-parser-output')
    for el in body.find_all(['h2','h3','h4','table'],recursive=True):
        if el.name in('h2','h3','h4'):
            t=el.get_text(' ',strip=True).replace('[edit]','').strip()
            lvl=int(el.name[1]); ctx=[c for c in ctx if c[0]<lvl]+[(lvl,t)]
        elif 'wikitable' in (el.get('class') or []):
            rows=el.select('tr'); hdr=[c.get_text(' ',strip=True) for c in rows[0].select('th,td')]
            if 'Time' in hdr and 'Place' not in hdr and 'Rank' not in hdr: pass
            if not(('Time' in hdr or 'Result' in hdr or 'Mark' in hdr) and ('Athlete' in hdr)): continue
            ti=[i for i,h in enumerate(hdr) if h in('Time','Result','Mark')][0]
            ni=hdr.index('Notes') if 'Notes' in hdr else None
            res=[]
            for r in rows[1:]:
                cs=[c.get_text(' ',strip=True) for c in r.select('th,td')]
                if len(cs)<=ti: continue
                res.append({'pl':cs[0],'t':tsec(cs[ti].split(' ')[0]),'raw':cs[ti],'n':(cs[ni] if ni is not None and len(cs)>ni else '')})
            out.append({'ctx':[c[1] for c in ctx],'rows':res})
    return out
if __name__=='__main__':
    allr={}
    for f in sorted(glob.glob('*.html')):
        allr[f]=parse(f)
    json.dump(allr,open('parsed.json','w'),ensure_ascii=False)
    for f,v in allr.items():
        print('==',f)
        for t in v:
            ok=[r['t'] for r in t['rows'] if r['t']]
            print('  ',' > '.join(t['ctx'][-2:]),len(t['rows']),len(ok), ok[:2], 'notes:',sorted(set(r['n'] for r in t['rows'] if r['n']))[:6])
