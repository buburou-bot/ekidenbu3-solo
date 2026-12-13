// Round 16: 中学の強さ（弱小/中堅/強豪/名門）ごとの県中学駅伝の順位と全中駅伝出場
// 使い方: node tools/round16_sim.js [回数/強さ=100] [県番号,...=13,18]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 100), PREFS = (process.argv[3] || '13,18').split(',').map(Number);
const BODY = POLICY + `
var out = {};
['weak', 'mid', 'strong', 'elite'].forEach(function (tier) {
  CHU_TIER_FORCE = tier; out[tier] = { ken: {1:[],2:[],3:[]}, zenQ: {1:[],2:[],3:[]}, zenPos: [], mate: [] };
  for (var rep = 0; rep < __arg; rep++) {
    newGame('試', '験', '桜ヶ丘中', __pref); var g = 0;
    while (!G.ended && g++ < 20000 && G.ed === 'chu') {
      if (G.pendingEdition) proceedEdition(undefined, -1);
      if (G.nyMsg) G.nyMsg = null;
      var e = todaysEvent();
      if (e) { playRace(e);
        var gr = G.buin[G.P][7];
        if (e.kind === 'ekiden' && e.key === 'chu_ken') {
          out[tier].ken[gr].push({ pos: EK.finalPos, sum: EK.cum[EK.ourSlot] });
          if (rep < 30) for (var i = 1; i <= G.N; i++) if (i !== G.P) { var b = G.buin[i]; out[tier].mate.push([gr, b[7], trackBase('3000', b[11], b[12], b[13], b[11]) / 100]); }
        }
        if (e.kind === 'ekiden' && e.key === 'chu_ken') { var q = G.qual['eki_chu_zen']; out[tier].zenQ[gr].push(q ? 1 : 0); }
        if (e.kind === 'ekiden' && e.key === 'chu_zen') out[tier].zenPos.push(EK.finalPos);
        afterRace(); continue; }
      trainDay(trainPolicy());
    }
  }
});
CHU_TIER_FORCE = null;
return out;`;
function med(a) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; }
function f(s) { if (!isFinite(s)) return '--'; s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const pc = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) * 100 / a.length) + '%' : '--';
const NM = { weak: '弱小', mid: '中堅', strong: '強豪', elite: '名門' };
for (const pref of PREFS) {
  const R = run(srcNew(), BODY.replace(/__pref/g, pref), N);
  console.log('==== 県 ' + pref + '（各' + N + '回）');
  for (const t of ['weak', 'mid', 'strong', 'elite']) {
    const o = R[t]; const parts = [];
    for (const gr of [1, 2, 3]) {
      const a = o.ken[gr];
      parts.push(gr + '年: 順位中央値 ' + med(a.map(x => x.pos)) + '位（3位以内 ' + Math.round(a.filter(x => x.pos <= 3).length * 100 / a.length) + '%、最下位 ' + Math.round(a.filter(x => x.pos === 16).length * 100 / a.length) + '%）総合 ' + f(med(a.map(x => x.sum))) + ' 全中出場 ' + pc(o.zenQ[gr]));
    }
    
    const mates = [1, 2, 3].map(g => g + '年部員 ' + f(med(o.mate.filter(x => x[1] === g && x[0] === 1).map(x => x[2])))).join(' / ');
    console.log(NM[t] + ' | ' + parts.join(' | ') + ' | 全中での順位中央値 ' + (o.zenPos.length ? med(o.zenPos) : '--') + '（出場 ' + o.zenPos.length + '回）');
    console.log('    中1の年の県駅伝時点の部員の全力3000m（中央値）: ' + mates);
  }
}
