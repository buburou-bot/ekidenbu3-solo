const fs=require('fs');
const files=['data_orig.js','data_pref.js','data_chu_eki.js','data_school.js','data_world.js','logic_core.js','logic_game.js','logic_flow.js','logic_race.js','logic_ekiden.js','logic_world.js'];
let code=files.map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n');
code += `
;(function(){
  var policy = process.argv[2]||'smart';
  var PREFID=+(process.argv[4]||13), ACCEPT=process.argv[5]||"no"; newGame("ヒトリ","ハシル","桜ヶ丘中",PREFID); console.log("PREF",prefName(G.prefId));
  var lastY=-1, days=0, races=0;
  function snap(tag){ var b=G.buin[G.P];
    console.log(tag, ED[G.ed].short, ED[G.ed].gradeLabel(b[7]), 'stats', [b[11],b[12],b[13]].map(x=>x.toFixed(0)).join('/'), 'caps', [b[14],b[15],b[16]].map(x=>x.toFixed(0)).join('/'),
      'PB 800', trackire(b[61]),'1500',trackire(b[33]),'3000',trackire(b[63]),'5000',trackire(b[34]),'10000',trackire(b[35]),'half',roadire(b[36]), 'eki',b[51],b[54], Math.round(b[4])+'cm', Math.round(b[5])+'kg', seichouName(b));
  }
  while(!G.ended && days<20000){
    if(G.pendingEdition){ snap('卒業'); if(G.offers) console.log('  scoutPts',G.scoutPts,'offers',JSON.stringify(G.offers.map(o=>prefName(o.pref)+':'+o.school+'+'+o.boost))); proceedEdition(undefined, (G.offers&&G.offers.length&&ACCEPT==='accept')?0:-1); if(G.ed==='kou') console.log('  → 高校', prefName(G.prefId), G.teamName); }
    if(G.nyMsg){ if(G.ed==='dai') console.log('  ',G.nyMsg.join(' / ')); G.nyMsg=null; }
    var e=todaysEvent();
    if(e){
      races++;
      if(e.kind==='kiroku'){ var r=runKirokukai(e); }
      else if(e.kind==='meet'){ var m=MEET[e.key]; var best=null,bv=1e9, cand=[]; m.dists.forEach(function(d){ if(!meetEligible(e,d,G.P))return; var v=trackTime(G.P,d,true,true)/trackBase(d,500,500,500,0); cand.push([v,d]); if(v<bv){bv=v;best=d;} }); cand.sort(function(a,c){return a[0]-c[0];}); var picks=cand.slice(0,Math.min(meetMaxEv(m), process.env.SINGLE?1:2)).map(function(x){return x[1];}); G._dbl=(G._dbl||0)+(picks.length>1?1:0); var r=runMeet(e,picks.length?picks:best);
        if(G.ed==='chu' && /chu_/.test(e.key)){ var ev=r.events.find(function(x){return x.rows.some(function(y){return y.me;});}); var row=ev&&ev.rows.find(function(y){return y.me;}); var uid=G.buin[G.P][0]; var has=function(k){var q=G.qual[k]||[];return q.some(function(x){return x.uid===uid;});}; console.log('    ',G.ed,m.name,r.events.filter(function(x){return x.rows.some(function(y){return y.me;});}).map(function(x){var y=x.rows.find(function(z){return z.me;}); return x.dist+' '+y.rank+'位 '+y.s+(y.note?(' '+y.note):'');}).join(' ＋ ')||'応援', r.qualMsg||'', 'kenQ',has('meet_chu_ken'),'zenQ',has('meet_chu_zenchu'),'heats',!!(ev&&ev.rounds&&ev.rounds[0]&&ev.rounds[0].heat)); } }
      else if(e.kind==='road'){ runRoad(e); }
      else if(e.kind==='ekiden'){ ekidenSetup(e);  ekidenStart(); while(!EK.done) ekidenStep(); console.log('    ',G.ed,EK.spec.name,'pos',EK.finalPos, 'me sec', playerSection()+1, ekidenire(EK.cum[EK.ourSlot])); }
      afterRace(); continue;
    }
    var b=G.buin[G.P];
    // 簡易方針：疲労が多い/調子悪い→休養日、それ以外はローテ
    var menu;
    if(policy==='rote') menu={type:'rote'};
    else {
      var thr = +(process.argv[3]||40);
      if(b[21]>thr) menu={type:'rest'};
      else { var lo=11; for(var q=12;q<=13;q++) if(b[q]<b[lo]) lo=q; var lvl=Math.max(1,Math.min(4,Math.floor((b[lo]+20)/100)+1)); menu={type:'menu', reb:(lo-11)*4+lvl}; }
      if(b[18]>=120){ b[30]=2; } else { var lc=14; for(var q2=15;q2<=16;q2++) if(b[q2]<b[lc]) lc=q2; b[30]=lc-11; }
    }
    if(b[18]>=120) G._inj=(G._inj||0)+1; G._fat=(G._fat||0)+b[21]; G._n=(G._n||0)+1; if(b[28]==0)G._g0=(G._g0||0)+1; trainDay(menu); days++;
    if(G.day===92){ console.log('   inj',G._inj,'fat',(G._fat/G._n).toFixed(0),'g0',G._g0,'n',G._n); G._inj=G._fat=G._n=G._g0=0; snap('Y'+G.year); var tm=[]; for(var z=1;z<=G.N;z++) if(z!==G.P) tm.push((G.buin[z][11]+G.buin[z][12]+G.buin[z][13])/3); console.log('    team avg',(tm.reduce((a,c)=>a+c,0)/tm.length).toFixed(0),'max',Math.max(...tm).toFixed(0)); }
  }
  snap('END');
  console.log('days',days,'races',races,'hist',G.hist.length,'二種目出場の大会数',G._dbl||0);
  console.log(G.hist.slice(0,12).map(h=>h.gr+' '+h.name+' '+h.t+' '+h.note).join('\\n'));
  // ヒストリから各編での各種目ベスト
  var best={}; G.hist.forEach(h=>{ var k=h.ed+' '+h.name.replace(/^.*　/,''); if(!best[k]||h.t<best[k]) best[k]=h.t; });
})();`;
fs.writeFileSync('/tmp/t.js',code);
