// Round 14: 学年補正の廃止（原作の式のまま）・マイナスから始まる能力・G未満は評価なし・セーブ ver 7
const { srcNew, run, POLICY } = require('./sim_lib');
const out = run(srcNew(), POLICY + `
var F = []; function must(c, m) { if (!c) F.push(m); }
function ordGame() { do { newGame('試', '験', '桜ヶ丘中', 13); } while (Math.abs(G.buin[G.P][74].tal) > 0.4); } // Round 19: 素質が平均的な選手で確かめる
must(typeof gradeFactor === 'undefined' && typeof gfAt === 'undefined', '学年補正の関数がない');
must(!ED.chu.gf && !ED.kou.gf, 'ED に gf がない');
// 評価：マイナスは空、0〜はG、原作の段階はそのまま
must(hyokaOf(-1) === '' && hyokaOf(-500) === '' && hyokaOf(0) === 'G' && hyokaOf(109) === 'G' && hyokaOf(111) !== 'G' && hyokaOf(50) === 'G', '評価の境目 ' + [hyokaOf(-1), hyokaOf(0), hyokaOf(111), hyokaOf(50)]);
// 中1の開始：能力はマイナス、タイムは原作の式そのまま
ordGame(); var P = G.buin[G.P];
must(P[11] < -500 && P[12] < -500 && P[13] < -500, '中1の能力はマイナスから ' + [P[11], P[12], P[13]].map(Math.round));
var kh = karihiroOf(P, false);
must(trackTime(G.P, '1500', false, true) === trackBase('1500', P[11] - kh, P[12] - kh, P[13] - kh, P[11]), 'トラックは原作の式のまま（倍率なし）');
var t15 = trackBase('1500', P[11], P[12], P[13], P[11]); must(t15 > 28500 && t15 < 31500, '中1の1500mは5分前後 ' + trackire(t15));
var mates = G.buin.filter(function (b, i) { return b && i !== G.P; });
must(mates.every(function (b) { return b[74] && b[74].mo != null; }) && mates.filter(function (b) { return b[11] < 0; }).length >= mates.length * 0.8, '中学のチームメイトもマイナスから（素質の高い部員は例外）');
// 成熟で毎日少しずつ戻る（タイムの式はそのまま）
var s0 = P[11], mo0 = P[74].mo; G.year = P[73] + 1; G.day = 200; matTick(P);
must(P[11] > s0 && Math.abs((P[11] - s0) - (mo0 - P[74].mo)) < 1e-6, '成熟の分だけ能力が上がる');
G.year = P[73] + 12; matTick(P); must(P[74].mo === 0, '成熟しきると差し引きは0');
// 大学・社会人のチームメイトは差し引きなし
startEdition('dai', P, 'x', 0); var dm = G.buin.filter(function (b, i) { return b && i !== G.P; });
must(dm.every(function (b) { return b[11] >= 0 && !b[74]; }), '大学のチームメイトは従来どおり');
// 旧セーブ（ver 6・中2）の移行：旧の学年補正込みのタイムとほぼ同じところから
ordGame(); G.year = 2; G.day = 200; var raw = JSON.parse(JSON.stringify(G)); raw.ver = 6;
var rp = raw.buin[raw.P]; for (var k = 11; k <= 13; k++) rp[k] = 120; delete rp[74].mo; delete rp[74].D0; delete rp[74].ms;
raw.buin.forEach(function (b) { if (b && b[74] && b !== rp) { var m = b[74].mo || 0; for (var k = 11; k <= 13; k++) b[k] += m; delete b[74].mo; delete b[74].D0; } });
var oldT = trackBase('1500', 120, 120, 120, 120) * 1.17 * 1.0; // 旧 中2 の学年補正 ≒1.17
G = migrateSave(raw); var mp = G.buin[G.P];
var newT = trackBase('1500', mp[11], mp[12], mp[13], mp[11]);
must(G.ver === 11 && mp[74].mo > 0 && mp[11] < 120, '移行で差し引きがつく');
must(Math.abs(newT / oldT - 1) < 0.06, '移行前後でタイムが大きく変わらない ' + trackire(Math.round(oldT)) + ' → ' + trackire(newT));
var mo1 = mp[74].mo; G = migrateSave(G); must(G.buin[G.P][74].mo === mo1, '移行は1回だけ');
// 通しで進めても数値が壊れない
var g = 0; while (!G.ended && g++ < 3000) { if (G.pendingEdition) proceedEdition(undefined, -1); if (G.nyMsg) G.nyMsg = null; var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); }
must(G.buin.every(function (b) { return !b || (isFinite(b[11]) && isFinite(b[12]) && isFinite(b[13]) && b[33] > 0); }), '通しで数値が壊れない');
return F;`);
if (out.length) { out.forEach(m => console.error('FAIL', m)); process.exitCode = 1; } else console.log('round14_test OK');
