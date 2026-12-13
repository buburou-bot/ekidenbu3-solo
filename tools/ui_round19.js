// Round 19 のUI: 国体県予選（少年B）→国体B、日程画面の選考ルール、高校の3000m記録会・自己ベスト表示
const {JSDOM, VirtualConsole}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../ekidenbu3_solo.html','utf8');
const vc=new VirtualConsole(); let errs=[]; vc.on('jsdomError',e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc});
const w=dom.window,d=w.document; w.confirm=()=>true; w.scrollTo=()=>{}; w.dispatchEvent(new w.Event('load'));
const btns=()=>[...d.querySelectorAll('button')];
const click=t=>{const b=btns().find(b=>b.textContent.includes(t)&&!b.disabled); if(b){b.click();return true;} return false;};
const text=()=>d.getElementById('app').textContent;
function fail(m){ console.error('FAIL',m); process.exitCode=1; }
function playOut(){ let g=0; while(w.UI.race && w.UI.race.stage!=='res' && g++<30){ if(click('決勝にスタート')||click('スタート')||click('レース')) continue; if(click('次の種目')||click('総合結果を見る')) continue; fail('stuck '+text().slice(0,160)); break; } }
click('はじめから'); d.getElementById('npref').value='13'; click('入部する');
// 中3：日程画面に選考ルール
w.G.buin.forEach(b=>{if(b)b[7]=3;}); w.G.year=3; w.G.day=w.G.sched.find(x=>x.key==='chu_kyosenB').day; w.UI.tab='sched'; w.render(); let t=text();
if(!/全国大会の選考/.test(t)||!/国体県予選/.test(t)||!/優勝/.test(t)) fail('schedule rules '+t.slice(0,200));
if(!/国民スポーツ大会（少年B）/.test(t)) fail('kokutai B in schedule');
if(/対象外（高1のみ）/.test(t)) fail('wrong status');
// 県予選に出て優勝 → 国体B
const ky=w.G.sched.find(x=>x.key==='chu_kyosenB'); const P=w.G.buin[w.G.P]; for(let k=11;k<=13;k++) P[k]=900;
w.UI.tab='main'; w.render(); click('会場へ'); t=text();
if(!/国体県予選/.test(t)||!/優勝すると県代表/.test(t)||!/タイムレース決勝/.test(t)) fail('kyosen pre '+t.slice(0,300));
click('この種目に出る'); t=text(); if(!/第\d+組|タイムレース/.test(t)) fail('kyosen round '+t.slice(0,160));
click('決勝にスタート')||click('スタート')||click('レース'); playOut(); t=text(); if(!/1位|★/.test(t)) fail('kyosen result '+t.slice(0,200));
console.log('県予選結果:', (t.match(/\d+位[^\n]{0,24}/)||[''])[0]);
if(!w.natWon('B',w.G.P)) fail('natWon B');
click('練習にもどる'); w.UI.race=null;
const kb=w.G.sched.find(x=>x.key==='chu_kokutaiB'); w.G.day=kb.day; w.render(); click('会場へ'); t=text();
if(!/国民スポーツ大会（少年B）/.test(t)||!/国体県予選（少年B 3000m）で優勝して県代表/.test(t)) fail('kokutaiB pre '+t.slice(0,300));
if(!btns().some(b=>b.textContent.includes('出場しない（応援）'))) fail('skip button');
click('この種目に出る'); playOut(); t=text(); if(!w.UI.race.res.events[0].rows.some(r=>r.me)) fail('kokutaiB me');
console.log('国体B:', w.UI.race.res.events[0].rows.find(r=>r.me).rank+'位 / '+w.UI.race.res.events[0].rows.length+'人 優勝 '+w.UI.race.res.events[0].rows[0].s);
// 負けた年は「県代表に選ばれていません」
w.UI.race=null; w.G.year=4; w.G.entries={}; w.G.day=kb.day-40; w.UI.tab='sched'; w.render(); t=text(); if(!/県代表に選ばれていません/.test(t)) fail('not selected text');
// 高校：高1の日程・3000m記録会・自己ベスト
w.UI.race=null; w.G.ed='kou'; w.G.sched=w.buildSchedule('kou'); w.G.reki.kou=w.G.reki.kou||{}; w.G.entries={}; w.G.buin.forEach(b=>{if(b)b[7]=1;}); w.G.year=5; w.G.day=100; w.UI.tab='sched'; w.render(); t=text();
if(!/国体県予選（少年B 3000m）/.test(t)||!/国民スポーツ大会（少年B）/.test(t)||!/国民スポーツ大会（少年A）/.test(t)) fail('kou schedule '+t.slice(0,200));
if(!/対象外（高1のみ）/.test(t)&&!/高1/.test(t)) fail('kou status');
if(!/記録会　1500m＋3000m/.test(t)) fail('kou 3000m kiroku');
if(!/高2・高3/.test(t)||!/高1だけ/.test(t)) fail('kou rules card');
w.UI.tab='rec'; w.UI.recTab='reki'; w.render(); t=text(); if(!/3000m/.test(t)) fail('歴代に3000m');
console.log('ERRS',errs); if(errs.length) process.exitCode=1;
if(!process.exitCode) console.log('ui_round19 OK');
