// Round 17: 練習の強度 1〜8。旧の 1〜4 ＝ 新の 5〜8（式も結果も同じ）、新しい 1〜4 は軽い
const { srcNew, run, POLICY, FILES } = require('./sim_lib');
const cp = require('child_process');
function srcOld(rev) { return FILES.map(f => cp.execSync('git show ' + rev + ':src/' + f, { cwd: __dirname + '/..', maxBuffer: 1 << 28 }).toString('utf8')).join('\n'); }
const OLD_REV = '5edf51a';
const SETUP = `
var seed = 12345; function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
function trial(cfg, doRun) {
  R = rnd; seed = cfg.seed; newGame('試', '験', '桜ヶ丘中', 13); G.growMult = 1;
  var b = G.buin[G.P]; b[74] = 0; for (var k = 11; k <= 13; k++) { b[k] = cfg.stat; b[k + 3] = 500; } b[18] = cfg.inj; b[21] = cfg.fat; b[22] = 0; b[57] = cfg.last; b[58] = cfg.cnt;
  var out = [];
  for (var d = 0; d < 6; d++) { seed = cfg.seed + d * 77; doRun(G.P, cfg); out.push([b[11], b[12], b[13], b[14], b[15], b[16], b[18], b[19], b[21], (typeof rebType === 'function' ? (b[57] === 99 ? 21 : b[57] ? rebType(b[57]) * 4 + rebLv(b[57]) - 4 : 0) : b[57]), b[58], mahiro, berut]); }
  return JSON.stringify(out);
}`;
const oldRun = run(srcOld(OLD_REV).replace(/var R = Math.random;/, 'var R = Math.random;'), SETUP + `
return function (cfgs) { return cfgs.map(function (c) { return trial(c, function (i, c) { var r = c.type * 4 + c.lv; itigun(i, r); if (c.extra) extraFatigue(i, r, 1); rezohantei(i, r); kegahantei(i); }); }); };`, 0);
const newRun = run(srcNew(), SETUP + `
return function (cfgs) { return cfgs.map(function (c) { return trial(c, function (i, c) { var r = c.type * 8 + c.lv + 4; itigun(i, r); if (c.extra) extraFatigue(i, r, 1); rezohantei(i, r); kegahantei(i); }); }); };`, 0);
const cfgs = [];
let n = 0;
for (const type of [0, 1, 2]) for (const lv of [1, 2, 3, 4]) for (const stat of [-600, -100, 0, 60, 150, 280, 450]) for (const extra of [0, 1]) cfgs.push({ type, lv, stat, extra, inj: [30, 100][n % 2], fat: [0, 25, 60][n % 3], last: [0, 3, 7, 99][n++ % 4] === 99 ? 21 : 0, cnt: 4, seed: 1000 + n });
// 旧の「直前の練習」は 0/旧メニュー番号、新は 0/新メニュー番号。ここでは 0 と「別メニュー（旧13→新99）」で比べる
const oldOut = oldRun(cfgs.map(c => Object.assign({}, c)));
const newOut = newRun(cfgs.map(c => Object.assign({}, c, { last: c.last === 21 ? 99 : 0 })));
let bad = 0;
for (let i = 0; i < cfgs.length; i++) if (oldOut[i] !== newOut[i]) { if (bad++ < 3) console.error('FAIL 旧と新で結果が違う', JSON.stringify(cfgs[i]), '\n  旧', oldOut[i].slice(0, 200), '\n  新', newOut[i].slice(0, 200)); }
if (bad) process.exitCode = 1;
const out = run(srcNew(), POLICY + `
var F = []; function must(c, m) { if (!c) F.push(m); }
// 強度の番号
for (var t = 0; t < 3; t++) for (var l = 1; l <= 8; l++) { var r = t * 8 + l; must(rebType(r) === t && rebLv(r) === l, 'reb ' + r); }
must(menurot.length === 25 && menurot[1] === 'スピ１' && menurot[8] === 'スピ８' && menurot[24] === '精神８', '名前');
must(oldRebToNew(1) === 5 && oldRebToNew(4) === 8 && oldRebToNew(5) === 13 && oldRebToNew(12) === 24, '旧→新の読み替え');
// 軽い強度は疲労も伸びも少なく、段階的（中1の能力で）
newGame('試', '験', '桜ヶ丘中', 13); G.growMult = 1; var P = G.buin[G.P]; P[74] = 0;
var rows = [];
for (var lv = 1; lv <= 8; lv++) { var f = 0, g = 0, N = 300; for (var q = 0; q < N; q++) { P[11] = P[12] = P[13] = -580; P[18] = 30; P[21] = 0; P[57] = 0; P[58] = 0; itigun(G.P, lv); f += P[21]; g += P[11] + 580; } rows.push([lv, f / N, g / N]); }
for (var i = 1; i < 8; i++) must(rows[i][1] > rows[i - 1][1], '強度が上がるほど疲労が増える ' + JSON.stringify(rows));
must(rows[0][2] < rows[1][2] && rows[1][2] < rows[2][2] * 0.99 + 0.01 && rows[0][2] < rows[4][2] * 0.7, '低い強度ほど伸びが小さい（伸びは差60で頭打ち） ' + JSON.stringify(rows));
must(rows[0][1] <= 3 && rows[1][1] <= 6 && rows[4][1] > 20, '中1：強度1〜2は疲労が小さく、強度5（旧1）は大きい ' + JSON.stringify(rows));
// コーチの強度：能力 −20 以上は旧と同じ（+4）、低い選手は新しい軽い強度
for (var s = -20; s < 700; s += 7) must(autoLevel(s) === Math.max(1, Math.min(4, Math.floor((s + 20) / 100) + 1)) + 4, 'autoLevel ' + s);
must(autoLevel(-600) <= 2 && autoLevel(-400) >= 3 && autoLevel(-400) <= 3 && autoLevel(-100) === 4, 'autoLevel 低い能力 ' + [autoLevel(-600), autoLevel(-400), autoLevel(-100)]);
// 大学・社会人の部員は変わらない（能力が高い）
// 旧セーブの読み替え
newGame('試', '験', '桜ヶ丘中', 13); var raw = JSON.parse(JSON.stringify(G)); raw.ver = 8;
raw.kihon[26] = 1; raw.kihon[27] = 5; raw.kihon[28] = 9; raw.kihon[29] = 2; raw.kihon[30] = 12; raw.buin[2][57] = 3; raw.buin[3][57] = 21; raw.buin[4][57] = 0;
G = migrateSave(raw);
must(G.ver === 11 && G.kihon.slice(26, 31).join() === '5,13,21,6,24', 'ローテの読み替え ' + G.kihon.slice(26, 31));
must(G.buin[2][57] === 7 && G.buin[3][57] === 99 && G.buin[4][57] === 0, '直前の練習の読み替え');
G = migrateSave(G); must(G.kihon.slice(26, 31).join() === '5,13,21,6,24', '二重に読み替えない');
// 新規ゲームのローテ初期値は軽い強度
newGame('試', '験', '桜ヶ丘中', 13); must(G.kihon.slice(26, 31).every(function (v) { return v >= 1 && v <= 24 && rebLv(v) <= 2; }), 'ローテ初期値 ' + G.kihon.slice(26, 31));
// 通しで進む
var g = 0; while (!G.ended && g++ < 20000) { if (G.pendingEdition) proceedEdition(undefined, -1); if (G.nyMsg) G.nyMsg = null; var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); }
must(G.ended && G.buin.every(function (b) { return !b || isFinite(b[11] + b[21]); }), '通しで進む');
return { F: F, rows: rows };`);
if (out.F.length) { out.F.forEach(m => console.error('FAIL', m)); process.exitCode = 1; }
if (!process.exitCode) console.log('round17_test OK  強度ごと（中1 能力-580・1日・平均）[強度, 疲労, 伸び] ' + out.rows.map(r => '[' + r[0] + ', ' + r[1].toFixed(1) + ', ' + r[2].toFixed(2) + ']').join(' '));
