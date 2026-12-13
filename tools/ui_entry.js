// 2種目出場のUI（選択→確定→1種目目→次の種目へ→結果）の動作確認
const {JSDOM, VirtualConsole}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../ekidenbu3_solo.html','utf8');
const vc=new VirtualConsole(); let errs=[]; vc.on('jsdomError',e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc});
const w=dom.window,d=w.document; w.confirm=()=>true; w.scrollTo=()=>{}; w.dispatchEvent(new w.Event('load'));
const btns=()=>[...d.querySelectorAll('button')];
const click=t=>{const b=btns().find(b=>b.textContent.includes(t)&&!b.disabled); if(b){b.click();return true;} return false;};
function fail(m){ console.error('FAIL',m); process.exitCode=1; }
click('はじめから'); d.getElementById('npref').value='13'; click('入部する');
const e=w.G.sched.find(x=>x.key==='chu_tsushin'); // 県通信（2種目まで）
w.G.day=e.day; w.render();
if(!click('会場へ')) fail('会場へ');
let txt=d.getElementById('app').textContent;
if(!/1人2種目まで/.test(txt)) fail('rule text'); 
const toggles=btns().filter(b=>b.textContent.includes('この種目に出る'));
if(toggles.length!==4) fail('toggle count '+toggles.length); // 800, 1500, 3000, 1年1500m（中1）
if(btns().find(b=>b.textContent.includes('エントリーを確定')&&!b.disabled)) fail('confirm should be disabled with no selection');
toggles[1].click(); // 1500
btns().filter(b=>b.textContent.includes('この種目に出る'))[1].click(); // 3000 (次の「出る」は800/3000の2つ)
txt=d.getElementById('app').textContent;
if(!/1500m＋3000m|1500m＋3000m/.test(txt.replace(/\s/g,''))) console.log('label:',txt.match(/エントリーを確定して出場（[^）]*）/));
// 3つ目は選べない
const left=btns().filter(b=>b.textContent.includes('この種目に出る'));
if(!left.every(b=>b.disabled)) fail('third event should be disabled');
if(!click('エントリーを確定')) fail('confirm');
txt=d.getElementById('app').textContent;
if(!/1種目目／全2種目/.test(txt)) fail('progress label '+txt.slice(0,200));
console.log('1種目目:', txt.match(/県通信陸上　[^　]*　[^（]*（[^）]*）/)?.[0]);
let guard=0, sawNext=false;
while(w.UI.race && w.UI.race.stage!=='res' && guard++<30){
  if(click('決勝へ')||click('スタート')) continue;
  if(click('次の種目')){ sawNext=true; continue; }
  if(click('総合結果を見る')) continue;
  fail('stuck '+d.body.textContent.slice(0,200)); break;
}
if(!sawNext) fail('no 次の種目 button');
txt=d.getElementById('app').textContent;
if(!/★/.test(txt)) fail('star');
const stars=btns().filter(b=>b.textContent.includes('★')).length; if(stars!==2) fail('two starred tabs '+stars);
console.log('結果画面: ★タブ数',stars,'  UI.race.res events', w.UI.race.res.events.filter(ev=>ev.rows.some(x=>x.me)).map(ev=>ev.dist).join('+'));
// 全中は1人1種目
w.UI.race=null; w.G.qual.meet_chu_zenchu=[{uid:w.G.buin[w.G.P][0],dist:'1500'},{uid:w.G.buin[w.G.P][0],dist:'3000'}];
const z=w.G.sched.find(x=>x.key==='chu_zenchu'); w.G.day=z.day; w.G.entries={}; w.render(); click('会場へ');
txt=d.getElementById('app').textContent; if(!/1人1種目/.test(txt)) fail('zenchu rule text');
if(btns().some(b=>b.textContent.includes('エントリーを確定'))) fail('zenchu should have direct entry');
console.log('ERRS',errs); if(errs.length) process.exitCode=1;
if(!process.exitCode) console.log('ui_entry OK');
