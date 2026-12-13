// 県総体・地区総体の相手フィールドで 3000m/1500m と 1500m/800m のタイム比を順位別に出す（200回抽選の中央値）
// 使い方: node tools/field_ratio.js ; SRC=別ディレクトリ で過去版と比較
const fs=require('fs');
const SRC=process.env.SRC||(__dirname+'/../src');
const code=['data_orig.js','data_pref.js','data_chu_eki.js','data_school.js','data_world.js','logic_core.js','logic_game.js','logic_flow.js','logic_race.js','logic_ekiden.js','logic_world.js'].map(f=>fs.readFileSync(SRC+'/'+f,'utf8')).join('\n');
eval(code+`
const PL=[[13,'東京'],[28,'兵庫'],[40,'福岡'],[20,'長野'],[5,'秋田'],[47,'沖縄'],[1,'北海道'],[38,'愛媛']];
const N=200, KS=[1,3,6,8,12,20];
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
function field(e,d){ const M=meetStart(e,null); return M.D[d].field.filter(x=>!x.i).map(x=>x.base).sort((a,b)=>a-b); }
for(const key of ['chu_chiku','chu_ken']){
  console.log('=== '+MEET[key].name+'  順位別 タイム（1500m / 3000m / 800m 中央値）と比');
  for(const [pid,nm] of PL){
    newGame('試','験','試験中',pid);
    const e=G.sched.find(x=>x.key===key); const acc={};
    ['800','1500','3000'].forEach(d=>acc[d]=KS.map(()=>[]));
    for(let n=0;n<N;n++) ['800','1500','3000'].forEach(d=>{ const f=field(e,d); KS.forEach((k,i)=>acc[d][i].push(f[k-1])); });
    const m=d=>acc[d].map(a=>med(a));
    const a8=m('800'), a15=m('1500'), a30=m('3000');
    console.log(nm.padEnd(3,'　')+' 1500: '+a15.map(x=>fmtTime('1500',x)).join(' ')+'\\n     3000: '+a30.map(x=>fmtTime('3000',x)).join(' ')+'\\n     800 : '+a8.map(x=>fmtTime('800',x)).join(' ')+'\\n     3000/1500: '+a30.map((x,i)=>(x/a15[i]).toFixed(3)).join(' ')+'   1500/800: '+a15.map((x,i)=>(x/a8[i]).toFixed(3)).join(' '));
  }
}
console.log('列: '+KS.join('位 ')+'位');
`);
