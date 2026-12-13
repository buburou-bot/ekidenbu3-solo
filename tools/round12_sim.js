// 第12ラウンド: 成長タイプ別（早熟/普通/晩成）の成長曲線。通しプレイを多数回まわして、学年ごと（年度末）の1500m/5000mの自己ベストと、能力から換算した5000mの実力値の分布を出す
// 使い方: node tools/round12_sim.js [人数=100] [json出力パス]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 100), OUT = process.argv[3];
const BODY = POLICY + `
var LAB = ['中1','中2','中3','高1','高2','高3','大1','大2','大3','大4','社1','社2','社3','社4','社5','社6','社7','社8'];
var res = { 1: [], 2: [], 3: [] };
[1, 2, 3].forEach(function (typ) {
  for (var rep = 0; rep < __arg; rep++) {
    newGame('試', '験', '桜ヶ丘中', 13);
    var b = G.buin[G.P]; b[65] = typ; if (typeof assignCurve === 'function') assignCurve(b, typ);
    var rows = [], last = -1, guard = 0;
    while (!G.ended && guard++ < 20000) {
      if (G.day === 90 && G.year !== last) { // 年度末の記録
        last = G.year; var p = G.buin[G.P];
        var eq = trackBase('5000', p[11], p[12], p[13], p[11]);
        rows.push({ p15: p[33], p50: p[34], eq: eq, sum: p[11] + p[12] + p[13] });
      }
      if (G.pendingEdition) proceedEdition(undefined, -1);
      if (G.nyMsg) G.nyMsg = null;
      var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
      trainDay(trainPolicy());
    }
    var p2 = G.buin[G.P]; rows.push({ p15: p2[33], p50: p2[34], eq: trackBase('5000', p2[11], p2[12], p2[13], p2[11]), sum: p2[11] + p2[12] + p2[13] });
    res[typ].push(rows);
  }
});
return { res: res, LAB: LAB };
`;
const { res, LAB } = run(srcNew(), BODY, N);
if (OUT) require('fs').writeFileSync(OUT, JSON.stringify(res));
function pct(a, q) { a = a.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(q * (a.length - 1) + 0.5))]; }
function fmt(cs) { if (cs == null || cs >= 599999) return '  --  '; const s = Math.round(cs / 10) / 10, m = Math.floor(s / 60), r = (s - m * 60).toFixed(1); return m + ':' + (r < 10 ? '0' : '') + r; }
const NAME = { 1: '早熟', 2: '普通', 3: '晩成' };
for (const key of [['p15', '1500m PB（年度末までのベスト）'], ['p50', '5000m PB（高校〜）'], ['eq', '能力から換算した5000m（その時点の実力。学年補正なし）']]) {
  console.log('\n■ ' + key[1] + '  中央値 [10%〜90%]');
  console.log('学年 ' + [1, 2, 3].map(t => NAME[t].padEnd(24)).join(''));
  for (let y = 0; y < 19; y++) {
    const cells = [1, 2, 3].map(t => {
      const v = res[t].map(r => r[Math.min(y, r.length - 1)] && r[Math.min(y, r.length - 1)][key[0]]).filter(x => x != null && x < 599999);
      if (v.length < N * 0.3) return '--'.padEnd(24);
      return (fmt(pct(v, 0.5)) + ' [' + fmt(pct(v, 0.1)) + '〜' + fmt(pct(v, 0.9)) + ']').padEnd(24);
    });
    console.log((y < 18 ? LAB[y] : '最終').padEnd(4) + cells.join(''));
  }
}
