// 第11ラウンド: 通しプレイを多数回まわして、世界陸上・五輪の代表選考がどのくらいの割合で通るか／標準記録との差を集計する
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 30);
const TOL = process.argv[3] ? JSON.parse(process.argv[3]) : null;
const BODY = POLICY + `
var out = []; if (__arg.tol) for (var k in __arg.tol) WORLD.tol[k] = __arg.tol[k];
for (var rep = 0; rep < __arg.n; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13);
  var guard = 0, rec = { sel: [], ratio: {}, runs: [] };
  while (!G.ended && guard++ < 20000) {
    if (G.pendingEdition) proceedEdition(undefined, (G.offers && G.offers.length) ? 0 : -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent();
    if (e) { if (e.world) { var h0 = (G.worldHist || []).length; } playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
  var ws = G.worldSel || {};
  Object.keys(ws).forEach(function (k) { if (ws[k].final) rec.sel.push(k + ':' + Object.keys(ws[k].dists).map(function (d) { return d + '(c' + ws[k].dists[d] + ')'; }).join(',')); });
  Object.keys(ws).forEach(function (k) { var key = k.slice(0, 3), W = ws[k].why; if (!W) return; Object.keys(W).forEach(function (d) { if (W[d].tb < 599999) { var r = W[d].tb / WORLD.std.wch[d]; rec.ratio[d] = Math.min(rec.ratio[d] || 9, r); } }); });
  rec.runs = (G.worldHist || []).map(function (h) { return h.Y + h.key + h.dist + ':' + (h.final ? 'F' + h.rank : h.round); });
  out.push(rec);
}
return out;
`;
const res = run(srcNew(), BODY, { n: N, tol: TOL });
let selN = 0, anyRun = 0, selCnt = 0;
const best = { 800: [], 1500: [], 5000: [], 10000: [] };
res.forEach((r, i) => { if (r.sel.some(s => /\(c/.test(s))) selN++; if (r.runs.length) anyRun++; Object.keys(r.ratio).forEach(d => best[d].push(r.ratio[d])); });
console.log('careers', N, 'selected at least once', selN, 'ran world meets', anyRun);
Object.keys(best).forEach(d => { const a = best[d].sort((x, y) => x - y); if (a.length) console.log(d, 'best ratio vs std: min', a[0].toFixed(3), 'median', a[Math.floor(a.length / 2)].toFixed(3), 'max', a[a.length - 1].toFixed(3)); });
res.slice(0, 40).forEach((r, i) => { if (r.sel.length) console.log(i, r.sel.join(' | '), '=>', r.runs.join(' ')); });
