// 地区総体の日程・一発決勝・通過ルール・フィールドの深さ
const fs=require('fs');
const code=['data_orig.js','data_pref.js','logic_core.js','logic_game.js','logic_flow.js','logic_race.js','logic_ekiden.js'].map(f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8')).join('\n');
function fail(m){ console.error('FAIL',m); process.exitCode=1; }
eval(code+`
newGame("試","験","試験中",13);
const sch=G.sched.filter(e=>e.kind==='meet');
console.log('chu meets:', sch.map(e=>hidukeire(e.day)+' '+MEET[e.key].name+' heats='+!!MEET[e.key].heats+' needQual='+!!MEET[e.key].needQual).join(' / '));
const chiku=G.sched.find(e=>e.key==='chu_chiku');
const ken=G.sched.find(e=>e.key==='chu_ken');
if(!chiku||hidukeire(chiku.day)!=='6月6日') fail('date '+(chiku&&hidukeire(chiku.day)));
if(!ken||hidukeire(ken.day)!=='6月20日') fail('ken date');
if(chiku.ord>=ken.ord) fail('order');
if(MEET.chu_chiku.heats) fail('chiku should have no heats');
if(MEET.chu_chiku.qualTop!==6) fail('cutoff');
if(!MEET.chu_ken.needQual) fail('ken needQual');
if(MEET.chu_tsushin.needQual) fail('tsushin should be open');

function setMe(sp,st,se){ const b=G.buin[G.P]; b[11]=sp;b[12]=st;b[13]=se;b[14]=b[15]=b[16]=500;b[18]=30;b[21]=0;b[22]=0;b[7]=3;b[31]=0; }
function fieldOf(key, dist){
  const e=G.sched.find(x=>x.key===key);
  if(MEET[key].needQual) G.qual['meet_'+key]=[{uid:G.buin[G.P][0],dist:dist}];
  const M=meetStart(e, dist);
  const f=M.D[dist].field.filter(x=>!x.i).map(x=>x.base).sort((a,b)=>a-b);
  let n=0; const D=M.D[dist];
  while(!D.done){ if(!D.prep) meetPrepRound(D); meetRunRound(M,D); n++; }
  return {n:f.length, cfg:!!heatCfg(MEET[key],dist), rounds:D.rounds.length, t1:f[0], t6:f[5], last:f[f.length-1]};
}
G.buin.forEach(b=>{ if(b) b[7]=3; });
const a=fieldOf('chu_chiku','1500'), b=fieldOf('chu_ken','1500');
console.log('chiku1500 n='+a.n+' heats='+a.cfg+' rounds='+a.rounds+' 1st '+fmtTime('1500',a.t1)+' 6th '+fmtTime('1500',a.t6)+' last '+fmtTime('1500',a.last));
console.log('ken  1500 n='+b.n+' heats='+b.cfg+' rounds='+b.rounds+' 1st '+fmtTime('1500',b.t1)+' 6th '+fmtTime('1500',b.t6)+' last '+fmtTime('1500',b.last));
if(a.cfg) fail('chiku had heats');
if(!b.cfg) fail('ken missing heats');
if(a.rounds!==1) fail('chiku should be single final, rounds='+a.rounds);
if(b.rounds!==2) fail('ken should be 予選+決勝, rounds='+b.rounds);
if(!(a.t6>b.t6 && a.last>b.last)) fail('district should be shallower (slower 6th/last) than ken');

const stats=[];
for(const pref of [13,47,1,28]){
  for(const kind of ['weak','elite']){
    newGame("試","験","試験中",pref);
    G.buin.forEach(b=>{ if(b) b[7]=3; });
    if(kind==='elite') setMe(400,400,400); else setMe(70,70,70);
    const out=runMeet(G.sched.find(x=>x.key==='chu_chiku'),'1500');
    const row=out.events.find(x=>x.dist==='1500').rows.find(x=>x.me);
    const q=(G.qual.meet_chu_ken||[]).some(x=>x.uid===G.buin[G.P][0] && x.dist==='1500');
    const kenE=G.sched.find(x=>x.key==='chu_ken');
    const tsuE=G.sched.find(x=>x.key==='chu_tsushin');
    const zen=!!(G.qual.meet_chu_zenchu&&G.qual.meet_chu_zenchu.length);
    stats.push({pref:prefName(pref),kind,rank:row.rank,q,ken:eventAvailable(kenE),tsu:eventAvailable(tsuE),zen,heats:out.events.find(x=>x.dist==='1500').rounds[0].heat});
  }
}
console.log(JSON.stringify(stats));
stats.forEach(s=>{
  if(s.heats) fail('heat in chiku '+JSON.stringify(s));
  if(s.q !== (s.rank<=6)) fail('qual mismatch '+JSON.stringify(s));
  if(s.kind==='elite' && !s.q) fail('elite should qualify '+JSON.stringify(s));
  if(!s.tsu) fail('tsushin must stay open');
  if(s.zen) fail('zenchu qual must not come from district');
  if(s.q && !s.ken) fail('qualified but ken not available');
});

// 県総体に出られなくても県通信で標準を出せば全中へ
newGame("試","験","試験中",13);
G.buin.forEach(b=>{ if(b) b[7]=3; });
setMe(70,70,70);
runMeet(G.sched.find(x=>x.key==='chu_chiku'),'1500');
const kenOpen=eventAvailable(G.sched.find(x=>x.key==='chu_ken'));
console.log('weak Tokyo after chiku: ken open',kenOpen,'tsu',eventAvailable(G.sched.find(x=>x.key==='chu_tsushin')));
setMe(420,420,420); G.buin[G.P][31]=1; // 飛ばせ
const tsuOut=runMeet(G.sched.find(x=>x.key==='chu_tsushin'),'1500');
const trow=tsuOut.events.find(x=>x.dist==='1500').rows.find(x=>x.me);
const zq=(G.qual.meet_chu_zenchu||[]).some(x=>x.uid===G.buin[G.P][0]);
console.log('tsushin', trow.rank, trow.s, 'zenQ', zq, tsuOut.qualMsg);
if(!zq) fail('elite tsushin should grant zenchu, time '+trow.s);
if(!eventAvailable(G.sched.find(x=>x.key==='chu_zenchu'))) fail('zenchu not available after qualTime');
console.log(process.exitCode?'FAILED':'chiku_test OK');
`);
