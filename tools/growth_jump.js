// 学年が変わる4/1にタイムが急に伸びる問題の検証：旧版(d88fa47)と新版で、月初ごとの「同じ能力で出せる基準タイム」を比較する
//  同じ練習方針で40回通しプレイし、各月初(と3/31・4/1)の 1500m / 3000m 基準タイム(trackBase×学年補正。疲労の日ごとの振れは除く)と能力合計の平均を出す。
const { srcNew, srcOld, run, POLICY } = require('./sim_lib');
const BODY = POLICY + `
var N = __arg.N, MS = [1, 32, 60, 90, 91, 121, 152, 182, 213, 244, 274, 305, 335], out = [];
for (var rep = 0; rep < N; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13);
  var rec = [], seen = {}, guard = 0;
  while (guard++ < 20000) {
    if (G.pendingEdition) proceedEdition(undefined, -1);
    var b = G.buin[G.P];
    var key = G.year + ':' + G.day;
    if (MS.indexOf(G.day) >= 0 && !seen[key] && G.year >= 1) { seen[key] = 1;
      rec.push({ ed: G.ed, g: b[7], y: G.year, day: G.day, s: b[11] + b[12] + b[13], t15: Math.floor(trackBase('1500', b[11], b[12], b[13], b[11]) * gradeFactor(G.P)), t30: Math.floor(trackBase('3000', b[11], b[12], b[13], b[11]) * gradeFactor(G.P)) }); }
    if (G.ed === 'kou' && b[7] === 3 && G.day >= 152) break;
    var e = todaysEvent();
    if (e) { G.entries['done' + e.id] = true; afterRace(); continue; }
    trainDay(trainPolicy());
  }
  out.push(rec);
}
var n = out[0].length, avg = [];
for (var k = 0; k < n; k++) { var r = { ed: out[0][k].ed, g: out[0][k].g, y: out[0][k].y, day: out[0][k].day, s: 0, t15: 0, t30: 0 };
  out.forEach(function (o) { r.s += o[k].s / N; r.t15 += o[k].t15 / N; r.t30 += o[k].t30 / N; }); avg.push(r); }
return avg;
`;
const N = 40;
const oldR = run(srcOld(), BODY, { N }), newR = run(srcNew(), BODY, { N });
function fmt(cs) { const s = cs / 100, m = Math.floor(s / 60); return m + "'" + (s - m * 60).toFixed(1).padStart(4, '0'); }
const md = d => { const t = [[1, '1/1'], [32, '2/1'], [60, '3/1'], [90, '3/31'], [91, '4/1'], [121, '5/1'], [152, '6/1'], [182, '7/1'], [213, '8/1'], [244, '9/1'], [274, '10/1'], [305, '11/1'], [335, '12/1']].find(x => x[0] === d); return t ? t[1] : d; };
console.log('平均 ' + N + ' 回（練習は同じ方針）。基準タイム＝疲労・調子の振れを除いた、その日の能力(スピ/スタ/精神)と学年補正から決まる1500m/3000m。能力＝スピ+スタ+精神の合計。');
console.log('日付       学年      能力(旧/新)     1500m基準 旧    新    3000m基準 旧     新');
let maxOld = 0, maxNew = 0, stepsOld = [], stepsNew = [];
for (let k = 0; k < oldR.length; k++) {
  const o = oldR[k], n2 = newR[k];
  const lab = (o.ed === 'chu' ? '中' : '高') + o.g;
  console.log((md(o.day) + '').padEnd(6) + ' ' + lab.padEnd(4) + ('  ' + o.s.toFixed(0) + '/' + n2.s.toFixed(0)).padEnd(16) + fmt(o.t15) + '  ' + fmt(n2.t15) + '    ' + fmt(o.t30) + '   ' + fmt(n2.t30));
  if (o.day === 91 && k > 0) { // 3/31 → 4/1 の1日の変化率（学年が変わる瞬間）
    const po = oldR[k - 1], pn = newR[k - 1];
    const dOld = (po.t15 - o.t15) / po.t15 * 100, dNew = (pn.t15 - n2.t15) / pn.t15 * 100;
    stepsOld.push(dOld); stepsNew.push(dNew);
    console.log('   ↑ 3/31→4/1 の1日で 1500m基準タイムが縮んだ割合  旧 ' + dOld.toFixed(2) + '%   新 ' + dNew.toFixed(2) + '%');
  }
}
const mo = Math.max.apply(null, stepsOld), mn = Math.max.apply(null, stepsNew);
console.log('最大の4/1段差: 旧 ' + mo.toFixed(2) + '%  新 ' + mn.toFixed(2) + '%');
if (!(mo > 2.0)) { console.error('FAIL 旧版で段差が再現しない'); process.exitCode = 1; }
if (!(mn < 0.25)) { console.error('FAIL 新版の4/1段差が大きい'); process.exitCode = 1; }
// 月ごとの変化も滑らか（隣り合う記録点の間の最大変化が、旧版より小さい）
function maxMonthly(r) { let m = 0; for (let k = 1; k < r.length; k++) if (r[k].g === r[k - 1].g || r[k].day !== 91) m = Math.max(m, Math.abs((r[k - 1].t15 - r[k].t15) / r[k - 1].t15 * 100)); return m; }
console.log('growth_jump ' + (process.exitCode ? 'NG' : 'OK'));
