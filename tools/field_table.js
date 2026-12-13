// 地区/県中学総体の相手フィールド 1/3/6/8位 の中央値（200回抽選）: node tools/field_table.js [grade] ; SRC=別ディレクトリ で過去版と比較可
const fs=require('fs');
const SRC=process.env.SRC||(__dirname+'/../src');
const code=['data_orig.js','data_pref.js','data_chu_eki.js','data_school.js','data_world.js','logic_core.js','logic_game.js','logic_flow.js','logic_race.js','logic_ekiden.js','logic_world.js'].map(f=>fs.readFileSync(SRC+'/'+f,'utf8')).join('\n');
const grade=+(process.argv[2]||2);
eval(code+`
const PL=[[13,'東京'],[28,'兵庫'],[40,'福岡'],[20,'長野'],[5,'秋田'],[47,'沖縄']];
const ds=['800','1500','3000'], N=200;
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
function samp(e,d){ const M=meetStart(e,null); const f=M.D[d].field.filter(x=>!x.i).map(x=>x.base).sort((a,b)=>a-b); return [0,2,5,7].map(i=>f[i]); }
console.log('自分が中${grade}（相手は学年非依存のはず）  各セル: 1位/3位/6位/8位 の中央値');
for(const [pid,nm] of PL){
  newGame('試','験','試験中',pid); G.buin.forEach(b=>{if(b)b[7]=${grade};});
  const out=[];
  for(const d of ds){
    const cells=[];
    for(const key of ['chu_chiku','chu_ken']){
      const e=G.sched.find(x=>x.key===key); const acc=[[],[],[],[]];
      for(let n=0;n<N;n++){ samp(e,d).forEach((v,i)=>acc[i].push(v)); }
      cells.push((key==='chu_chiku'?'地区 ':'県 ')+acc.map(a=>fmtTime(d,med(a))).join('/'));
    }
    out.push(d+' '+cells.join(' | '));
  }
  console.log(nm.padEnd(3,'　')+'  '+out.join('  ;  '));
}
`);
