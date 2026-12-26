// Round 18: 県通信の1年1500m・1500mのタイムレース決勝・ジュニアオリンピック（中学）・国体5000m（高校・大学・社会人）
const { srcNew, run, POLICY } = require('./sim_lib');
const out = run(srcNew(), POLICY + `
var F = [], info = {}; function must(c, m) { if (!c) F.push(m); }
// --- 種目の表し方
must(dBase('1500_1') === '1500' && dBase('3000_3') === '3000' && dBase('800') === '800' && dGrade('1500_2') === 2 && dGrade('5000') === 0, 'dBase/dGrade');
must(DIST_LABEL['1500_1'] === '1年1500m' && DIST_LABEL['1500_2'] === '2年1500m' && DIST_LABEL['3000_3'] === '3年3000m', '種目名');
// --- 日程
['chu', 'kou', 'dai', 'sha'].forEach(function (ed) {
  var s = buildSchedule(ed), key = { chu: 'chu_jo', kou: 'kou_kokutai', dai: 'dai_kokutai', sha: 'sha_nihon' }[ed];
  var ev = s.filter(function (e) { return e.key === key; });
  if (ed === 'sha') { must(ev.length === 4 && !s.some(function (e) { return e.key === 'sha_kokutai'; }), '社会人編に国体なし'); return; }
  must(ev.length === (ed === 'chu' ? 3 : 1) && ev[0].day === (ed === 'chu' ? 297 : 276), ed + ' の日程 ' + key);
  var same = s.filter(function (e) { return e.kind !== 'announce' && e.day === ev[0].day && e !== ev[0]; });
  must(same.length === 0, ed + ' で同じ日に別の予定 ' + same.map(function (e) { return e.kind + ':' + (e.key || e.dist); }));
  var wk = s.filter(function (e) { return e.world && e.kind === 'meet' && e.day === ev[0].day; }); // 世界陸上・五輪は開催日をずらす（refreshWorldEvents）ので対象外
});
must(!buildSchedule('chu').some(function (e) { return e.key === 'kou_kokutai'; }) && !buildSchedule('kou').some(function (e) { return e.key === 'chu_jo'; }), '編ごとの種目');
must(MEET.chu_tsushin.dists.indexOf('1500_1') >= 0 && !MEET.chu_ken.dists.some(function (d) { return dGrade(d); }) && !MEET.chu_tsushin.qualTime['1500_1'], '県通信にだけ1年1500m、全中標準なし');
// --- 県通信：1年1500m は1年生だけ。全中の出場権にならない。1500m と同時には出られない
newGame('試', '験', '桜ヶ丘中', 13); G.growMult = 1;
var tsu = G.sched.filter(function (e) { return e.key === 'chu_tsushin' && e.dist === '1500_1'; })[0], P = G.buin[G.P];
G.buin.forEach(function (b) { if (b) b[7] = 1; });
must(meetEligible(tsu, '1500_1', G.P) && meetEligible(tsu, '1500', G.P), '1年生は1年1500mも普通の種目も');
G.buin.forEach(function (b) { if (b) b[7] = 2; });
must(!meetEligible(tsu, '1500_1', G.P) && meetEligible(tsu, '1500', G.P), '2年生は1年1500mに出られない');
G.buin.forEach(function (b) { if (b) b[7] = 1; });
var both = meetEntries(tsu, ['1500', '1500_1']);
must(both['1500_1'] && both['1500_1'].indexOf(G.P) >= 0 && !both['1500'], '1年1500mの日は1年1500mだけ');
runMeet(tsu, ['1500_1']);
var tsu30 = G.sched.filter(function (e) { return e.key === 'chu_tsushin' && e.dist === '3000'; })[0];
must(meetPlayerCanEnter(tsu30, '3000'), '1年1500mのあとでも3000mに出られる');
var tsu15b = G.sched.filter(function (e) { return e.key === 'chu_tsushin' && e.dist === '1500'; })[0];
must(!meetPlayerCanEnter(tsu15b, '1500'), '1年1500m と1500m の両方には出られない');
var mates1 = G.buin.map(function (b, i) { return b && i !== G.P && b[7] === 1 && meetEligible(tsu, '1500_1', i); }).filter(Boolean).length; must(mates1 > 0, '1年生の部員が1年1500mに出る');
// 全中標準：強い選手でも 1年1500m では出権なし／1500m では出権あり
for (var q = 11; q <= 13; q++) P[q] = 900;
G.qual = {}; G.meetUsed = {}; G.entries = {}; var r1 = runMeet(tsu, ['1500_1']); var qz = G.qual['meet_chu_zenchu'] || [];
must(!qz.some(function (x) { return x.uid === P[0]; }), '1年1500m は全中の出場権にならない ' + JSON.stringify(qz));
info.tsu1500_1 = r1.events.filter(function (e) { return e.dist === '1500_1'; })[0].rows.slice(0, 3).map(function (x) { return x.rank + ':' + x.s; }).join(' ');
G.entries = {}; G.qual = {}; G.meetUsed = {}; var tsu15 = G.sched.filter(function (e) { return e.key === 'chu_tsushin' && e.dist === '1500'; })[0]; var r2 = runMeet(tsu15, ['1500']); qz = G.qual['meet_chu_zenchu'] || [];
must(qz.some(function (x) { return x.uid === P[0] && x.dist === '1500'; }), '1500m では全中の出場権が出る');
// タイムレース決勝：1500m は予選なし・複数組・全体のタイム順。800m は従来どおり予選→決勝
[['chu_tsushin', 'chu_tsushin'], ['chu_ken', 'chu_ken']].forEach(function (k) {
  newGame('試', '験', '桜ヶ丘中', 13); G.buin.forEach(function (b) { if (b) b[7] = 3; });
  var ev = G.sched.filter(function (e) { return e.key === k[0] && e.dist === '1500'; })[0]; G.qual['meet_' + k[0]] = G.buin.slice(1).map(function (b) { return { uid: b[0], dist: '1500' }; }).concat(G.buin.slice(1).map(function (b) { return { uid: b[0], dist: '800' }; }));
  var M = meetStart(ev, ['1500']), D = M.D['1500'];
  must(D.plan.length === 1 && D.plan[0].tr && !D.cfg, k[0] + ' 1500m はタイムレース一発');
  meetPrepRound(D); var nh = D.prep.heats.length; must(nh >= 2, k[0] + ' 組が複数 ' + nh);
  var sizes = D.prep.heats.map(function (h) { return h.length; }); must(Math.max.apply(null, sizes) <= 16, k[0] + ' 1組の人数 ' + sizes);
  var fastLast = Math.min.apply(null, D.prep.heats[nh - 1].map(function (x) { return x.i ? trackTime(x.i, '1500', true, true) : x.base; })) <= Math.min.apply(null, D.prep.heats[0].map(function (x) { return x.i ? trackTime(x.i, '1500', true, true) : x.base; })); must(fastLast, k[0] + ' 速い人ほど後の組');
  var rr = meetPlayerRound(M); must(D.done && D.rounds.length === 1 && rr.tr, k[0] + ' 決勝1回で終わり');
  var fin = meetFinish(M), ev15 = fin.events.filter(function (x) { return x.dist === '1500'; })[0], rows = ev15.rows;
  var okOrder = rows.every(function (x, j) { return j === 0 || rows[j - 1].t <= x.t; }) && rows.every(function (x, j) { return x.rank === j + 1; }); must(okOrder, k[0] + ' 順位は全体のタイム順');
  var me = rows.filter(function (x) { return x.me; })[0]; must(!me || me.rank >= 1, k[0] + ' 自分の順位');
  // 800m は予選あり
  var ev8 = G.sched.filter(function (e) { return e.key === k[0] && e.dist === '800'; })[0]; var M8 = meetStart(ev8, ['800']); must(M8.D['800'].plan.length === 2, k[0] + ' 800m は予選→決勝のまま');
});
// --- 国体・ジュニアオリンピックの選考
function seasonOf(ed, grade, key, dist, t, dayBefore) {
  newGame('試', '験', '桜ヶ丘中', 13);
  if (ed !== 'chu') { G.ed = ed; G.sched = buildSchedule(ed); G.reki[ed] = G.reki[ed] || {}; }
  G.buin.forEach(function (b) { if (b) b[7] = grade; });
  var want = key === 'chu_jo' ? (grade === 1 ? '1500_1' : grade === 2 ? '1500_2' : '3000_3') : dist;
  var ev = G.sched.filter(function (e) { return e.key === key && (!e.dist || e.dist === want); })[0] || G.sched.filter(function (e) { return e.key === key; })[0];
  G.year = 2; G.day = ev.day - 20; if (t) { G.day = ev.day - dayBefore; setPB(G.P, dist, t); }
  G.day = ev.day; return ev;
}
// 中学JO：県内3位相当以内の記録で県代表。自分の学年の種目だけ
var thr1 = natThreshold(MEET.chu_jo, '1500_1'), thr2 = natThreshold(MEET.chu_jo, '1500_2'), thr3 = natThreshold(MEET.chu_jo, '3000_3');
newGame('試', '験', '桜ヶ丘中', 13); info.joThr = [thr1, thr2, thr3].map(function (t, k) { return fmtTime(['1500', '1500', '3000'][k], t); }).join(' / ');
must(thr1 > thr2 && thr2 > natThreshold(MEET.chu_jo, '1500_2') - 1 && thr1 / prefTime('chu', '1500', 3) > 1.05, '1年の基準は2年より遅い');
var ev = seasonOf('chu', 1, 'chu_jo', '1500', thr1 - 100, 30);
must(eventAvailable(ev) && meetEligible(ev, '1500_1', G.P) && !meetEligible(ev, '1500_2', G.P) && !meetEligible(ev, '3000_3', G.P), 'JO 1年が基準を切れば1年1500mだけ');
ev = seasonOf('chu', 1, 'chu_jo', '1500', thr1 + 100, 30); must(!eventAvailable(ev), 'JO 基準に届かなければ出場権なし');
ev = seasonOf('chu', 1, 'chu_jo', '1500', thr1 - 100, 30); G.year = 3; G.day = ev.day; must(!eventAvailable(ev), 'JO 去年の記録は今季に入らない');
ev = seasonOf('chu', 3, 'chu_jo', '3000', thr3 - 100, 30); must(eventAvailable(ev) && meetEligible(ev, '3000_3', G.P) && !meetEligible(ev, '1500_1', G.P), 'JO 3年は3年3000m');
ev = seasonOf('chu', 2, 'chu_jo', '1500', thr2 - 100, 30); must(meetEligible(ev, '1500_2', G.P), 'JO 2年は2年1500m');
// JOの実行：タイムレース、全国の代表（47県）
ev = seasonOf('chu', 2, 'chu_jo', '1500', thr2 - 100, 30); G.buin[G.P][11] = G.buin[G.P][12] = G.buin[G.P][13] = 500;
var Mj = meetStart(ev, ['1500_2']), Dj = Mj.D['1500_2']; var n2 = Dj.field.length; must(n2 >= 46 && n2 <= 75, 'JO 2年1500mの出場者数 ' + n2);
must(Dj.plan.length === 1 && Dj.plan[0].tr, 'JO はタイムレース決勝（予選・準決勝なし）');
while (!Dj.done) meetPlayerRound(Mj); var fj = meetFinish(Mj), e2 = fj.events.filter(function (x) { return x.dist === '1500_2'; })[0];
info.jo2 = e2.rows.slice(0, 3).map(function (x) { return x.rank + ':' + x.s; }).join(' ') + ' ... ' + e2.rows[Math.floor(e2.rows.length / 2)].s + ' ... ' + e2.rows[e2.rows.length - 1].s + ' n=' + e2.rows.length;
must(e2.rows.some(function (x) { return x.me; }), 'JO 自分の結果が出る'); must(fj.title.indexOf('ジュニアオリンピック') === 0, 'JO 名前');
var ev1 = seasonOf('chu', 1, 'chu_jo', '1500', thr1 - 100, 30); G.buin.forEach(function (b) { if (b) { b[11] = b[12] = b[13] = 200; } });
var f1 = runMeet(ev1, null), e1 = f1.events.filter(function (x) { return x.dist === '1500_1'; })[0];
var ev3 = seasonOf('chu', 3, 'chu_jo', '3000', thr3 - 100, 30); G.buin.forEach(function (b) { if (b) { b[11] = b[12] = b[13] = 200; } });
var f3 = runMeet(ev3, null), e3 = f3.events.filter(function (x) { return x.dist === '3000_3'; })[0];
info.jo = { w1: e1.rows[0].s, w2: e2.rows[0].s, w3: e3.rows[0].s };
// 国体
var t5 = prefTime('kou', '5000', 1);
ev = seasonOf('kou', 2, 'kou_kokutai', '5000', t5 - 100, 30); must(eventAvailable(ev), '国体 少年A 基準内');
ev = seasonOf('kou', 1, 'kou_kokutai', '5000', t5 - 100, 30); must(!eventAvailable(ev), '国体 少年A 高1は出られない');
ev = seasonOf('kou', 3, 'kou_kokutai', '5000', t5 + 100, 30); must(!eventAvailable(ev), '国体 少年A 基準外');
ev = seasonOf('kou', 3, 'kou_kokutai', '5000', t5 - 100, 30); G.buin[G.P][11] = G.buin[G.P][12] = G.buin[G.P][13] = 500;
// 出場しない（応援）：自分は走らない。チームメイトだけ
var Ms = meetStart(ev, null); var Ds = Ms.D['5000']; must(!Ds.field.some(function (x) { return x.me; }), '国体：出場しない選択'); while (!Ds.done) { meetPrepRound(Ds); meetRunRound(Ms, Ds); }
var Mk = meetStart(ev, ['5000']), Dk = Mk.D['5000']; must(Dk.field.some(function (x) { return x.me; }) && Dk.plan.length === 1, '国体：出場する');
must(Dk.field.length >= 21 && Dk.field.length <= 25, '国体 少年A の出場者数 ' + Dk.field.length);
while (!Dk.done) meetPlayerRound(Mk); var fk = meetFinish(Mk), ek = fk.events[0];
info.kokutaiA = ek.rows.slice(0, 3).map(function (x) { return x.rank + ':' + x.s; }).join(' ') + ' ... ' + ek.rows[ek.rows.length - 1].s;
must(ek.rows.some(function (x) { return x.me; }) && fk.title.indexOf('少年A') >= 0, '国体 結果');
['dai'].forEach(function (ed) {
  var key = ed + '_kokutai', ev2 = seasonOf(ed, 3, key, '5000', 84000, 30);
  must(eventAvailable(ev2), ed + ' 国体 成年 基準内(14:00)'); ev2 = seasonOf(ed, 3, key, '5000', 85000, 30); must(!eventAvailable(ev2), ed + ' 国体 成年 基準外(14:10)');
  ev2 = seasonOf(ed, 3, key, '5000', 84000, 30); var Mn = meetStart(ev2, ['5000']); must(Mn.D['5000'].field.length >= 22, ed + ' 国体 出場者数');
});
// 疲労が持ち越される（大会は疲労・調子を使う）
// --- 旧セーブ移行（ver 9 → 10）
['chu', 'kou', 'dai', 'sha'].forEach(function (ed) {
  newGame('試', '験', '桜ヶ丘中', 13); if (ed !== 'chu') { G.ed = ed; G.sched = buildSchedule(ed); G.entries = {}; }
  var key = { chu: 'chu_jo', kou: 'kou_kokutai', dai: 'dai_kokutai', sha: 'sha_ny' }[ed]; if (ed === 'sha') return; // 社会人編の国体は Round 19 でなくした（tools/round19_test.js で確認）
  var raw = JSON.parse(JSON.stringify(G)); raw.ver = 9; raw.sched = raw.sched.filter(function (e) { return e.key !== key; });
  raw.day = 200; raw.entries = {}; raw.sched.forEach(function (e) { if (dayOrd(e.day) < dayOrd(raw.day)) raw.entries['done' + e.id] = true; });
  var gm = migrateSave(raw); var ev3 = gm.sched.filter(function (e) { return e.key === key; });
  must(gm.ver === 12 && ev3.length === (key === 'chu_jo' ? 3 : 1) && !gm.entries['done' + ev3[0].id], ed + ' 旧セーブ：これからの国体/JOが日程に入る');
  var ids = {}; gm.sched.forEach(function (e) { must(!ids[e.id], ed + ' id重複'); ids[e.id] = 1; });
  must(gm.sched.every(function (e, k) { return k === 0 || gm.sched[k - 1].ord <= e.ord; }), ed + ' 日程が日付順');
  var raw2 = JSON.parse(JSON.stringify(raw)); raw2.day = 320; raw2.entries = {}; raw2.sched.forEach(function (e) { if (dayOrd(e.day) < dayOrd(raw2.day)) raw2.entries['done' + e.id] = true; });
  var g2 = migrateSave(raw2); var ev4 = g2.sched.filter(function (e) { return e.key === key; })[0]; must(g2.entries['done' + ev4.id], ed + ' 旧セーブ：過ぎた大会は済み');
  G = migrateSave(JSON.parse(JSON.stringify(gm))); must(G.sched.filter(function (e) { return e.key === key; }).length === (key === 'chu_jo' ? 3 : 1), ed + ' 二重に足さない');
});
// --- 通しで進む（全編）
newGame('試', '験', '桜ヶ丘中', 13); var g = 0, seen = {};
while (!G.ended && g++ < 40000) { if (G.pendingEdition) proceedEdition(undefined, -1); if (G.nyMsg) G.nyMsg = null; var e = todaysEvent(); if (e) { if (e.kind === 'meet') seen[e.key] = (seen[e.key] || 0) + 1; playRace(e); afterRace(); continue; } trainDay(trainPolicy()); }
must(G.ended, '通しで進む'); info.seen = seen;
return { F: F, info: info };`);
if (out.F.length) { out.F.forEach(m => console.error('FAIL', m)); process.exitCode = 1; }
else console.log('round18_test OK', JSON.stringify(out.info));
