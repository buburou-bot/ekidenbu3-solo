const {JSDOM, VirtualConsole}=require('jsdom');
const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../ekidenbu3_solo.html','utf8');
const vc=new VirtualConsole(); let errs=[]; vc.on('jsdomError',e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc});
const w=dom.window, d=w.document; w.confirm=()=>true; w.scrollTo=()=>{};
w.dispatchEvent(new w.Event('load'));
const click=t=>{const b=[...d.querySelectorAll('button')].find(b=>b.textContent.includes(t)&&!b.disabled); if(b){b.click();return true;} return false;};
click('はじめから'); click('入部する'); click('OK');
const txt=()=>d.getElementById('app').innerText||d.getElementById('app').textContent;
console.log('MAIN:', txt().slice(0,900));
w.saveSlot('1'); console.log('slot1', w.slotInfo('1'));
// go to first ekiden
while(!(w.todaysEvent()&&w.todaysEvent().kind==='ekiden')){ if(w.UI.race){ for(const p of ['エントリーを確定','出場する','この種目に出る','スタート','決勝へ','次の種目','総合結果を見る','練習にもどる','出場しない（応援）']) if(click(p)) break; continue;} if(w.UI.msgs.length){click('OK');continue;} if(click('会場へ')) continue; click('次の大会まで'); }
click('会場へ'); console.log('\nORDER:', txt().slice(0,800));
click('スタート'); click('区へ'); click('区へ'); console.log('\nRUN:', txt().slice(0,900));
click('最後まで'); console.log('\nEND:', txt().slice(0,300));
console.log(errs);
