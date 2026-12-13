// 生涯ベストを出した学年（学校年度）の分布
const {srcNew,run,POLICY}=require('./sim_lib');
const N=+(process.argv[2]||100);
let src=srcNew().replace("function setPB(i, dist, t) {","function setPB(i, dist, t) { if (i===G.P && t < G.buin[i][PB_IDX[dist][0]]) { var mm=G.buin[G.P]; G.pbLab = G.pbLab || {}; G.pbLab[dist] = (G.year - mm[73]) - (G.day < 91 ? 1 : 0); }");
const r=run(src,POLICY+`
var out={1:[],2:[],3:[]};
[1,2,3].forEach(function(typ){ for(var rep=0;rep<__arg;rep++){
 newGame('試','験','桜ヶ丘中',13); G.pbLab={}; var b=G.buin[G.P]; b[65]=typ; assignCurve(b,typ);
 var g=0;
 while(!G.ended&&g++<20000){
  if(G.pendingEdition) proceedEdition(undefined,-1);
  if(G.nyMsg) G.nyMsg=null;
  var e=todaysEvent(); if(e){playRace(e);afterRace();continue;}
  trainDay(trainPolicy());
 }
 out[typ].push({p15:b[33],p50:b[34],y15:G.pbLab['1500'],y50:G.pbLab['5000'],pat:b[74].pat});
}});
return out;`,N);
const LAB=['中1','中2','中3','高1','高2','高3','大1','大2','大3','大4','社1','社2','社3','社4','社5','社6','社7','社8','?'];
const nm={1:'早熟',2:'普通',3:'晩成'};
function fmt(cs){ if(cs==null||cs>=599999) return '--'; const s=Math.round(cs/10)/10,m=Math.floor(s/60),r=(s-m*60).toFixed(1); return m+':'+(r<10?'0':'')+r;}
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1]};
for(const k of ['y50','y15']){
 console.log('\n■ 生涯ベスト('+(k==='y50'?'5000m':'1500m')+')を出した学年の分布（'+N+'人ずつ）');
 for(const t of [1,2,3]){const R=r[t]; const cnt=new Array(19).fill(0); R.forEach(o=>{let y=o[k]; if(y==null) y=18; cnt[Math.max(0,Math.min(18,y))]++;});
  const grp=(a,b)=>cnt.slice(a,b+1).reduce((x,y)=>x+y,0);
  const pc=x=>Math.round(x*100/R.length);
  console.log(nm[t], '中学',pc(grp(0,2))+'% 高校',pc(grp(3,5))+'% 大学',pc(grp(6,9))+'% 社会人',pc(grp(10,18))+'%', '|', cnt.map((c,i)=>c?LAB[i]+':'+c:'').filter(Boolean).join(' '), '| 生涯ベスト中央値', fmt(med(R.map(o=>k==='y50'?o.p50:o.p15))));
 }
}
