// Round 15: 県中学駅伝の自チームの順位（東京・福井ほか）と全中駅伝のチェック
// 使い方: node tools/round15_sim.js [回数=100] [県番号,...=13,18]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 100), PREFS = (process.argv[3] || '13,18').split(',').map(Number);
const BODY = POLICY + `
var out = { ken: {1:[],2:[],3:[]}, zen: [] };
for (var rep = 0; rep < __arg; rep++) {
  newGame('試', '験', '桜ヶ丘中', __pref); var g = 0;
  while (!G.ended && g++ < 20000 && G.ed === 'chu') {
    if (G.pendingEdition) proceedEdition(undefined, -1);
    if (G.nyMsg) G.nyMsg = null;
    if (__forceZen) G.qual['eki_chu_zen'] = true; // 全中駅伝のチェック用：県大会の結果にかかわらず出場させる
    var e = todaysEvent();
    if (e) {
      playRace(e);
      if (e.kind === 'ekiden' && (e.key === 'chu_ken' || e.key === 'chu_zen')) {
        var opp = []; for (var s = 1; s <= 16; s++) if (!EK.teams[s].ours) opp.push({ sum: EK.cum[s], fr: EK.teams[s].fieldRank, name: EK.teams[s].name });
        var rec = { gr: G.buin[G.P][7], pos: EK.finalPos, sum: EK.cum[EK.ourSlot], opp: opp, legs: EK.times[EK.ourSlot].slice(), win: Math.min.apply(null, opp.map(function (o) { return o.sum; })), me: EK.order.indexOf(G.P) };
        if (e.key === 'chu_ken') out.ken[rec.gr].push(rec); else out.zen.push(rec);
      }
      afterRace(); continue; }
    trainDay(trainPolicy());
  }
}
return out;`;
function med(a) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; }
function q(a, f) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) * f)] : NaN; }
function f(s) { if (!isFinite(s)) return '--'; s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const NAMES = require('fs').readFileSync(__dirname + '/../src/data_pref.js', 'utf8');
for (const pref of PREFS) {
  const R = run(srcNew().replace(/__pref/g, pref), BODY.replace(/__pref/g, pref).replace(/__forceZen/g, 'true'), N);
  const pn = (NAMES.match(new RegExp('\\{"n": "([^"]+)"', 'g')) || [])[pref - 1];
  console.log('==== 県番号 ' + pref + ' ' + (pn || '') + ' (' + N + '回)');
  for (const gr of [1, 2, 3]) {
    const a = R.ken[gr]; if (!a.length) continue;
    const d = {}; a.forEach(x => d[x.pos] = (d[x.pos] || 0) + 1);
    const dist = Object.keys(d).map(Number).sort((x, y) => x - y).map(k => k + '位:' + Math.round(d[k] * 100 / a.length) + '%').join(' ');
    const top10win = a.map(x => x.win);
    console.log('県中学駅伝 自分' + gr + '年: 順位中央値 ' + med(a.map(x => x.pos)) + '位 [10〜90%: ' + q(a.map(x => x.pos), .1) + '〜' + q(a.map(x => x.pos), .9) + '位]  総合 中央値 ' + f(med(a.map(x => x.sum))) + ' [' + f(q(a.map(x => x.sum), .1)) + '〜' + f(q(a.map(x => x.sum), .9)) + ']  優勝 ' + f(med(top10win)) + '  1位 ' + Math.round(a.filter(x => x.pos === 1).length * 100 / a.length) + '% 3位以内 ' + Math.round(a.filter(x => x.pos <= 3).length * 100 / a.length) + '% 入賞(8位以内) ' + Math.round(a.filter(x => x.pos <= 8).length * 100 / a.length) + '% 最下位 ' + Math.round(a.filter(x => x.pos === 16).length * 100 / a.length) + '%');
    console.log('    分布 ' + dist);
  }
  const all = [1, 2, 3].flatMap(g => R.ken[g]);
  const fr = all.flatMap(x => x.opp.map(o => o.fr)); const lower = fr.filter(r => r > 10);
  console.log('    相手の内訳: 11位以下の校 ' + (lower.length / all.length).toFixed(2) + '校/回、そのタイム中央値 ' + f(med(all.flatMap(x => x.opp.filter(o => o.fr > 10).map(o => o.sum)))) + '、全相手の総合 中央値 ' + f(med(all.flatMap(x => x.opp.map(o => o.sum)))));
  const z = R.zen; if (z.length) { console.log('全中駅伝(出場を強制) n=' + z.length + ': 順位中央値 ' + med(z.map(x => x.pos)) + '位  自チーム総合 ' + f(med(z.map(x => x.sum))) + ' [' + f(q(z.map(x => x.sum), .1)) + '〜' + f(q(z.map(x => x.sum), .9)) + ']  優勝タイム(相手) ' + f(med(z.map(x => x.win))) + ' 最低でも ' + f(Math.min(...z.map(x => x.win))) + '〜' + f(Math.max(...z.map(x => x.win)))); }
}
