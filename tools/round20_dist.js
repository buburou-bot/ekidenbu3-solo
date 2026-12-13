// Round 20: 学年ごとの年度末（3/31）の実力の分布（中央 / 上位10% / 上位1% / 上位0.3% / 最速）。中学=1500m・3000m、高校=3000m・5000m
// 使い方: node tools/round20_dist.js [人数/タイプ=300] [pref=13]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 300), PREF = +(process.argv[3] || 13);
const r = run(srcNew(), POLICY + `
var out = { 1: [], 2: [], 3: [] };
[1, 2, 3].forEach(function (typ) { for (var rep = 0; rep < __arg[0]; rep++) {
  newGame('試', '験', '桜ヶ丘中', __arg[1]); var b = G.buin[G.P]; b[65] = typ; assignCurve(b, typ);
  var rec = { c: {}, k: {} }, g = 0;
  while (!G.ended && (G.ed === 'chu' || G.ed === 'kou') && g++ < 9000) {
    var p = G.buin[G.P], gr = p[7];
    if (G.day === 90 && G.ed === 'chu') rec.c[gr] = [trackTime(G.P, '1500', true, true), trackTime(G.P, '3000', true, true)];
    if (G.day === 90 && G.ed === 'kou') rec.k[gr] = [trackTime(G.P, '3000', true, true), trackTime(G.P, '5000', true, true)];
    if (G.pendingEdition) { if (G.ed === 'kou') break; proceedEdition(undefined, -1); continue; }
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
  out[typ].push(rec);
} });
return out;`, [N, PREF]);
function q(a, f) { a = a.filter(x => x != null && x === x).sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * f))]; }
function tf(k) { if (k == null) return '--'; k = Math.round(k / 10) * 10; var m = Math.floor(k / 6000), s = (k - m * 6000) / 100; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
const NM = { 1: '早熟', 2: '普通', 3: '晩成' };
const S = a => [.5, .1, .01, .003, 0].map(f => tf(q(a, f))).join(' / ');
function line(nm, a) {
  console.log('== ' + nm + '（n=' + a.length + '）  中央 / 上位10% / 上位1% / 上位0.3% / 最速');
  for (const g of [1, 2, 3]) console.log(`  中${g} 1500m: ${S(a.map(x => x.c[g] && x.c[g][0]))} | 3000m: ${S(a.map(x => x.c[g] && x.c[g][1]))}`);
  for (const g of [1, 2, 3]) console.log(`  高${g} 3000m: ${S(a.map(x => x.k[g] && x.k[g][0]))} | 5000m: ${S(a.map(x => x.k[g] && x.k[g][1]))}`);
}
const all = [].concat(r[1], r[2], r[3]);
for (const t of [1, 2, 3]) line(NM[t], r[t]);
line('全タイプ', all);
