// Round 18 のUI: 県通信の1年1500m（タイムレース）、ジュニアオリンピック、国体（出場する／しない）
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
// 県通信 1年1500m
let e=w.G.sched.find(x=>x.key==='chu_tsushin'); w.G.day=e.day; w.render(); click('会場へ');
let t=text();
if(!/1年1500m/.test(t)) fail('1年1500m button'); if(!/タイムレース決勝/.test(t)) fail('TR note'); if(!/全中に1年1500mはありません/.test(t)) fail('no zenchu note');
const tg=btns().filter(b=>b.textContent.includes('この種目に出る'));
tg[1].click(); btns().filter(b=>b.textContent.includes('この種目に出る')).pop().click(); // 1500 → 1年1500m に置き換わる
if(!/エントリーを確定して出場（1年1500m）/.test(text().replace(/\s/g,'').replace('エントリーを確定して出場（','エントリーを確定して出場（'))) { const m=text().match(/エントリーを確定して出場（[^）]*）/); if(!m||!/1年1500m/.test(m[0])||/1500m＋/.test(m[0])) fail('replace same base '+(m&&m[0])); }
click('エントリーを確定'); t=text();
if(!/タイムレース決勝/.test(t)||!/第\d+組/.test(t)) fail('TR round screen '+t.slice(0,200));
click('決勝にスタート')||click('スタート')||click('レース'); t=text(); if(!/全体 \d+位/.test(t)) fail('TR result '+t.slice(0,200));
if(!/各組の結果（タイムレース）/.test(t)) fail('TR heats details');
console.log('県通信1年1500m:', t.match(/全体 \d+位[^\n]{0,20}/)?.[0]);
playOut();
// ジュニアオリンピック（中3）
w.UI.race=null; w.G.buin.forEach(b=>{if(b)b[7]=3;}); w.G.year=3; e=w.G.sched.find(x=>x.key==='chu_jo'); w.G.entries={}; w.G.day=e.day-20;
w.setPB(w.G.P,'3000',w.natThreshold(w.MEET.chu_jo,'3000_3')-100); w.G.day=e.day; w.G.buin[w.G.P][11]=w.G.buin[w.G.P][12]=w.G.buin[w.G.P][13]=300; w.render();
if(!w.eventAvailable(e)) fail('JO available'); click('会場へ'); t=text();
if(!/ジュニアオリンピック/.test(t)||!/3年3000m/.test(t)||/1年1500m/.test(t)||/2年1500m/.test(t)) fail('JO pre '+t.slice(0,300));
if(!/県内の同学年3位相当/.test(t)) fail('JO rule text');
click('この種目に出る'); t=text(); if(!/タイムレース決勝/.test(t)) fail('JO TR'); click('決勝にスタート')||click('スタート')||click('レース'); playOut(); t=text();
if(!/3年3000m/.test(t)||!/★/.test(t)) fail('JO result '+t.slice(0,160)); console.log('JO結果:', t.match(/\d+位[^\n]{0,20}/)?.[0]||'');
click('練習にもどる');
// 国体（少年A）：出場しない／する
w.UI.race=null; w.G.ed='kou'; w.G.sched=w.buildSchedule('kou'); w.G.reki.kou=w.G.reki.kou||{}; w.G.entries={}; w.G.buin.forEach(b=>{if(b)b[7]=3;});
e=w.G.sched.find(x=>x.key==='kou_kokutai'); w.G.year=4; w.G.day=e.day-20; w.setPB(w.G.P,'5000',w.natThreshold(w.MEET.kou_kokutai,'5000')-100); w.G.day=e.day; w.render();
click('会場へ'); t=text(); if(!/国民スポーツ大会（少年A）/.test(t)||!/出場するかどうかは選べます/.test(t)) fail('国体 pre '+t.slice(0,200));
if(!btns().some(b=>b.textContent.includes('出場しない（応援）'))) fail('skip button');
click('出場しない（応援）'); t=text(); if(/★/.test(t)&&w.UI.race.res.events[0].rows.some(r=>r.me)) fail('skipped but me in results');
console.log('国体(出場しない):', w.UI.race.res.events[0].rows.length, '人 自分なし=', !w.UI.race.res.events[0].rows.some(r=>r.me));
w.UI.race=null; w.G.entries={}; w.render(); click('会場へ'); click('この種目に出る'); playOut(); t=text(); if(!w.UI.race.res.events[0].rows.some(r=>r.me)) fail('国体 出場');
console.log('国体(出場):', w.UI.race.res.events[0].rows.find(r=>r.me).rank+'位 / '+w.UI.race.res.events[0].rows.length+'人');
// スケジュール表の表示
w.UI.race=null; w.G.entries={}; w.G.day=e.day-30; w.G.buin[w.G.P][33]=599999; w.G.recent={}; w.G.buin[w.G.P][34]=599999;
w.UI.tab='sched'; if(typeof w.viewSched==='function'){ const h=w.viewSched(); if(!/県代表に選ばれていません/.test(h)) fail('sched text'); if(!/国民スポーツ大会（少年A）/.test(h)) fail('sched has 国体'); }
console.log('ERRS',errs); if(errs.length) process.exitCode=1;
if(!process.exitCode) console.log('ui_round18 OK');
