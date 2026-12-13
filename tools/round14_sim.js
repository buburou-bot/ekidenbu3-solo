// Round 14: 学年補正なし（原作の式のまま）＋未成熟の分だけ能力を下げて始める方式の検証
// 使い方: node tools/round14_sim.js [人数/タイプ=100]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 100);
let src = srcNew().replace("function setPB(i, dist, t) {", "function setPB(i, dist, t) { if (i===G.P) { var mm=G.buin[G.P]; G.firsts = G.firsts || {}; if (G.firsts[dist] == null) G.firsts[dist] = t; if (t < mm[PB_IDX[dist][0]]) { G.pbLab = G.pbLab || {}; G.pbLab[dist] = (G.year - mm[73]) - (G.day < 91 ? 1 : 0); } }");
const r = run(src, POLICY + `
var out = { 1: [], 2: [], 3: [] }, mates = { c1: [], c3: [], k1: [], k3: [] };
[1, 2, 3].forEach(function (typ) { for (var rep = 0; rep < __arg; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13); G.pbLab = {}; G.firsts = {}; var b = G.buin[G.P]; b[65] = typ; assignCurve(b, typ);
  var rec = { }, g = 0, lastY = -1;
  if (typ === 1 && rep < 30) G.buin.forEach(function (m, i) { if (m && i !== G.P) (m[7] === 1 ? mates.c1 : m[7] === 3 ? mates.c3 : []).push(trackBase('1500', m[11], m[12], m[13], m[11])); });
  while (!G.ended && g++ < 20000) {
    if (G.day === 90 && G.year !== lastY) { lastY = G.year; var p = G.buin[G.P];
      if (G.ed === 'chu' && p[7] === 3) rec.c3_3000 = p[63], rec.c3_1500 = p[33];
      if (G.ed === 'kou' && p[7] === 3) rec.k3_5000 = p[34];
    }
    if (G.pendingEdition) { proceedEdition(undefined, -1); if (G.ed === 'kou' && typ === 1 && rep < 30) G.buin.forEach(function (m, i) { if (m && i !== G.P) (m[7] === 1 ? mates.k1 : m[7] === 3 ? mates.k3 : []).push(trackBase('5000', m[11], m[12], m[13], m[11])); }); }
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
  var pp = G.buin[G.P];
  rec.f1500 = G.firsts['1500']; rec.f3000 = G.firsts['3000']; rec.best5000 = pp[34]; rec.era = G.pbLab['5000']; rec.P = pp[74].P;
  out[typ].push(rec);
} });
return { out: out, mates: mates };`, N);
function med(a) { a = a.filter(x => x != null && x < 599999).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; }
function q(a, f) { a = a.filter(x => x != null && x < 599999).sort((x, y) => x - y); return a[Math.floor((a.length - 1) * f)]; }
function tf(k) { if (k == null) return '--'; var m = Math.floor(k / 6000), s = (k - m * 6000) / 100; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
const NM = { 1: '早熟', 2: '普通', 3: '晩成' };
for (const t of [1, 2, 3]) {
  const a = r.out[t], era = [0, 0, 0, 0];
  a.forEach(x => { const y = x.era; era[y < 3 ? 0 : y < 6 ? 1 : y < 10 ? 2 : 3]++; });
  const pc = era.map(v => Math.round(v * 100 / a.length) + '%');
  console.log(NM[t] + ' 生涯ベスト5000mの時期 中学' + pc[0] + ' 高校' + pc[1] + ' 大学' + pc[2] + ' 社会人' + pc[3]);
  console.log('   中1最初の1500m ' + tf(med(a.map(x => x.f1500))) + '［10〜90%: ' + tf(q(a.map(x => x.f1500), .1)) + '〜' + tf(q(a.map(x => x.f1500), .9)) + '］ 中1最初の3000m ' + tf(med(a.map(x => x.f3000))) +
    ' | 中3 1500m ' + tf(med(a.map(x => x.c3_1500))) + ' 中3 3000m ' + tf(med(a.map(x => x.c3_3000))) + '［' + tf(q(a.map(x => x.c3_3000), .1)) + '〜' + tf(q(a.map(x => x.c3_3000), .9)) + '］' +
    ' | 高3 5000m ' + tf(med(a.map(x => x.k3_5000))) + '［' + tf(q(a.map(x => x.k3_5000), .1)) + '〜' + tf(q(a.map(x => x.k3_5000), .9)) + '］ 生涯ベスト5000m ' + tf(med(a.map(x => x.best5000))));
}
const M = r.mates;
console.log('チームメイト（能力から原作の式で出した実力）: 中1 1500m 中央値 ' + tf(med(M.c1)) + '［' + tf(q(M.c1, .1)) + '〜' + tf(q(M.c1, .9)) + '］ 中3 1500m ' + tf(med(M.c3)) + '［' + tf(q(M.c3, .1)) + '〜' + tf(q(M.c3, .9)) + '］');
console.log('                                           高1 5000m 中央値 ' + tf(med(M.k1)) + '［' + tf(q(M.k1, .1)) + '〜' + tf(q(M.k1, .9)) + '］ 高3 5000m ' + tf(med(M.k3)) + '［' + tf(q(M.k3, .1)) + '〜' + tf(q(M.k3, .9)) + '］');
