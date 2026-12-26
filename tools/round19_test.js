// Round 19: 素質（中1〜中3の伸び）・社会人編の国体なし・国体 少年A（県総体優勝）・少年B（国体県予選）・高校/大学/社会人の3000m記録会・セーブ ver 11
const { srcNew, run, POLICY } = require('./sim_lib');
const out = run(srcNew(), POLICY + `
var F = [], info = {}; function must(c, m) { if (!c) F.push(m); }
function fresh(ed, grade, key) { newGame('試', '験', '桜ヶ丘中', 13); if (ed !== 'chu') { G.ed = ed; G.sched = buildSchedule(ed); G.reki[ed] = G.reki[ed] || {}; G.entries = {}; }
  G.buin.forEach(function (b) { if (b) b[7] = grade; }); G.year = 2; var ev = G.sched.filter(function (e) { return e.key === key && (!e.dist || e.dist === '5000' || e.dist === '3000' || !MEET[key] || MEET[key].dists.length === 1); })[0] || G.sched.filter(function (e) { return e.key === key; })[0]; if (ev) G.day = ev.day; return ev; }
// --- 日程
var sK = buildSchedule('kou'), sC = buildSchedule('chu'), sD = buildSchedule('dai'), sS = buildSchedule('sha');
function dayOf(s, k) { var e = s.filter(function (x) { return x.key === k; })[0]; return e && e.day; }
must(dayOf(sC, 'chu_kyosenB') === 252 && dayOf(sC, 'chu_kokutaiB') === 276 && dayOf(sK, 'kou_kyosenB') === 252 && dayOf(sK, 'kou_kokutai') === 276 && dayOf(sK, 'kou_kokutaiB') === 277, '少年B・少年Aの日程');
must(!sS.some(function (e) { return e.key === 'sha_kokutai'; }) && sD.some(function (e) { return e.key === 'dai_kokutai'; }), '社会人編に国体なし・大学は残る');
[['kou', sK], ['dai', sD], ['sha', sS]].forEach(function (a) { var n3 = a[1].filter(function (e) { return e.kind === 'kiroku' && kirokuDists(e).indexOf('3000') >= 0; }); must(n3.length === 1 && kirokuDists(n3[0]).length === 2, a[0] + ' 3000mの記録会が年1回（もう1種目と同じ日） ' + n3.length); });
must(ED_DISTS.kou.indexOf('3000') >= 0 && ED_DISTS.dai.indexOf('3000') >= 0 && ED_DISTS.sha.indexOf('3000') >= 0, 'ED_DISTS に3000');
['chu', 'kou', 'dai', 'sha'].forEach(function (ed) { var s = buildSchedule(ed), d = {}; s.forEach(function (e) { if (e.kind === 'announce') return; var k = e.day; must(!d[k], ed + ' 同じ日に2つの予定 day ' + k + ' ' + (e.key || e.dist) + '/' + (d[k] || '')); d[k] = e.key || e.dist; }); });
// --- 3000m記録会：自己ベスト・歴代
['kou', 'dai', 'sha'].forEach(function (ed) {
  fresh(ed, 3, null); var ev = G.sched.filter(function (e) { return e.kind === 'kiroku' && kirokuDists(e).indexOf('3000') >= 0; })[0]; G.day = ev.day;
  var b = G.buin[G.P]; for (var k = 11; k <= 13; k++) b[k] = 300; G.entries['kd' + ev.id] = ['3000']; var r = runKirokukai(ev, ['3000']);
  must(b[63] < 599999 && (G.reki[ed]['3000'] || []).some(function (x) { return x.me; }), ed + ' 3000mが自己ベスト・歴代に入る ' + b[63]);
  must(r.events.some(function (x) { return x.dist === '3000'; }), ed + ' 3000mの結果');
});
// --- 国体 少年A：県高校総体の5000mで優勝すれば県代表。そうでなくても県内1位相当の記録で県代表（Round 20）
var evA = fresh('kou', 3, 'kou_kokutai'); must(!eventAvailable(evA), '少年A 何もなければ選ばれない');
natWinSet('A', G.P); must(eventAvailable(evA), '少年A 県総体5000m優勝で県代表'); G.year = 3; must(!eventAvailable(evA), '少年A 優勝は翌年に持ち越さない'); G.year = 2;
G.natWin = {}; G.day = evA.day - 30; setPB(G.P, '5000', prefTime('kou', '5000', 1) + 300); G.day = evA.day; must(!eventAvailable(evA), '少年A 県内1位に届かない記録では選ばれない'); G.day = evA.day - 29; setPB(G.P, '5000', prefTime('kou', '5000', 1) - 50); G.day = evA.day; must(eventAvailable(evA), '少年A 県内1位相当の記録で県代表');
evA = fresh('kou', 1, 'kou_kokutai'); natWinSet('A', G.P); must(!eventAvailable(evA), '少年A 高1は出られない');
evA = fresh('kou', 3, 'kou_ken'); evA = G.sched.filter(function (e) { return e.key === 'kou_ken' && e.dist === '5000'; })[0]; G.day = evA.day; for (var q = 11; q <= 13; q++) G.buin[G.P][q] = 900; G.qual = {}; runMeet(evA, ['5000']); must(natWon('A', G.P), '県高校総体5000mで優勝すると記録される');
// --- 国体 少年B：国体県予選（中3＋高1）で優勝すれば県代表
[['chu', 3, 'chu_kyosenB', 'chu_kokutaiB'], ['kou', 1, 'kou_kyosenB', 'kou_kokutaiB']].forEach(function (c) {
  var ky = fresh(c[0], c[1], c[2]); must(eventAvailable(ky), c[0] + ' 県予選に出られる');
  must(c[0] === 'chu' ? !eventAvailable(fresh('chu', 2, c[2])) : !eventAvailable(fresh('kou', 2, c[2])), c[0] + ' 県予選は対象の学年だけ');
  ky = fresh(c[0], c[1], c[2]); var kk = fresh(c[0], c[1], c[3]); must(!eventAvailable(kk), c[0] + ' 県予選に勝たなければ国体Bに出られない');
  ky = fresh(c[0], c[1], c[2]); for (var q2 = 11; q2 <= 13; q2++) G.buin[G.P][q2] = 800;
  var M = meetStart(ky, ['3000']), D = M.D['3000']; var fld = D.field.length; must(fld >= 24 && fld <= 28, c[0] + ' 県予選の出走者数 ' + fld);
  must(D.plan.length === 1 && D.plan[0].tr, c[0] + ' 県予選はタイムレース一発決勝');
  while (!D.done) meetPlayerRound(M); var fin = meetFinish(M), rows = fin.events[0].rows; must(rows[0].me && natWon('B', G.P), c[0] + ' 県予選に優勝すると県代表になる'); info[c[0] + 'KyosenWin'] = rows.slice(0, 3).map(function (x) { return x.rank + ':' + x.s; }).join(' ') + ' ... ' + rows[rows.length - 1].s;
  must(G.entries['done' + ky.id], c[0] + ' 県予選が済みになる');
  kk = G.sched.filter(function (e) { return e.key === c[3]; })[0]; G.day = kk.day; must(eventAvailable(kk), c[0] + ' 優勝すると国体Bに出られる');
  // 国体B：全国の代表。出場しない選択もできる
  var Ms = meetStart(kk, null); must(!Ms.D['3000'].field.some(function (x) { return x.me; }), c[0] + ' 国体B 出場しない');
  var Mk = meetStart(kk, ['3000']), Dk = Mk.D['3000']; must(Dk.field.length >= 46 && Dk.field.length <= 49 && Dk.plan.length === 1 && Dk.plan[0].tr, c[0] + ' 国体B 出場者数・タイムレース ' + Dk.field.length);
  while (!Dk.done) meetPlayerRound(Mk); var fk = meetFinish(Mk), ek = fk.events[0]; must(fk.title.indexOf('少年B') >= 0 && ek.rows.some(function (x) { return x.me; }), c[0] + ' 国体B 結果');
  info[c[0] + 'KokutaiB'] = ek.rows.slice(0, 3).map(function (x) { return x.rank + ':' + x.s; }).join(' ') + ' ... ' + ek.rows[ek.rows.length - 1].s;
  // 負けたら選ばれない
  ky = fresh(c[0], c[1], c[2]); for (var q3 = 11; q3 <= 13; q3++) G.buin[G.P][q3] = -400; runMeet(ky, ['3000']); kk = G.sched.filter(function (e) { return e.key === c[3]; })[0]; G.day = kk.day; must(!natWon('B', G.P) && !eventAvailable(kk), c[0] + ' 県予選に負ければ国体Bに出られない');
});
// 県予選の相手は県のレベル：強い県ほど速い。国体B全国の優勝は 8:05〜8:20 あたり
var win = {}; [13, 31, 1, 27].forEach(function (pf) { newGame('試', '験', '桜ヶ丘中', pf); var xs = []; for (var z = 0; z < 20; z++) xs.push(kyosenField({ key: 'chu_kyosenB' }, '3000')[0].base); win[pf] = xs.reduce(function (a, c2) { return a + c2; }, 0) / xs.length; });
info.kyosenWinAvg = Object.keys(win).map(function (k) { return k + ':' + fmtTime('3000', Math.round(win[k])); }).join(' ');
must(Object.keys(win).every(function (k) { return win[k] > 49000 && win[k] < 57000; }), '県予選の優勝ラインが 8:10〜9:30 の範囲');
newGame('試', '験', '桜ヶ丘中', 13); var wn = []; for (var z2 = 0; z2 < 30; z2++) wn.push(Math.min.apply(null, natField({ key: 'kou_kokutaiB' }, '3000').map(function (x) { return x.base; }))); wn.sort(function (a, b) { return a - b; });
info.kokutaiBwin = fmtTime('3000', wn[0]) + '〜' + fmtTime('3000', wn[wn.length - 1]); must(wn[0] > 48000 && wn[wn.length - 1] < 50500, '国体B 優勝 8:08〜8:23');
// --- 旧セーブ移行（ver 10 → 11）
['chu', 'kou', 'dai', 'sha'].forEach(function (ed) {
  newGame('試', '験', '桜ヶ丘中', 13); if (ed !== 'chu') { G.ed = ed; G.sched = buildSchedule(ed); G.entries = {}; }
  var raw = JSON.parse(JSON.stringify(G)); raw.ver = 10;
  var drop = { chu: ['chu_kyosenB', 'chu_kokutaiB'], kou: ['kou_kyosenB', 'kou_kokutaiB'], dai: [], sha: [] }[ed];
  raw.sched = raw.sched.filter(function (e) { return drop.indexOf(e.key) < 0 && !(e.kind === 'kiroku' && kirokuDists(e).indexOf('3000') >= 0 && ed !== 'chu'); });
  if (ed === 'sha') { var mx = 0; raw.sched.forEach(function (e) { mx = Math.max(mx, e.id); }); raw.sched.push({ day: 276, kind: 'meet', key: 'sha_kokutai', ord: 185, id: mx + 1 }); raw.sched.sort(function (a, b) { return a.ord - b.ord; }); }
  delete raw.natWin; raw.day = 200; raw.entries = {}; raw.sched.forEach(function (e) { if (dayOrd(e.day) < dayOrd(raw.day)) raw.entries['done' + e.id] = true; });
  var gm = migrateSave(JSON.parse(JSON.stringify(raw)));
  must(gm.ver === 12 && gm.natWin, ed + ' ver 11');
  must(!gm.sched.some(function (e) { return e.key === 'sha_kokutai'; }) || ed !== 'sha', 'sha 国体が残っている');
  drop.forEach(function (k) { var e = gm.sched.filter(function (x) { return x.key === k; }); must(e.length === 1 && !gm.entries['done' + e[0].id], ed + ' ' + k + ' が日程に入る'); });
  if (ed !== 'chu') { var n3 = gm.sched.filter(function (e) { return e.kind === 'kiroku' && kirokuDists(e).indexOf('3000') >= 0; }); must(n3.length === 1, ed + ' 3000m記録会が入る ' + n3.length); }
  var ids = {}; gm.sched.forEach(function (e) { must(!ids[e.id], ed + ' id重複'); ids[e.id] = 1; }); must(gm.sched.every(function (e, k) { return k === 0 || gm.sched[k - 1].ord <= e.ord; }), ed + ' 日付順');
  G = migrateSave(JSON.parse(JSON.stringify(gm))); must(G.sched.length === gm.sched.length, ed + ' 二重に足さない');
  // 過ぎたものは済み
  var raw2 = JSON.parse(JSON.stringify(raw)); raw2.day = 320; raw2.entries = {}; raw2.sched.forEach(function (e) { if (dayOrd(e.day) < dayOrd(raw2.day)) raw2.entries['done' + e.id] = true; });
  var g2 = migrateSave(raw2); drop.forEach(function (k) { var e = g2.sched.filter(function (x) { return x.key === k; })[0]; must(e && g2.entries['done' + e.id], ed + ' ' + k + ' 過ぎたものは済み'); });
  if (ed === 'sha') must(g2.sched.some(function (e) { return e.key === 'sha_kokutai' && g2.entries['done' + e.id]; }), 'sha 過ぎた国体は残る（済み）');
});
// --- 素質：中1〜中3の1500m（10/1時点）のばらつき。平均的な中1は5分前後のまま、素質の高い選手は4分半・まれに4分10秒前後まで
var res = { 1: [], 3: [] }, k3 = [];
for (var rep = 0; rep < 400; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13); var g = 0, got = {};
  while (!G.ended && G.ed === 'chu' && g++ < 5000) { if (G.pendingEdition) break; if (G.nyMsg) G.nyMsg = null; var p = G.buin[G.P];
    if (G.day === 274) got[p[7]] = trackTime(G.P, '1500', true, true);
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); }
  res[1].push(got[1]); res[3].push(got[3]);
}
function qt(a, f) { a = a.slice().sort(function (x, y) { return x - y; }); return a[Math.floor(a.length * f)]; }
info.chu1 = [0.5, 0.1, 0.01, 0].map(function (f) { return fmtTime('1500', qt(res[1], f)); }).join(' / '); info.chu3 = [0.5, 0.1, 0.01, 0].map(function (f) { return fmtTime('1500', qt(res[3], f)); }).join(' / ');
must(qt(res[1], .5) > 29000 && qt(res[1], .5) < 29800, '中1の10/1の中央値は4:50〜4:58 ' + qt(res[1], .5));
must(qt(res[1], .1) < 27800, '素質の高い中1（上位10%）は4分38秒より速い ' + qt(res[1], .1)); must(qt(res[1], 0) < 26500, '飛び抜けた中1は4:25より速い ' + qt(res[1], 0));
must(qt(res[3], .5) > 25500 && qt(res[3], .5) < 27500, '中3の中央値は4:15〜4:35 ' + qt(res[3], .5)); must(qt(res[3], .1) > 23800 && qt(res[3], .01) > 23000, '中3の上位が速すぎない（上位10%≥3:58／上位1%≥3:50） ' + qt(res[3], .1) + ' ' + qt(res[3], .01));
must(qt(res[3], 0) > 22700, '中3の最速も中学記録（3:49.02）より速くない ' + qt(res[3], 0));
return { F: F, info: info };`);
if (out.F.length) { out.F.forEach(m => console.error('FAIL', m)); process.exitCode = 1; }
else console.log('round19_test OK', JSON.stringify(out.info));
