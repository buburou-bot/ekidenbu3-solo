// 第12ラウンドの検証：成長曲線（早熟/普通/晩成で伸びる時期が違う）
const { srcNew, run, POLICY } = require('./sim_lib');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
const BODY = POLICY + `
var F = [], out = {};
function must(c, m) { if (!c) F.push(m); }
function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
// ---------- A. 曲線の分布 ----------
var st = {};
[1, 2, 3].forEach(function (typ) {
  var cm = [], pk = [], integ = [], atyp = 0, stopN = 0, mx = 0, early = [], mid = [], N = 1500, bloomLate = 0;
  for (var i = 0; i < N; i++) {
    var c = rollCurve(typ), tot = 0, wt = 0, best = 0, bt = 0, e = 0, m2 = 0;
    for (var t = 0; t < 18; t += 0.1) { var m = curveAt(c, t); tot += m * 0.1; wt += m * t * 0.1; if (m > best) { best = m; bt = t; } if (t < 3) e += m * 0.1; else if (t < 6) m2 += m * 0.1; if (m > mx) mx = m; }
    cm.push(wt / tot); pk.push(bt); integ.push(tot / 18); early.push(e / 3); mid.push(m2 / 3);
    if (c.pat) atyp++; if (c.s < 90) stopN++;
    must(isFinite(c.k) && c.k > 0.25 && c.k <= 3, 'k 範囲 ' + c.k);
  }
  pk.sort(function (a, b) { return a - b; });
  st[typ] = { com: mean(cm), integ: mean(integ), atyp: atyp / N, stop: stopN / N, mx: mx, early: mean(early), mid: mean(mid), p10: pk[Math.floor(N * 0.1)], p50: pk[N >> 1], p90: pk[Math.floor(N * 0.9)] };
});
out.st = st;
must(st[1].com < st[2].com - 1.5 && st[2].com < st[3].com - 1.5, '重心の順序 早熟<普通<晩成');
must(st[1].p50 >= 2 && st[1].p50 <= 6, '早熟の山 中3〜高3（t=' + st[1].p50 + '）');
must(st[2].p50 >= 5 && st[2].p50 <= 10, '普通の山');
must(st[3].p50 >= 8.5 && st[3].p50 <= 15, '晩成の山 大3〜社');
must(st[3].early < 0.75 * st[1].early, '晩成は中学で伸びが遅い');
[1, 2, 3].forEach(function (k) { must(Math.abs(st[k].integ - {1: 1.0, 2: 1.0, 3: 1.04}[k]) < 0.1, 'タイプ別の倍率の合計 ' + k + ' ' + st[k].integ);
  must(st[k].atyp > 0.04 && st[k].atyp < 0.2, '例外型の割合 ' + k); must(st[k].mx <= 5.001, '倍率の上限'); });
must(st[1].stop > 0.5 && st[3].stop < 0.1, '頭打ちは早熟に多い');
var avgEarly = (st[1].early + st[2].early + st[3].early) / 3, avgMid = (st[1].mid + st[2].mid + st[3].mid) / 3;
must(avgEarly > 0.85 && avgEarly < 1.25 && avgMid > 0.85 && avgMid < 1.8, '中学の平均倍率はほぼ1・高校は少し高め（上限に近づくほど伸びが鈍るので実際の差は小さい） ' + avgEarly + ' ' + avgMid);
// ---------- B. 倍率・衰え ----------
newGame('試', '験', '桜ヶ丘中', 13);
var P = G.buin[G.P];
must(P[74] && P[74].typ === P[65], 'プレイヤーに曲線（タイプ一致）');
var q = G.buin.find(function (b, i) { return b && i !== G.P && b[65]; });
must(q && q[74], '中学の部員にも曲線');
var q0 = G.buin.find(function (b, i) { return b && i !== G.P && !b[65]; });
must(!q0 || curveGain(q0) === 1, '曲線なしは倍率1');
must(G.ver === 5, 'ver 5');
var c1 = rollCurve(1); P[74] = c1; P[65] = 1; c1.td = 13; c1.dr = 8;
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
var raw = JSON.parse(JSON.stringify(G)); raw.ver = 4; raw.buin.forEach(function (b) { if (b) b[74] = 0; });
var typedBefore = raw.buin.filter(function (b) { return b && b[65]; }).length;
G = migrateSave(raw);
var typedAfter = G.buin.filter(function (b) { return b && b[65] && b[74]; }).length;
must(G.ver === 5 && typedAfter === typedBefore && typedAfter >= 1, '旧セーブへの曲線の割り当て ' + typedAfter + '/' + typedBefore);
var Pm = G.buin[G.P]; must(Pm[74] && Pm[74].k > 0.3 && Pm[74].k <= 3, '移行後の曲線');
var gg = 0; while (gg++ < 1500) { if (G.pendingEdition) proceedEdition(undefined, -1); if (G.nyMsg) G.nyMsg = null; var e2 = todaysEvent(); if (e2) { playRace(e2); afterRace(); continue; } trainDay(trainPolicy()); }
must(isFinite(G.buin[G.P][11]), '移行後も進行できる');
out.F = F;
return out;
`;
const r = run(srcNew(), BODY, {});
console.log(JSON.stringify(r.st));
if (r.F.length) r.F.forEach(fail);
// ---------- E. 通しプレイ：早熟は前倒し、晩成は後ろ倒しで伸びる ----------
const BODY2 = POLICY + `
var out = { 1: [], 2: [], 3: [] };
[1, 2, 3].forEach(function (typ) { for (var rep = 0; rep < __arg; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13); var b = G.buin[G.P]; b[65] = typ; assignCurve(b, typ);
  var s0 = b[11] + b[12] + b[13], sAt6 = 0, last = -1, guard = 0;
  while (!G.ended && guard++ < 20000) {
    if (G.day === 90 && G.year !== last) { last = G.year; if (G.year - b[73] === 6) sAt6 = b[11] + b[12] + b[13]; }
    if (G.pendingEdition) proceedEdition(undefined, -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
  var s1 = b[11] + b[12] + b[13];
  out[typ].push({ early: (sAt6 - s0) / (s1 - s0), fin: s1 });
} });
return out;
`;
const r2 = run(srcNew(), BODY2, 12);
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const sh = [1, 2, 3].map(k => med(r2[k].map(x => x.early))), fin = [1, 2, 3].map(k => med(r2[k].map(x => x.fin)));
console.log('大学入学時点で到達済みの割合(中央値) 早熟/普通/晩成:', sh.map(x => x.toFixed(2)).join(' / '), ' 最終能力合計:', fin.map(x => x.toFixed(0)).join(' / '));
if (!(sh[0] > sh[1] && sh[1] > sh[2] && sh[0] - sh[2] > 0.2)) fail('到達割合の順序 ' + sh);
if (!(Math.max(...fin) / Math.min(...fin) < 1.09)) fail('最終能力が近い ' + fin);
if (!process.exitCode) console.log('round12_test OK');
