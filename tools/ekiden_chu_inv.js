// 調査用: 県中学駅伝・県高校駅伝での自チームと相手の区間タイム・部員の状態を、旧(e78f326)と現行で比べる  node tools/ekiden_chu_inv.js [回数]
const { srcNew, run, POLICY, FILES } = require('./sim_lib');
const cp = require('child_process'), path = require('path');
const N = +(process.argv[2] || 100);
const old = FILES.map(f => cp.execSync('git show e78f326:src/' + f, { cwd: path.join(__dirname, '..'), maxBuffer: 1 << 28 }).toString()).join('\n');
const BODY = POLICY + `
var acc = [], roster = [];
for (var rep = 0; rep < __arg; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13); var g = 0;
  while (!G.ended && g++ < 20000 && (G.ed === 'chu' || G.ed === 'kou')) {
    if (G.pendingEdition) proceedEdition(undefined, -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent();
    if (e) { playRace(e);
      if (e.kind === 'ekiden' && (e.key === 'chu_ken' || e.key === 'kou_ken')) {
        var opp = []; for (var s = 1; s <= 16; s++) if (!EK.teams[s].ours) opp.push({ legs: EK.times[s].slice(), sum: EK.cum[s] });
        var mem = []; for (var i = 1; i <= G.N; i++) { var b = G.buin[i]; mem.push({ i: i, me: i === G.P, g: b[7], s: [b[11], b[12], b[13]], mo: b[74] ? b[74].mo : null, fat: b[21], kh: karihiroOf(b, true), cf: b[22] + b[23], inj: b[18], fresh: trackBase(G.ed === 'chu' ? '3000' : '5000', b[11], b[12], b[13], b[11]), cond: b[22], t3: trackBase(G.ed === 'chu' ? '3000' : '5000', b[11] - karihiroOf(b, true), b[12] - karihiroOf(b, true), b[13] - karihiroOf(b, true), b[11]) }); }
        var legs = EK.order.map(function (i, k) { var b = G.buin[i]; return { i: i, me: i === G.P, g: b[7], t: EK.times[EK.ourSlot][k], km: EK.spec.secs[k][7] }; });
        acc.push({ key: e.key, gr: G.buin[G.P][7], pos: EK.finalPos, opp: opp, our: EK.times[EK.ourSlot].slice(), ourSum: EK.cum[EK.ourSlot], legs: legs, mem: mem });
      }
      afterRace(); continue; }
    trainDay(trainPolicy());
  }
}
return acc;`;
function med(a) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; }
function q(a, f) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) * f)] : NaN; }
function f(s) { if (!isFinite(s)) return '--'; s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const NM = {};
for (const [lab, src] of [['旧(e78f326)', old], ['新', srcNew()]]) {
  const R = run(src, BODY, N);
  console.log('==== ' + lab + ' (' + N + '回)');
  for (const key of ['chu_ken', 'kou_ken']) for (const gr of [1, 2, 3]) {
    const a = R.filter(x => x.key === key && x.gr === gr); if (!a.length) continue;
    const nL = a[0].our.length;
    const dist = {}; a.forEach(x => dist[x.pos] = (dist[x.pos] || 0) + 1);
    const oppSums = a.flatMap(x => x.opp.map(o => o.sum));
    console.log((key === 'chu_ken' ? '県中学駅伝 ' : '県高校駅伝 ') + '自分' + gr + '年: 順位中央値 ' + med(a.map(x => x.pos)) + '  最下位の割合 ' + Math.round(a.filter(x => x.pos === 16).length * 100 / a.length) + '%  総合 自 ' + f(med(a.map(x => x.ourSum))) + ' 相手中央 ' + f(med(oppSums)) + ' 相手1位相当 ' + f(med(a.map(x => Math.min(...x.opp.map(o => o.sum))))) + ' 相手最下位相当 ' + f(med(a.map(x => Math.max(...x.opp.map(o => o.sum))))));
    for (let k = 0; k < nL; k++) {
      const ours = a.map(x => x.our[k]);
      const opps = a.flatMap(x => x.opp.map(o => o.legs[k]));
      const oppBest = a.map(x => Math.min(...x.opp.map(o => o.legs[k]))), oppWorst = a.map(x => Math.max(...x.opp.map(o => o.legs[k])));
      const lr = a.map(x => x.legs[k]);
      const grades = {}; lr.forEach(l => { const kk = l.me ? '自分' : l.g + '年'; grades[kk] = (grades[kk] || 0) + 1; });
      console.log('   ' + (k + 1) + '区 ' + a[0].legs[k].km + 'km: 自チーム中央 ' + f(med(ours)) + '  相手中央 ' + f(med(opps)) + '［相手の幅 ' + f(med(oppBest)) + '〜' + f(med(oppWorst)) + '］  走者: ' + JSON.stringify(grades));
    }
    // 部員の状態
    const mem = a.flatMap(x => x.mem);
    console.log('   疲労・調子による落ち込み kh 中央値 ' + Math.round(med(mem.map(x => x.kh))) + '（うち調子・ケガ分 ' + Math.round(med(mem.map(x => x.cf))) + '）、全力時の実力 ' + f(med(mem.map(x => x.fresh / 100))) + ' → レース時 ' + f(med(mem.map(x => x.t3 / 100))));
    const byG = {};
    mem.forEach(m => { const kk = m.me ? '自分' : m.g + '年'; (byG[kk] = byG[kk] || []).push(m); });
    Object.keys(byG).sort().forEach(kk => { const m = byG[kk];
      console.log('   部員[' + kk + '] 能力平均中央 ' + Math.round(med(m.map(x => (x.s[0] + x.s[1] + x.s[2]) / 3))) + '  未成熟差 ' + (m[0].mo == null ? '-' : Math.round(med(m.map(x => x.mo || 0)))) + '  疲労 ' + Math.round(med(m.map(x => x.fat))) + '  ケガ(>=120) ' + Math.round(m.filter(x => x.inj >= 120).length * 100 / m.length) + '%  レース時の実力(' + (key === 'chu_ken' ? '3000m' : '5000m') + ') ' + f(med(m.map(x => x.t3 / 100)))); });
  }
}
