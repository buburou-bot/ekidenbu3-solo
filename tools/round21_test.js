// Round 21: 大会の種目別日程・1年1500m・衰え・クロカン距離
const { srcNew, run, POLICY } = require('./sim_lib');
const out = run(srcNew(), POLICY + `
var F = [], info = {}; function must(c, m) { if (!c) F.push(m); }
['chu','kou','dai','sha'].forEach(function (ed) {
  var s = buildSchedule(ed), days = {};
  s.forEach(function (e) {
    if (e.kind === 'announce') return;
    must(!days[e.day], ed + ' 同じ日に予定が重なる ' + e.day);
    days[e.day] = 1;
    if (e.kind === 'kiroku') must(kirokuDists(e).length >= 1, ed + ' 記録会');
    if (e.kind === 'meet' && MEET[e.key].dists.length > 1) must(!!e.dist && MEET[e.key].dists.indexOf(e.dist) >= 0, ed + ' 大会が種目日に分かれていない ' + e.key);
  });
  var k2 = s.filter(function (e) { return e.kind === 'kiroku' && kirokuDists(e).length === 2; });
  must(k2.length > 0, ed + ' 記録会の同日2種目が残る');
});
must(buildSchedule('chu').filter(function (e) { return e.key === 'chu_tsushin'; }).map(function (e) { return e.dist; }).join() === '800,1500,3000,1500_1', '県通信は種目ごとに4日');
must(ROAD.chu_xc.km === 3 && ROAD.kou_xc.km === 10 && ROAD.dai_xc.km === 21.0975 && ROAD.dai_xc.type === 'half', 'クロカン距離');
must(ROAD.chu_xc.prefLevel && ROAD.kou_xc.prefLevel && !ROAD.dai_xc.prefLevel, '中高クロカンは県レベル、大学は原作の大学大会');
must(!buildSchedule('sha').some(function (e) { return e.kind === 'road' && ROAD[e.key].type === 'xc'; }), '社会人編にクロカンはない');

newGame('試', '験', '桜ヶ丘中', 13);
G.buin.forEach(function (b) { if (b) b[7]++; });
var keep = [];
for (var i = 1; i <= G.N; i++) { var b = G.buin[i]; if (i === G.P || b[7] <= 3) keep.push(b); }
while (keep.length < 11) keep.push(makeMember('chu', 1, G.teamBoost));
setRoster(keep); G.year = 2; G.meetUsed = {};
var start = {};
for (i = 1; i <= G.N; i++) if (i !== G.P && G.buin[i][7] === 1 && G.buin[i][18] < 120) start[G.buin[i][0]] = 1;
G.sched.filter(function (e) { return e.key === 'chu_tsushin'; }).forEach(function (ev) {
  var pick = ev.dist === '1500_1' ? null : (meetPlayerCanEnter(ev, ev.dist) ? ev.dist : null);
  runMeet(ev, pick);
});
var bag = G.meetUsed[G.year + ':chu_tsushin'] || {};
var entered = Object.keys(start).filter(function (uid) { return (bag[uid] || []).indexOf('1500_1') >= 0; }).length;
must(entered === Math.min(3, Object.keys(start).length), '1年生の部員が1年1500mに出る ' + entered + '/' + Object.keys(start).length);
info.g1 = entered + '/' + Object.keys(start).length;

newGame('衰', '退', '桜ヶ丘中', 13);
var c = G.buin[G.P][74];
must(c.dr >= 38 && c.dr <= 48, '新しい衰えの速さ ' + c.dr);
must(declineRateOf({ dr: 90 }) < 45 && declineRateOf({ dr: 40 }) === 40, '旧セーブの衰えもゆるめる');
var b = G.buin[G.P]; b[11] = b[12] = b[13] = 400; b[73] = G.year - 8; c.dp = 1; c.dr = 42;
var before = b[11], t0 = curveYears(b);
must(t0 > c.dp, '衰えの計測時点 ' + t0);
for (var d = 0; d < 365; d++) { ageDecline(b); G.day++; if (G.day === 366) { G.day = 1; G.year++; } }
info.drop1y = +(before - b[11]).toFixed(2);
must(before - b[11] > 8 && before - b[11] < 40, '1年の衰えが急すぎない ' + (before - b[11]));

newGame('走', '者', '桜ヶ丘中', 13);
var p = G.buin[G.P]; p[11] = p[12] = p[13] = 200; p[21] = 0; p[25] = 6; p[26] = 6;
function tOf(k) { var r = ROAD[k], sc = r.type === 'xc' ? r.km / 8 : 1; return roadOurTime(G.P, r, sc, true); }
info.xc = { chu: tOf('chu_xc'), kou: tOf('kou_xc'), dai: tOf('dai_xc') };
must(tOf('kou_xc') > tOf('chu_xc') && tOf('dai_xc') > tOf('kou_xc'), '距離が延びるとタイムも延びる');
must(Math.abs(tOf('dai_xc') - tOf('dai_half')) < 2, '大学クロカンはハーフの式');

var raw = JSON.parse(JSON.stringify(G)); raw.ver = 11;
raw.sched = [{ day: 157, kind: 'meet', key: 'chu_chiku', ord: 66, id: 0 }];
raw.day = 100; raw.entries = {};
var mig = migrateSave(raw);
must(mig.ver === 12 && mig.sched.filter(function (e) { return e.key === 'chu_chiku'; }).length === 3, '旧セーブの大会を種目日に分ける');
return { F: F, info: info };
`);
if (out.F.length) { out.F.forEach(m => console.error('FAIL', m)); process.exitCode = 1; }
else console.log('round21_test OK', JSON.stringify(out.info));
