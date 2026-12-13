// Round 16: 中学の強さ（ランダム）とチームメイトの強さ、新入部員、セーブ ver 8
const { srcNew, run, POLICY } = require('./sim_lib');
const out = run(srcNew(), POLICY + `
var F = []; function must(c, m) { if (!c) F.push(m); }
var cnt = { weak: 0, mid: 0, strong: 0, elite: 0 };
for (var i = 0; i < 4000; i++) cnt[rollChuTier()]++;
must(cnt.mid > cnt.strong && cnt.strong > cnt.weak && cnt.weak > cnt.elite && cnt.elite > 200 && cnt.elite < 600 && cnt.mid > 1500, '強さの割合 ' + JSON.stringify(cnt));
function mateStat(tier) { CHU_TIER_FORCE = tier; var s = []; for (var r = 0; r < 30; r++) { newGame('試', '験', '桜ヶ丘中', 13); for (var q = 1; q <= G.N; q++) if (q !== G.P) { var b = G.buin[q]; s.push((b[11] + b[12] + b[13]) / 3 + (b[74].mo || 0)); } } CHU_TIER_FORCE = null; s.sort(function (a, c) { return a - c; }); return s[Math.floor(s.length / 2)]; }
var ms = ['weak', 'mid', 'strong', 'elite'].map(mateStat);
must(ms[0] < ms[1] && ms[1] < ms[2] && ms[2] < ms[3], '強い中学ほどチームメイトが強い ' + ms.map(Math.round));
['weak', 'mid', 'strong', 'elite'].forEach(function (tier) {
  CHU_TIER_FORCE = tier; newGame('試', '験', '桜ヶ丘中', 13);
  must(G.chuTier === tier && G.teamBoost === CHU_TIER[tier].boost && G.env === TIER_ENV[tier], tier + ' の boost/env');
  must(G.ver === 11, 'ver 9');
  must(/中学/.test(chuTierBlurb(tier)) && !/[0-9]/.test(chuTierBlurb(tier)), '説明に数字がない');
  // 翌年度の新入部員も同じ強さ
  var g = 0; while (G.year === 1 || G.day !== 91) { if (G.pendingEdition) break; if (G.nyMsg) G.nyMsg = null; var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); if (g++ > 800) break; }
  var fresh = G.buin.filter(function (b, i) { return b && i !== G.P && b[7] === 1; });
  must(fresh.length >= 3 && G.teamBoost === CHU_TIER[tier].boost, '新入部員');
});
CHU_TIER_FORCE = null;
// 新入部員の強さ：名門の新1年生は弱小より強い
function freshStat(tier) { CHU_TIER_FORCE = tier; var s = []; for (var r = 0; r < 20; r++) { newGame('試', '験', '桜ヶ丘中', 13); var g = 0; while (!(G.year === 2 && G.day === 91) && g++ < 800) { if (G.nyMsg) G.nyMsg = null; var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); } G.buin.forEach(function (b, i) { if (b && i !== G.P && b[7] === 1) s.push((b[11] + b[12] + b[13]) / 3 + (b[74].mo || 0)); }); } CHU_TIER_FORCE = null; s.sort(function (a, c) { return a - c; }); return s[Math.floor(s.length / 2)]; }
var fw = freshStat('weak'), fe = freshStat('elite');
must(fe > fw + 150, '新1年生も学校の強さに従う ' + Math.round(fw) + ' / ' + Math.round(fe));
// 旧セーブ（ver 7）は中堅
newGame('試', '験', '桜ヶ丘中', 13); var raw = JSON.parse(JSON.stringify(G)); raw.ver = 7; delete raw.chuTier;
var before = raw.buin.map(function (b) { return b ? b[11] : 0; }).join();
G = migrateSave(raw);
must(G.ver === 11 && G.chuTier === 'mid' && G.buin.map(function (b) { return b ? b[11] : 0; }).join() === before, '旧セーブは中堅、能力は変えない');
return { F: F, cnt: cnt, ms: ms.map(Math.round) };`);
if (out.F.length) { out.F.forEach(m => console.error('FAIL', m)); process.exitCode = 1; } else console.log('round16_test OK', JSON.stringify(out.cnt), out.ms);
