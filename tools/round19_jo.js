// Round 19: ジュニアオリンピック（県代表）に選ばれる割合を、成長タイプ別・県別に見る
// 使い方: node tools/round19_jo.js [人数/タイプ=300] [県番号 ...=13 31]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 300), PREFS = process.argv.slice(3).length ? process.argv.slice(3).map(Number) : [13, 31];
const r = run(srcNew(), POLICY + `
var out = {};
__arg[1].forEach(function (pref) { out[pref] = { 1: {}, 2: {}, 3: {} };
 [1, 2, 3].forEach(function (typ) { var o = out[pref][typ] = { opp: [0, 0, 0, 0], sel: [0, 0, 0, 0], nm: '' };
  for (var rep = 0; rep < __arg[0]; rep++) {
   newGame('試', '験', '桜ヶ丘中', pref); var b = G.buin[G.P]; b[65] = typ; assignCurve(b, typ); var g = 0, seen = {};
   while (!G.ended && G.ed === 'chu' && g++ < 5000) {
     if (G.pendingEdition) break; if (G.nyMsg) G.nyMsg = null;
     var gr = G.buin[G.P][7];
     if (G.day === 297 && !seen[G.year]) { seen[G.year] = 1; var ev = G.sched.find(function (x) { return x.key === 'chu_jo'; }); o.opp[gr]++; if (ev && eventAvailable(ev)) o.sel[gr]++; }
     var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
     trainDay(trainPolicy());
   } } }); });
return out;`, [N, PREFS]);
const NM = { 1: '早熟', 2: '普通', 3: '晩成' };
for (const p of PREFS) {
  console.log('==== 県 ' + p + '（各タイプ ' + N + ' 人）: ジュニアオリンピック県代表に選ばれた割合');
  const tot = { opp: [0, 0, 0, 0], sel: [0, 0, 0, 0] };
  for (const t of [1, 2, 3]) { const o = r[p][t]; console.log('  ' + NM[t] + ' | ' + [1, 2, 3].map(g => g + '年 ' + Math.round(o.sel[g] * 100 / o.opp[g]) + '%').join(' | ')); for (const g of [1, 2, 3]) { tot.opp[g] += o.opp[g]; tot.sel[g] += o.sel[g]; } }
  console.log('  全体 | ' + [1, 2, 3].map(g => g + '年 ' + (tot.sel[g] * 100 / tot.opp[g]).toFixed(1) + '%').join(' | '));
}
