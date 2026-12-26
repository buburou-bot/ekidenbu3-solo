// Round 18: ジュニアオリンピック（中学・強さ別）、県通信の1年1500m、国体5000m（高校・大学・社会人）の出場率と結果
// 使い方: node tools/round18_sim.js [中学の回数/強さ=100] [通しの人数=100] [県番号=13]
const { srcNew, run, POLICY } = require('./sim_lib');
const N1 = +(process.argv[2] || 100), N2 = +(process.argv[3] || 100), PREF = +(process.argv[4] || 13);
const BODY = POLICY + `
var LOG = []; var _rm = runMeet; runMeet = function (e, p) { var o = _rm(e, p); LOG.push({ key: e.key, g: G.buin[G.P][7], ed: G.ed, o: o, picks: p }); return o; };
function sec(s) { var m = /^(?:(\\d+)'')?/.exec(s); return s; }
var res = {};
// A: 中学（強さ別）。県通信の1年1500m・ジュニアオリンピック
['weak', 'mid', 'strong', 'elite'].forEach(function (tier) {
  CHU_TIER_FORCE = tier; var o = res[tier] = { opp: [0, 0, 0, 0], jo: [0, 0, 0, 0], rank: [[], [], [], []], tsu1: [], tsu1T: [], tsuN: 0, field: [], win: [[], [], [], []] };
  for (var rep = 0; rep < __arg1; rep++) {
    newGame('試', '験', '桜ヶ丘中', __pref); var g = 0, seenY = {};
    while (!G.ended && g++ < 20000 && G.ed === 'chu') {
      if (G.pendingEdition) proceedEdition(undefined, -1);
      if (G.nyMsg) G.nyMsg = null;
      var gr = G.buin[G.P][7];
      if (G.day === 297 && !seenY[G.year]) { seenY[G.year] = 1; o.opp[gr]++; }
      var e = todaysEvent();
      if (e) { var n0 = LOG.length; if (e.key === 'chu_tsushin' && e.dist === '1500_1' && gr === 1) runMeet(e, ['1500_1']); else playRace(e);
        if (LOG.length > n0) { var L = LOG[LOG.length - 1];
          if (e.key === 'chu_jo') { o.jo[gr]++; var ev = L.o.events.filter(function (x) { return x.rows.some(function (r) { return r.me; }); })[0]; if (!ev) { o.jo[gr]--; o.inj = (o.inj || 0) + 1; } else { o.rank[gr].push(ev.rows.filter(function (r) { return r.me; })[0].rank); o.field.push(ev.rows.length); o.win[gr].push(ev.rows[0].t); } }
          if (e.key === 'chu_tsushin' && L.picks && (L.picks.indexOf ? L.picks.indexOf('1500_1') >= 0 : L.picks === '1500_1')) { var ev1 = L.o.events.filter(function (x) { return x.dist === '1500_1'; })[0]; var mr = ev1.rows.filter(function (r) { return r.me; })[0]; if (mr) { o.tsu1.push(mr.rank); o.tsu1T.push(mr.t); } }
        }
        afterRace(); continue; }
      trainDay(trainPolicy());
    }
  }
});
CHU_TIER_FORCE = null;
// B: 高校・大学・社会人（通し）
var B = { kou: { opp: 0, play: 0, rank: [], win: [], last: [], n: [], grade: [0, 0, 0, 0] }, dai: { opp: 0, play: 0, rank: [], win: [], last: [], n: [] }, sha: { opp: 0, play: 0, rank: [], win: [], last: [], n: [] } };
for (var rep2 = 0; rep2 < __arg2; rep2++) {
  newGame('試', '験', '桜ヶ丘中', __pref); var typ = 1 + rep2 % 3; var b0 = G.buin[G.P]; b0[65] = typ; assignCurve(b0, typ); var g2 = 0, seen2 = {};
  while (!G.ended && g2++ < 40000) {
    if (G.pendingEdition) proceedEdition(undefined, -1);
    if (G.nyMsg) G.nyMsg = null;
    if (G.day === 276 && !seen2[G.year] && B[G.ed]) { seen2[G.year] = 1; B[G.ed].opp++; }
    var e2 = todaysEvent();
    if (e2) { var n1 = LOG.length; playRace(e2);
      if (LOG.length > n1 && /kokutai/.test(e2.key)) { var L2 = LOG[LOG.length - 1], bb = B[L2.ed], rows = L2.o.events[0].rows, mine = rows.filter(function (r) { return r.me; })[0]; bb.play++; if (mine) bb.rank.push(mine.rank); bb.win.push(rows[0].t); bb.last.push(rows[rows.length - 1].t); bb.n.push(rows.length); if (L2.ed === 'kou') B.kou.grade[L2.g]++; }
      afterRace(); continue; }
    trainDay(trainPolicy());
  }
}
return { chu: res, B: B };`;
function med(a) { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; }
function f(c) { if (!isFinite(c)) return '--'; var m = Math.floor(c / 6000), s = (c - m * 6000) / 100; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
const R = run(srcNew(), BODY.replace(/__pref/g, PREF).replace(/__arg1/g, N1).replace(/__arg2/g, N2), 0);
const NM = { weak: '弱小', mid: '中堅', strong: '強豪', elite: '名門' };
console.log('==== 中学（県 ' + PREF + '、各強さ ' + N1 + ' 人）: ジュニアオリンピックの出場率（県代表に選ばれた割合）と順位 ／ 県通信 1年1500m');
for (const t of ['weak', 'mid', 'strong', 'elite']) {
  const o = R.chu[t], row = [1, 2, 3].map(g => g + '年: ' + (o.opp[g] ? Math.round(o.jo[g] * 100 / o.opp[g]) : 0) + '%（' + o.jo[g] + '/' + o.opp[g] + '）順位中央値 ' + (o.rank[g].length ? med(o.rank[g]) : '--') + ' 優勝 ' + f(med(o.win[g])));
  console.log(NM[t] + ' | ' + row.join(' | ') + ' | 出場者数 ' + (o.field.length ? med(o.field) : '--') + ' | 1年1500m(県通信) 順位中央値 ' + (o.tsu1.length ? med(o.tsu1) : '--') + ' 記録 ' + f(med(o.tsu1T)) + ' (n=' + o.tsu1.length + ')');
}
console.log('==== 国体5000m（通し ' + N2 + ' 人、県 ' + PREF + '）: 県代表に選ばれた割合（その編の年数に対して）と順位');
for (const ed of ['kou', 'dai', 'sha']) {
  const o = R.B[ed];
  console.log({ kou: '高校(少年A)', dai: '大学(成年)', sha: '社会人(成年)' }[ed] + ' | 選ばれた ' + o.play + ' / ' + o.opp + ' 年（' + (o.opp ? Math.round(o.play * 100 / o.opp) : 0) + '%）| 自分の順位中央値 ' + (o.rank.length ? med(o.rank) : '--') + ' 優勝 ' + f(med(o.win)) + ' 最下位 ' + f(med(o.last)) + ' 出場者 ' + (o.n.length ? med(o.n) : '--') + (ed === 'kou' ? ' | 学年別 高2:' + o.grade[2] + ' 高3:' + o.grade[3] : ''));
}
