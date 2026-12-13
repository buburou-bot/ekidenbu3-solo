// 県総体フィールドの診断: node tools/meet_diag.js
const fs=require('fs');
const code=['data_orig.js','data_pref.js','data_chu_eki.js','data_school.js','data_world.js','logic_core.js','logic_game.js','logic_flow.js','logic_race.js','logic_ekiden.js','logic_world.js'].map(f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8')).join('\n');
eval(code+`
for (const pid of [13,28,40,7,47,1,36,14]) {
  newGame("診","断","試験中",pid);
  const out=[];
  for (const grade of [1,3]) {
    G.buin.forEach(b=>{ if(b) b[7]=grade; });
    const b=G.buin[G.P]; b[11]=b[12]=b[13]= grade===1?60:130; b[14]=b[15]=b[16]=400; b[21]=0; b[22]=0; b[18]=30;
    const e=G.sched.find(x=>x.key==='chu_ken');
    G.entries={}; G.qual={meet_chu_ken:[{uid:b[0],dist:'1500'}]};
    const M=meetStart(e,'1500');
    const D=M.D['1500'];
    const f=D.field.filter(x=>!x.i).map(x=>x.base).sort((a,c)=>a-c);
    const r1=meetPlayerRound(M); let r2=null;
    out.push('G'+grade+' 1500 field: 1st '+fmtTime('1500',f[0])+' 8th '+fmtTime('1500',f[7])+' 24th '+fmtTime('1500',f[23])+' last '+fmtTime('1500',f[f.length-1])+' | me heat '+(r1.heats.find(h=>h.rows.some(x=>x.me)).rows.findIndex(x=>x.me)+1)+'着 '+fmtTime('1500',D.field.find(x=>x.me).lastT));
  }
  console.log(prefName(pid)+'\\n  '+out.join('\\n  '));
}
`);
