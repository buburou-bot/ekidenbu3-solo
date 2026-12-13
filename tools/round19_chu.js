// Round 19: 中1〜中3 の 1500m（10/1 時点と年度末）の分布を、タイプ別に見る
// 使い方: node tools/round19_chu.js [人数/タイプ=100] [pref=13]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 100), PREF = +(process.argv[3] || 13);
const r = run(srcNew(), POLICY + `
var out = { 1: [], 2: [], 3: [] };
[1, 2, 3].forEach(function (typ) { for (var rep = 0; rep < __arg[0]; rep++) {
  newGame('試', '験', '桜ヶ丘中', __arg[1]); var b = G.buin[G.P]; b[65] = typ; assignCurve(b, typ);
  var rec = { P: b[74].P, lim: [b[14], b[15], b[16]], oct: {}, end: {}, pb: {}, st: b[11] }, g = 0;
  while (!G.ended && (G.ed === 'chu' || G.ed === 'kou') && g++ < 9000) {
    var p = G.buin[G.P], gr = p[7];
    if (G.ed === 'kou' && G.day === 90) { rec.k = rec.k || {}; rec.k[gr] = [trackTime(G.P, '5000', true, true), trackTime(G.P, '3000', true, true), trackTime(G.P, '1500', true, true)]; }
    if (G.ed === 'chu' && G.day === 274) { rec.oct[gr] = trackTime(G.P, '1500', true, true); rec.oct3k = rec.oct3k || {}; rec.oct3k[gr] = trackTime(G.P, '3000', true, true); }
    if (G.ed === 'chu' && G.day === 90) { rec.end[gr] = trackTime(G.P, '1500', true, true); rec.end3k = rec.end3k || {}; rec.end3k[gr] = trackTime(G.P, '3000', true, true); rec.pb[gr] = p[33]; }
    if (G.pendingEdition) { if (G.ed === 'kou') break; proceedEdition(undefined, -1); continue; }
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
  out[typ].push(rec);
} });
return out;`, [N, PREF]);
function q(a, f) { a = a.filter(x => x != null && x === x).sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * f))]; }
function tf(k) { if (k == null) return '--'; var m = Math.floor(k / 6000), s = (k - m * 6000) / 100; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
const NM = { 1: '早熟', 2: '普通', 3: '晩成' };
const all = [].concat(r[1], r[2], r[3]);
const Q = (a, f) => tf(q(a, f));
function line(nm, a) {
  const kk = [1, 3].map(g => { const x = a.map(r => r.k && r.k[g] && r.k[g][0]), y = a.map(r => r.k && r.k[g] && r.k[g][1]); return `高${g} 年度末 5000m: ${Q(x,.5)} / ${Q(x,.1)} / ${Q(x,.01)} / ${Q(x,0)} | 3000m: ${Q(y,.5)} / ${Q(y,.1)} / ${Q(y,.01)} / ${Q(y,0)}`; });
  console.log('== ' + nm + '（n=' + a.length + '）  中央 / 上位10% / 上位1% / 最速');
  for (const g of [1, 2, 3]) {
    const o = a.map(x => x.oct[g]), e = a.map(x => x.end[g]), k = a.map(x => x.end3k[g]);
    console.log(`  ${g}年 1500m 10/1: ${Q(o,.5)} / ${Q(o,.1)} / ${Q(o,.01)} / ${Q(o,0)} | 年度末: ${Q(e,.5)} / ${Q(e,.1)} / ${Q(e,.01)} / ${Q(e,0)} | 3000m年度末: ${Q(k,.5)} / ${Q(k,.1)} / ${Q(k,.01)} / ${Q(k,0)}`);
  }
  kk.forEach(x => console.log('  ' + x));
}
for (const t of [1, 2, 3]) line(NM[t], r[t]);
line('全タイプ', all);
