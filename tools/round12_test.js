// 第12ラウンドの検証：成長曲線（早熟/普通/晩成で伸びる時期が違う）
const { srcNew, run, POLICY } = require('./sim_lib');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
const BODY = POLICY + `
var F = [], out = {};
function must(c, m) { if (!c) F.push(m); }
function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
// ---------- A. 曲線の分布（Round 13：タイプは傾向。ピーク時期 P の分布は広く重なる） ----------
var st = {};
[1, 2, 3].forEach(function (typ) {
  var Ps = [], atyp = 0, mx = 0, N = 2000, early = 0, mid = 0, late = 0;
  for (var i = 0; i < N; i++) {
    var c = rollCurve(typ); Ps.push(c.P);
    if (c.pat) atyp++;
    if (c.P < 6) early++; else if (c.P < 10) mid++; else late++;
    for (var t = 0; t < 18; t += 0.1) { var m = curveAt(c, t); if (m > mx) mx = m; }
    must(isFinite(c.k) && c.k > 0.25 && c.k <= 4, 'k 範囲 ' + c.k);
    must(c.dp > c.P - 0.01 && c.dr > 0, 'ピークのあと衰え始める');
  }
  Ps.sort(function (x, y) { return x - y; });
  st[typ] = { atyp: atyp / N, mx: mx, early: early / N, mid: mid / N, late: late / N, p10: Ps[Math.floor(N * 0.1)], p50: Ps[N >> 1], p90: Ps[Math.floor(N * 0.9)] };
});
out.st = st;
must(st[1].p50 < st[2].p50 && st[2].p50 < st[3].p50, 'ピーク時期の中央値 早熟<普通<晩成');
must(st[1].early > 0.5 && st[1].mid > 0.08 && st[1].late > 0.05, '早熟：高校ピークが多いが大学・社会人ピークもいる ' + JSON.stringify(st[1]));
must(st[2].early > 0.05 && st[2].mid > 0.2 && st[2].late > 0.2, '普通：大学・社会人に広く、高校ピークも少し ' + JSON.stringify(st[2]));
must(st[3].late > 0.5 && st[3].mid > 0.1 && st[3].early < 0.12, '晩成：社会人ピークが中心、大学も、高校はまれ ' + JSON.stringify(st[3]));
must(st[1].p90 - st[1].p10 > 3 && st[2].p90 - st[2].p10 > 3 && st[3].p90 - st[3].p10 > 3, 'ピーク時期の分布は広い');
[1, 2, 3].forEach(function (k) { must(st[k].atyp > 0.04 && st[k].atyp < 0.2, '例外型の割合 ' + k); must(st[k].mx <= 6.001, '倍率の上限'); });
// ---------- B. 倍率・衰え ----------
newGame('試', '験', '桜ヶ丘中', 13);
var P = G.buin[G.P];
must(P[74] && P[74].typ === P[65], 'プレイヤーに曲線（タイプ一致）');
var q = G.buin.find(function (b, i) { return b && i !== G.P && b[65]; });
must(q && q[74], '中学の部員にも曲線');
var q0 = G.buin.find(function (b, i) { return b && i !== G.P && !b[65]; });
must(!q0 || curveGain(q0) === 1, '曲線なしは倍率1');
must(G.ver === 11, 'ver 5');
var c1 = assignCurve(P, 1); P[65] = 1; c1.td = 13; c1.dp = 13; c1.dr = 8;
G.year = P[73] + 14; G.day = 100; var s0 = P[11]; ageDecline(P); must(P[11] < s0, '衰え開始後は能力が下がる');
G.year = P[73] + 5; s0 = P[11]; ageDecline(P); must(P[11] === s0, '衰え前は下がらない');
G.year = P[73]; G.day = 91; must(Math.abs(curveGain(P) - curveAt(c1, 0)) < 0.01, 'curveGain は t=0 で曲線の値');
// ---------- C. ヒントは1回ずつ ----------
newGame('試', '験', '桜ヶ丘中', 13); P = G.buin[G.P]; var cc = rollCurve(3); cc.A = 4; cc.k = 1; cc.c = 5; cc.w = 1; cc.f0 = 0.3; cc.h = 0; cc.pat = 0; P[74] = cc; P[65] = 3; G.log = []; G.nyMsg = null;
G.year = P[73] + 5; G.day = 140; // t≈5 で日が7の倍数
growthTick(); var n1 = (G.nyMsg || []).length; growthTick(); must(n1 === 1 && (G.nyMsg || []).length === 1, '急成長ヒントは1回だけ ' + n1);
must(!/[0-9０-９]/.test((G.nyMsg || [])[0].replace(/[（）]/g, '')), 'ヒントに数字を出さない');
// ---------- D. 旧セーブ（ver 4）の移行 ----------
newGame('試', '験', '桜ヶ丘中', 13);
var cnt = 0; for (var g = 0; g < 800; g++) { var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); }
var raw = JSON.parse(JSON.stringify(G)); raw.ver = 5; raw.buin.forEach(function (b) { if (b) b[74] = 0; });
var typedBefore = raw.buin.filter(function (b) { return b && b[65]; }).length;
G = migrateSave(raw);
var typedAfter = G.buin.filter(function (b) { return b && b[65] && b[74]; }).length;
must(G.ver === 11 && typedAfter === typedBefore && typedAfter >= 1, '旧セーブへの曲線の割り当て ' + typedAfter + '/' + typedBefore);
var Pm = G.buin[G.P]; must(Pm[74] && Pm[74].k > 0.3 && Pm[74].k <= 3, '移行後の曲線');
var gg = 0; while (gg++ < 1500) { if (G.pendingEdition) proceedEdition(undefined, -1); if (G.nyMsg) G.nyMsg = null; var e2 = todaysEvent(); if (e2) { playRace(e2); afterRace(); continue; } trainDay(trainPolicy()); }
must(isFinite(G.buin[G.P][11]), '移行後も進行できる');
out.F = F;
return out;
`;
const r = run(srcNew(), BODY, {});
console.log(JSON.stringify(r.st));
if (r.F.length) r.F.forEach(fail);
// ---------- E. 通しプレイ：生涯ベストを出した学年の分布 ----------
const BODY2 = POLICY + `
var out = { 1: [], 2: [], 3: [] };
[1, 2, 3].forEach(function (typ) { for (var rep = 0; rep < __arg; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13); G.pbLab = {}; var b = G.buin[G.P]; b[65] = typ; assignCurve(b, typ);
  var guard = 0;
  while (!G.ended && guard++ < 20000) {
    if (G.pendingEdition) proceedEdition(undefined, -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
  out[typ].push({ y50: G.pbLab['5000'], y15: G.pbLab['1500'], p50: b[34], p15: b[33], fin: b[11] + b[12] + b[13] });
} });
return out;
`;
let src2 = srcNew().replace("function setPB(i, dist, t) {", "function setPB(i, dist, t) { if (i===G.P && t < G.buin[i][PB_IDX[dist][0]]) { var mm=G.buin[G.P]; G.pbLab = G.pbLab || {}; G.pbLab[dist] = (G.year - mm[73]) - (G.day < 91 ? 1 : 0); }");
const r2 = run(src2, BODY2, 100);
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const share = (k, d, lo, hi) => r2[k].filter(x => x[d] != null && x[d] >= lo && x[d] <= hi).length / r2[k].length;
const nm = { 1: '早熟', 2: '普通', 3: '晩成' };
const S = {};
[1, 2, 3].forEach(k => { S[k] = {}; ['y50', 'y15'].forEach(d => { S[k][d] = [share(k, d, 0, 5), share(k, d, 6, 9), share(k, d, 10, 18)]; });
  console.log(nm[k], '5000m PB 高校/大学/社会人', S[k].y50.map(x => Math.round(x * 100) + '%').join('/'), ' 1500m', S[k].y15.map(x => Math.round(x * 100) + '%').join('/'),
    ' 生涯ベスト中央値 5000m', (med(r2[k].map(x => x.p50)) / 100).toFixed(1), 's 1500m', (med(r2[k].map(x => x.p15)) / 100).toFixed(1), 's'); });
if (!(S[1].y50[0] > 0.35 && S[1].y50[0] < 0.65 && S[1].y50[1] > 0.12 && S[1].y50[2] > 0.08)) fail('早熟の5000m PB時期の分布 ' + S[1].y50);
if (!(S[1].y15[0] > 0.35 && S[1].y15[0] < 0.7)) fail('早熟の1500m PB時期の分布 ' + S[1].y15);
if (!(S[2].y50[1] > 0.2 && S[2].y50[2] > 0.2 && S[2].y50[0] > 0.02 && S[2].y50[0] < 0.35)) fail('普通の5000m PB時期の分布 ' + S[2].y50);
if (!(S[3].y50[2] > 0.45 && S[3].y50[1] > 0.1 && S[3].y50[0] < 0.15)) fail('晩成の5000m PB時期の分布 ' + S[3].y50);
if (!(S[1].y50[0] > S[2].y50[0] && S[2].y50[0] > S[3].y50[0] && S[3].y50[2] > S[1].y50[2])) fail('タイプによる傾向の順序');
const cb = [1, 2, 3].map(k => med(r2[k].map(x => x.p50)));
if (!(Math.max(...cb) / Math.min(...cb) < 1.03)) fail('タイプ間の生涯ベストが大きく違わない ' + cb);
if (!(cb[2] <= Math.min(cb[0], cb[1]) + 300)) fail('晩成の生涯ベストが他より大きく劣らない ' + cb);
if (!process.exitCode) console.log('round12_test OK');
