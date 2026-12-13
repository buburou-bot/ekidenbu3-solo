// Round 15: 中学駅伝の区間の式＝トラック3000mの式、県中学駅伝の相手＝実測の上位10校＋出場校全体から毎年5校
const { srcNew, run, POLICY } = require('./sim_lib');
const out = run(srcNew(), POLICY + `
var F = []; function must(c, m) { if (!c) F.push(m); }
// A. 区間の式
['chu_ken', 'chu_zen'].forEach(function (k) { EKIDEN[k].secs.forEach(function (s) { must(s[0] === 468 && s[1] === 0.084 && s[2] === 0.042 && s[3] === 0.036 && s[7] === 3, k + ' の区間の式 ' + s.slice(0, 4)); }); });
newGame('試', '験', '桜ヶ丘中', 13);
var P = G.buin[G.P]; P[21] = 0; P[22] = 0; P[23] = 0;
var flat = [468, 0.084, 0.042, 0.036, 0, 0, 3, 3, 528];
[-600, -300, 0, 200].forEach(function (v) { P[11] = P[12] = P[13] = v;
  var leg = ekidenSecTime(G.P, flat, true), trk = trackBase('3000', v, v, v, v) / 100;
  must(Math.abs(leg - trk) <= 1, '区間（上り下りなし）がトラック3000mと同じ 能力' + v + ': ' + leg + ' vs ' + trk); });
var up = EKIDEN.chu_zen.secs[1]; P[11] = P[12] = P[13] = 0; must(ekidenSecTime(G.P, up, true) > ekidenSecTime(G.P, flat, true), '上り下りの項は残っている');
// B. 相手
must(CHU_KEN_FIELD.length === 48, '47県ぶん');
for (var p = 1; p <= 47; p++) { var f = CHU_KEN_FIELD[p]; must(f.t.length >= 20 && f.t.length === f.n.length, p + ' 出場校数'); for (var i = 1; i < f.t.length; i++) if (f.t[i] < f.t[i - 1]) { must(false, p + ' 昇順'); break; } must(f.t[0] > 3000 && f.t[0] < 4200, p + ' 1位のタイム ' + f.t[0]); }
must(CHU_KEN_FIELD[13].real === 88 && CHU_KEN_FIELD[13].t[0] === 3359, '東京は実測88校・1位55:59');
var seen = {}, lowSeen = {}, nTop = 0;
for (var rep = 0; rep < 200; rep++) {
  newGame('試', '験', '桜ヶ丘中', [13, 18, 2, 37, 47][rep % 5]); var e = G.sched.find(function (x) { return x.kind === 'ekiden' && x.key === 'chu_ken'; });
  ekidenSetup(e); var fr = [], names = {}, dup = false;
  for (var s = 1; s <= 16; s++) { if (EK.teams[s].ours) continue; fr.push(EK.teams[s].fieldRank); if (names[EK.teams[s].name]) dup = true; names[EK.teams[s].name] = 1; }
  fr.sort(function (a, b) { return a - b; });
  must(fr.length === 15 && fr.slice(0, 10).join() === '1,2,3,4,5,6,7,8,9,10', '上位10校がそろう ' + fr);
  var lows = fr.slice(10); must(lows.length === 5 && lows[0] > 10 && lows.every(function (x, j) { return j === 0 || x > lows[j - 1]; }), '下位5校は11位以下で重複なし ' + lows);
  must(!dup && !names[G.teamName], '校名が重複しない');
  lows.forEach(function (r) { lowSeen[G.prefId + '_' + r] = 1; });
  ekidenStart(); while (!EK.done) ekidenStep();
  must(EK.finalPos >= 1 && EK.finalPos <= 16, '順位');
}
must(Object.keys(lowSeen).length > 60, '下位5校は毎回変わる ' + Object.keys(lowSeen).length);
// 全中は従来のまま（1/5/10/16位の表）
newGame('試', '験', '桜ヶ丘中', 13); G.qual['eki_chu_zen'] = true; var ez = G.sched.find(function (x) { return x.kind === 'ekiden' && x.key === 'chu_zen'; });
ekidenSetup(ez); var zt = EK.teams.filter(function (t, i) { return i && !t.ours; }).map(function (t) { return t.legs.reduce(function (a, b) { return a + b; }, 0); }).sort(function (a, b) { return a - b; });
must(Math.abs(zt[0] - 3421) <= 2, '全中の優勝タイム 57:01 ' + zt[0]);
return F;`);
if (out.length) { out.forEach(m => console.error('FAIL', m)); process.exitCode = 1; } else console.log('round15_test OK');
