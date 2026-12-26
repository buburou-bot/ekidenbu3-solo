// Round 19: 国体の選考（少年B＝国体県予選で優勝／少年A＝県高校総体5000m優勝 or 県内1位相当）の出場率と順位
// 使い方: node tools/round19_sim.js [人数/タイプ=100] [県番号 ...=13 31]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 100), PREFS = process.argv.slice(3).length ? process.argv.slice(3).map(Number) : [13, 31];
const BODY = POLICY + `
var LOG = []; var _rm = runMeet; runMeet = function (e, p) { var o = _rm(e, p); LOG.push({ key: e.key, o: o, g: G.buin[G.P][7] }); return o; };
var out = {};
__arg[1].forEach(function (pref) { var O = out[pref] = { B3: { opp: 0, sel: 0, rank: [], win: [], ky: [] }, B1: { opp: 0, sel: 0, rank: [], win: [], ky: [] }, A2: { opp: 0, sel: 0, sel2: 0, rank: [], viaWin: 0, viaRec: 0, oldRule: 0 }, A3: { opp: 0, sel: 0, sel2: 0, rank: [], viaWin: 0, viaRec: 0, oldRule: 0 } };
 for (var rep = 0; rep < __arg[0] * 3; rep++) {
  newGame('試', '験', '桜ヶ丘中', pref); var typ = 1 + rep % 3, b0 = G.buin[G.P]; b0[65] = typ; assignCurve(b0, typ); var g = 0, seen = {};
  while (!G.ended && g++ < 20000 && (G.ed === 'chu' || G.ed === 'kou')) {
    if (G.pendingEdition) { if (G.ed === 'kou') break; proceedEdition(undefined, -1); }
    if (G.nyMsg) G.nyMsg = null; var gr = G.buin[G.P][7], e = todaysEvent();
    if (e && e.kind === 'meet') {
      var n0 = LOG.length, key = e.key;
      if (key === 'kou_ken' && e.dist === '5000') runMeet(e, ['5000']); else playRace(e);
      if (LOG.length > n0) { var L = LOG[LOG.length - 1], ev = L.o.events[0], me = ev.rows.filter(function (r) { return r.me; })[0];
        if (key === 'chu_kyosenB' || key === 'kou_kyosenB') { var T = gr === 3 ? O.B3 : O.B1; T.opp++; if (me) { T.ky.push(me.rank); } }
        if (key === 'chu_kokutaiB' || key === 'kou_kokutaiB') { var T2 = gr === 3 ? O.B3 : O.B1; if (me) { T2.sel++; T2.rank.push(me.rank); T2.win.push(ev.rows[0].t); } }
        if (key === 'kou_kokutai') { var T3 = gr === 2 ? O.A2 : O.A3; if (me) { T3.sel++; T3.rank.push(me.rank); } }
      }
      afterRace(); continue;
    }
    if (e) { playRace(e); afterRace(); continue; }
    // 選考の数え方（毎年1回、国体の前日）
    if (G.day === 275 && G.ed === 'kou' && !seen[G.year]) { seen[G.year] = 1; if (gr >= 2) { var T4 = gr === 2 ? O.A2 : O.A3; T4.opp++; var evA = G.sched.filter(function (x) { return x.key === 'kou_kokutai'; })[0]; G.day = 276; var rec = natSeasonBest(evA, G.P, '5000') <= natThreshold(MEET.kou_kokutai, '5000'), win = natWon('A', G.P); G.day = 275; if (natSeasonBest(evA, G.P, '5000') <= prefTime('kou', '5000', 2)) T4.oldRule++; if (win) T4.viaWin++; if (win || rec) T4.sel2++; } }
    trainDay(trainPolicy());
  }
 } });
return out;`;
const R = run(srcNew(), BODY, [N, PREFS]);
function med(a) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; }
function f(c) { if (!isFinite(c)) return '--'; var m = Math.floor(c / 6000), s = (c - m * 6000) / 100; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
const pc = (a, b) => b ? (a * 100 / b).toFixed(1) + '%' : '--';
for (const p of PREFS) {
  const o = R[p];
  console.log('==== 県 ' + p + '（各タイプ ' + N + ' 人＝計 ' + N * 3 + ' 人）');
  for (const [k, nm] of [['B3', '国体B 中3'], ['B1', '国体B 高1']]) { const T = o[k]; console.log(nm + '：県予選 ' + T.opp + ' 回、優勝＝県代表 ' + T.sel + ' 回（' + pc(T.sel, T.opp) + '）、県予選の順位中央値 ' + med(T.ky) + '位 | 国体Bで出場した順位中央値 ' + (T.rank.length ? med(T.rank) : '--') + '位 / ' + (T.win.length ? '優勝 ' + f(med(T.win)) : '')); }
  for (const [k, nm] of [['A2', '国体A 高2'], ['A3', '国体A 高3']]) { const T = o[k]; console.log(nm + '：県代表に選ばれた ' + T.sel + ' / ' + T.opp + '（' + pc(T.sel, T.opp) + '）［うち県総体5000m優勝 ' + T.viaWin + ' 回。参考：旧ルール（県内2位相当の記録）なら ' + T.oldRule + ' 回］ 順位中央値 ' + (T.rank.length ? med(T.rank) : '--')); }
}
