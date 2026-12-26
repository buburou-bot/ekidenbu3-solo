// 大会は種目ごとに日が分かれ、2種目は別日に走る
const {JSDOM, VirtualConsole}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../ekidenbu3_solo.html','utf8');
const vc=new VirtualConsole(); let errs=[]; vc.on('jsdomError',e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc});
const w=dom.window,d=w.document; w.confirm=()=>true; w.scrollTo=()=>{}; w.dispatchEvent(new w.Event('load'));
const btns=()=>[...d.querySelectorAll('button')];
const click=t=>{const b=btns().find(b=>b.textContent.includes(t)&&!b.disabled); if(b){b.click();return true;} return false;};
function fail(m){ console.error('FAIL',m); process.exitCode=1; }
function playOut(){ let g=0; while(w.UI.race && w.UI.race.stage!=='res' && g++<30){ if(click('決勝へ')||click('決勝にスタート')||click('スタート')||click('レース')) continue; if(click('総合結果を見る')) continue; fail('stuck '+d.body.textContent.slice(0,200)); break; } }
click('はじめから'); d.getElementById('npref').value='13'; click('入部する');
const days=w.G.sched.filter(x=>x.key==='chu_tsushin');
if(days.length!==4) fail('tsushin split '+days.length);
let e=days.find(x=>x.dist==='1500');
w.G.day=e.day; w.render();
if(!click('会場へ')) fail('会場へ');
let txt=d.getElementById('app').textContent;
if(!/1人2種目まで/.test(txt)) fail('rule text');
if(!/種目ごとに日を分け/.test(txt)) fail('split-day text');
const toggles=btns().filter(b=>b.textContent.includes('この種目に出る'));
if(toggles.length!==1) fail('one event today '+toggles.length);
if(!click('この種目に出る')) fail('enter 1500');
txt=d.getElementById('app').textContent;
if(!/県通信陸上/.test(txt)||!/1500m/.test(txt)) fail('1500 screen '+txt.slice(0,180));
playOut();
click('練習にもどる');
e=days.find(x=>x.dist==='3000');
w.G.day=e.day; w.UI.race=null; w.render();
click('会場へ');
if(!click('この種目に出る')) fail('enter 3000 next day');
playOut();
click('練習にもどる');
const used=(w.G.meetUsed[w.G.year+':chu_tsushin']||{})[w.G.buin[w.G.P][0]]||[];
if(used.join()!=='1500,3000') fail('used '+used);
e=days.find(x=>x.dist==='800');
w.G.day=e.day; w.render(); click('会場へ');
txt=d.getElementById('app').textContent;
if(!/出場上限/.test(txt)) fail('third day should show cap '+txt.slice(0,220));
console.log('2種目を別日に出走', used.join('+'));
// 全中は1人1種目
w.UI.race=null; w.G.qual.meet_chu_zenchu=[{uid:w.G.buin[w.G.P][0],dist:'1500'},{uid:w.G.buin[w.G.P][0],dist:'3000'}];
const z=w.G.sched.find(x=>x.key==='chu_zenchu' && x.dist==='1500'); w.G.day=z.day; w.G.entries={}; w.G.meetUsed={}; w.render(); click('会場へ');
txt=d.getElementById('app').textContent; if(!/1人1種目/.test(txt)) fail('zenchu rule text');
if(btns().some(b=>b.textContent.includes('エントリーを確定'))) fail('zenchu should have direct entry');
console.log('ERRS',errs); if(errs.length) process.exitCode=1;
if(!process.exitCode) console.log('ui_entry OK');
