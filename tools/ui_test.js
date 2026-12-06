const {JSDOM, VirtualConsole}=require('jsdom');
const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../ekidenbu3_solo.html','utf8');
const vc=new VirtualConsole(); let errs=[];
vc.on('jsdomError',e=>{errs.push(e.message+' '+(e.detail&&e.detail.stack||''));});
vc.on('error',e=>errs.push('console.error '+e));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc,pretendToBeVisual:true});
const w=dom.window, d=w.document;
w.confirm=()=>true; w.alert=m=>errs.push('alert '+m); w.scrollTo=()=>{};
w.dispatchEvent(new w.Event('load'));
function btns(){return [...d.querySelectorAll('button')];}
function click(txt){const b=btns().find(b=>b.textContent.includes(txt)&&!b.disabled); if(!b) return false; b.click(); return true;}
function must(c,m){ if(!c){ errs.push('FAIL '+m); } }
must(click('はじめから'),'title');
d.getElementById('nsei').value='山田'; d.getElementById('npref').value=String(+(process.argv[2]||1+Math.floor(Math.random()*47))); must(click('入部する'),'newgame'); console.log('pref',w.prefName(w.G.prefId));
let steps=0, tabsVisited=0, races={};
const pri=['エントリーを確定','この種目に出る','出場する','スタート','最後まで','決勝へ','次の種目','総合結果を見る','練習にもどる','出場しない（応援）'];
while(steps<20000){
  steps++;
  if(errs.length) break;
  const G=w.G, UI=w.UI;
  if(G.ended){ break; }
  if(G.pendingEdition){ if(G.offers&&G.offers.length&&Math.random()<0.7){ w.UI.offerSel=0; w.render(); } must(click('へ'),'proceed'); if(G.ed==='kou') console.log('  → kou',w.prefName(G.prefId),G.teamName); continue; }
  if(UI.race){ races[UI.race.e.kind]=(races[UI.race.e.kind]||0)+1; if(UI.race.e.kind==='meet'){ if(UI.race.stage==='pre'&&w.meetMaxEv(w.MEET[UI.race.e.key])>1&&Math.random()<0.7){ const mx=w.meetMaxEv(w.MEET[UI.race.e.key]); const ok=w.MEET[UI.race.e.key].dists.filter(x=>w.meetPlayerCanEnter(UI.race.e,x)); const want=1+Math.floor(Math.random()*Math.min(mx,ok.length)); ok.sort(()=>Math.random()-0.5).slice(0,want).forEach(x=>w.meetToggle(x)); races.dbl=(races.dbl||0)+(want>1?1:0); } if(UI.race.stage==='round'&&Math.random()<0.5){ w.me()[31]=Math.floor(Math.random()*4); w.render(); } races['m_'+UI.race.stage]=(races['m_'+UI.race.stage]||0)+1; } let ok=false; for(const p of pri){ if(click(p)){ok=true;break;} } if(!ok){ errs.push('stuck race '+d.body.textContent.slice(0,300)); break;} continue; }
  if(UI.msgs.length){ click('OK'); continue; }
  if(click('会場へ')) continue;
  if(steps%50===0){ for(const t of ['部員','スケジュール','記録','pt一覧','設定','セーブ']){ click(t); tabsVisited++; }
    for(const t of ['大会履歴','歴代記録','区間記録','経歴','自己記録']) click(t);
    // 部員詳細
    const tr=d.querySelector('tr[onclick]'); 
    click('練習'); }
  if(steps===300){ click('セーブ'); const sb=btns().filter(b=>b.textContent==='セーブ'); sb[0].click(); click('OK'); click('練習'); }
  const r=Math.random(); const mb=['ローテ','スピ２','スタ２','精神２','休養日','スピ１','スタ３'][Math.floor(r*7)]; click(mb);
  must(click('7日すすめる'),'advance '+d.body.textContent.slice(0,200));
}
// load test
const G=w.G, b=G.buin[G.P];
console.log('steps',steps,'ended',G.ended,'ed',G.ed,'races',JSON.stringify(races),'tabs',tabsVisited);
console.log('PB', ['800','1500','3000','5000','10000','half'].map(x=>x+':'+w.pbStr(b,x)).join(' '), 'eki',b[51],b[54]);
console.log('hist',G.hist.length, 'slot1', w.slotInfo('1'));
console.log('ending text:', d.body.textContent.slice(0,200));
console.log('ERRS', errs.slice(0,5));
// load slot then render each tab
w.loadSlot('1'); for(const t of ['部員','スケジュール','記録','設定','セーブ','練習']) click(t);
console.log('after load', w.G.ed, errs.length);
