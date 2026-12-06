// 中学卒業時のスカウト画面・移籍の動作確認
const {JSDOM, VirtualConsole}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../ekidenbu3_solo.html','utf8');
const vc=new VirtualConsole(); let errs=[]; vc.on('jsdomError',e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc});
const w=dom.window,d=w.document; w.confirm=()=>true; w.scrollTo=()=>{}; w.dispatchEvent(new w.Event('load'));
const click=t=>{const b=[...d.querySelectorAll('button')].find(b=>b.textContent.includes(t)&&!b.disabled); if(b){b.click();return true;} return false;};
click('はじめから'); d.getElementById('npref').value='47'; click('入部する');
w.G.scoutPts=14; w.G.prefId; 
// 卒業状態を作る
w.G.buin[w.G.P][7]=3; w.G.day=w.G.day; 
w.G.edYear=3; w.newFiscalYear();
console.log('pending',w.G.pendingEdition,'offers',(w.G.offers||[]).map(o=>w.prefName(o.pref)+o.school));
w.render();
console.log(d.getElementById('app').textContent.slice(0,600));
w.UI.offerSel=0; w.render(); click('高校生編へ');
console.log('after: ed',w.G.ed,'pref',w.prefName(w.G.prefId),'team',w.G.teamName,'career',JSON.stringify(w.G.career.map(c=>c.pref)),errs);
