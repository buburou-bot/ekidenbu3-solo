// 第10ラウンドの検証：種目の整理・進路（スカウトと選択）・成長の滑らかさ・県内の学校名・記録会の2種目日
const { srcNew, srcOld, run, POLICY } = require('./sim_lib');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
const BODY = POLICY + `
var F = [];
function must(c, m) { if (!c) F.push(m); }
var log = [];
// ---------- A. 種目の整理 ----------
var ALLOW = { chu: ['800', '1500', '3000'], kou: ['800', '1500', '5000'] };
var kdays = {};
['chu', 'kou', 'dai', 'sha'].forEach(function (ed) {
  var s = buildSchedule(ed), ds = {}, days = 0, evs = 0, meetD = {};
  s.forEach(function (e) {
    if (e.kind === 'kiroku') { days++; kirokuDists(e).forEach(function (d) { ds[d] = 1; evs++; }); must(kirokuDists(e).length <= 2, ed + ' 記録会は1日2種目まで'); }
    if (e.kind === 'meet' && !MEET[e.key].world && !MEET[e.key].jnc) MEET[e.key].dists.forEach(function (d) { meetD[d] = 1; });
  });
  kdays[ed] = [days, evs];
  if (ed === 'chu' || ed === 'kou') {
    Object.keys(ds).concat(Object.keys(meetD)).forEach(function (d) { must(ALLOW[ed].indexOf(d) >= 0, ed + ' に不要な種目 ' + d); });
    must(Object.keys(ds).sort().join() === ALLOW[ed].slice().sort().join(), ed + ' の記録会種目 ' + Object.keys(ds));
  } else must(ds['10000'] && ds['half'] && ds['5000'], ed + ' の記録会に10000/ハーフがある');
  must(s.some(function (e) { return e.kind === 'kiroku' && kirokuDists(e).length === 2 && eventLabel(e).indexOf('＋') > 0; }), ed + ' に2種目日がある');
  must(days < evs, ed + ' 記録会日数が種目数より少ない');
});
log.push('記録会の日数/のべ種目数 ' + JSON.stringify(kdays));
// 通しプレイ：中学・高校の戦績に10000m・ハーフがない（PBも更新されない）
var prefHist = 0;
newGame('試', '験', '桜ヶ丘中', 13);
var guard = 0, did = 0;
while (!G.ended && guard++ < 20000) {
  if (G.pendingEdition) { if (G.ed === 'kou') break; proceedEdition(undefined, -1); }
  var e = todaysEvent();
  if (e) { playRace(e); did++; afterRace(); continue; }
  trainDay(trainPolicy());
}
G.hist.forEach(function (h) { if (h.ed === 'chu' || h.ed === 'kou') { prefHist++; must(!/10000|ハーフ|5000m/.test(h.name) || (h.ed === 'kou' && /5000m/.test(h.name) && !/10000/.test(h.name)), '中高の戦績に不要種目: ' + h.ed + ' ' + h.name); } });
must(prefHist > 20, '戦績が記録されている');
var b0 = G.buin[G.P];
must(b0[35] >= 599999 && b0[36] >= 35999, '中高で10000m/ハーフのPBが付いていない');
must(G.hist.some(function (h) { return h.ed === 'chu' && /3000m/.test(h.name); }), '中学に3000mがある');
must(!G.hist.some(function (h) { return h.ed === 'chu' && /5000m/.test(h.name); }), '中学に5000mがない');
log.push('中高の通しプレイ ' + did + ' 大会、戦績 ' + prefHist + ' 件');

// ---------- B. 学年補正はなめらか（日ごとの変化が小さい） ----------
var maxStep = 0;
(function () {
  var t = [];
  ['chu', 'kou'].forEach(function (ed) {
    newGame('a', 'b', 'x', 13); if (ed === 'kou') startEdition('kou', G.buin[G.P], 'x', 0);
    for (var g = 1; g <= 3; g++) for (var d = 0; d < 365; d++) { G.buin[G.P][7] = g; G.day = (91 + d) > 365 ? 91 + d - 365 : 91 + d; t.push([ed, gradeFactor(G.P)]); }
  });
  for (var k = 1; k < t.length; k++) if (t[k][0] === t[k - 1][0]) maxStep = Math.max(maxStep, Math.abs(t[k][1] - t[k - 1][1]));
})();
must(maxStep < 0.001, '学年補正の1日あたりの最大変化 ' + maxStep);
// 中3→高1 の境目（別の編のあいだ）も連続
newGame('a', 'b', 'x', 13); var pp = G.buin[G.P]; pp[7] = 3; G.day = 90; var gEnd = gradeFactor(G.P);
startEdition('kou', pp, 'x', 0); G.day = 91; var gStart = gradeFactor(G.P);
must(Math.abs(gEnd - gStart) < 0.002, '中3→高1 の学年補正が連続 ' + gEnd + ' → ' + gStart);
log.push('学年補正の最大日次変化 ' + maxStep.toFixed(5) + '、中3→高1 ' + gEnd.toFixed(4) + '→' + gStart.toFixed(4));

// ---------- C. 県内の学校名 ----------
function allowedSet(p, ed) {
  var s = {};
  if (ed === 'chu') { SCHOOLDATA[p].chu.forEach(function (x) { s[x] = 1; }); SCHOOLDATA[p].cities.forEach(function (c) { ['中', '第一中', '第二中', '東中', '西中', '南中', '北中'].forEach(function (x) { s[c + x] = 1; }); }); }
  else { hsNameCands(p).forEach(function (x) { s[x] = 1; }); s[fuzzSchool(PREFDATA[p].ekiHteam) + '高'] = 1; }
  return s;
}
var bad = [], checked = 0, natPrefs = {};
for (var p = 1; p <= 47; p++) {
  ['chu', 'kou'].forEach(function (ed) {
    newGame('a', 'b', 'x', p); if (ed === 'kou') startEdition('kou', G.buin[G.P], 'x', 0);
    var al = allowedSet(p, ed), sc = buildSchedule(ed);
    sc.forEach(function (e) {
      if (e.kind === 'meet') {
        var m = MEET[e.key]; if (!m.prefLevel && !/ken|tsushin|chiku/.test(e.key)) return;
        if (m.national) return;
        var M = meetStart(e, [m.dists[0]]);
        Object.keys(M.D).forEach(function (d) { M.D[d].field.forEach(function (f) { if (f.me || f.team === G.teamName) return; checked++; if (!al[f.team]) bad.push(p + ' ' + e.key + ' ' + f.team); }); });
      } else if (e.kind === 'ekiden' && !ekidenSpec(e.key).national) {
        ekidenSetup(e);
        EK.teams.forEach(function (t, s) { if (!t || t.ours) return; checked++; if (!al[t.name]) bad.push(p + ' ' + e.key + ' ' + t.name); });
      }
    });
    if (ed === 'kou') { // 全国は各県から集まる
      var nn = natSchoolNames('kou', 16, p); var ok = 0; nn.forEach(function (x) { for (var q = 1; q <= 47; q++) if (allowedSet(q, 'kou')[x]) { natPrefs[q] = 1; break; } });
    }
  });
}
must(bad.length === 0, '県大会に他県の校名 ' + bad.slice(0, 5).join(' / '));
must(Object.keys(natPrefs).length > 30, '全国大会は各県の学校が集まる');
log.push('県内大会の相手校名 ' + checked + ' 件を47都道府県×中高で確認（他県の名前 ' + bad.length + ' 件）、全国は ' + Object.keys(natPrefs).length + ' 県から');

// ---------- D. 進路（スカウトと選択） ----------
function atGrad(ed, pts, pbMul, per, typ) { // ed の卒業時点を作る
  newGame('卒', '業', '桜ヶ丘中', 13);
  var pl = G.buin[G.P];
  if (ed !== 'chu') { startEdition(ed === 'sha' ? 'dai' : ed, pl, 'x', 0); }
  if (ed === 'sha') { startEdition('sha', pl, 'x', 0); }
  pl = G.buin[G.P]; pl[24] = per == null ? 0 : per; pl[65] = typ || 2;
  G.scoutPts = pts;
  if (pbMul) { pl[63] = Math.floor(pl[63] * 0); }
  return pl;
}
function toGrad(ed) { var pl = G.buin[G.P]; pl[7] = ED[ed].years; G.edYear = ED[ed].years; newFiscalYear(); }
// D1 実績なし：自分で選ぶ道だけ（スカウトなし）
var pl = atGrad('chu', 0); toGrad('chu');
must(G.pendingEdition === 'kou', '卒業で pendingEdition');
must(G.offers.length >= 2 && G.offers.every(function (o) { return o.kind === 'open'; }), '実績なしでも自分で選ぶ道がある');
must(G.offers.some(function (o) { return o.def; }), '標準の進路がある');
var o0 = G.offers[G.offers.length - 1];
proceedEdition(undefined, G.offers.length - 1);
must(G.ed === 'kou' && G.prefId === 13 && G.teamName === o0.school, '地元の公立校へ（県は変わらない）');
// D2 実績十分：スカウトが届く。強豪へ行くとチームメイトが強い・他県なら県が変わる
var strong = 0, weakTm = 0, trials = 12, moved = 0, tiers = {};
var listing = '';
for (var t = 0; t < trials; t++) {
  pl = atGrad('chu', 18); pl[63] = 49000; pl[33] = 22800; pl[61] = 11200; toGrad('chu');
  var sc = G.offers.filter(function (o) { return o.kind === 'scout'; });
  must(sc.length >= 3, '実績十分ならスカウトが3件以上 ' + sc.length);
  if (t === 0) listing = JSON.stringify(G.offers.map(function (o) { return { 種別: o.kind === 'scout' ? 'スカウト' : '自分で選ぶ', 校: o.school, 県: prefName(o.pref), 区分: o.tier, 駅伝: o.noEkiden ? 'なし' : 'あり', 紹介: o.blurb, ひとこと: o.hint }; }), null, 1);
  var sIdx = 0; must(G.offers[0].kind === 'scout', 'スカウトが先頭に並ぶ');
  var bst = G.offers[0], pr0 = G.prefId, nm = bst.school;
  proceedEdition(undefined, 0);
  must(G.teamName === nm && G.prefId === bst.pref, '選んだスカウトの学校・県に入る');
  if (G.prefId !== pr0) moved++;
  var sum = 0, cnt = 0; for (var i = 1; i <= G.N; i++) if (i !== G.P) { sum += sumStat(i); cnt++; } strong += sum / cnt;
  must(G.teamBoost === bst.boost, 'boost が反映');
  // 同じ状況で地元公立へ
  pl = atGrad('chu', 18); toGrad('chu'); proceedEdition(undefined, G.offers.length - 2);
  sum = 0; cnt = 0; for (i = 1; i <= G.N; i++) if (i !== G.P) { sum += sumStat(i); cnt++; } weakTm += sum / cnt;
}
must(strong / trials > weakTm / trials + 8, '強豪のチームメイトは強い ' + (strong / trials).toFixed(0) + ' vs ' + (weakTm / trials).toFixed(0));
must(moved > trials / 2, '他県のスカウトでは県が変わる');
log.push('チームメイト平均能力 強豪スカウト ' + (strong / trials).toFixed(0) + ' / 地元公立 ' + (weakTm / trials).toFixed(0));
log.push('--- 高校進学時のスカウト例(実績十分) ---\\n' + listing);
// D3 大学：スカウトと、駅伝のない道
pl = atGrad('kou', 18); pl[34] = 85000; pl[33] = 22900; toGrad('kou');
must(G.pendingEdition === 'dai', 'kou卒業');
var dsc = G.offers.filter(function (o) { return o.kind === 'scout'; });
must(dsc.length >= 2, '大学のスカウト ' + dsc.length);
must(G.offers.some(function (o) { return o.kind === 'open' && o.noEkiden && /駅伝部のない大学/.test(o.label || ''); }), '駅伝のない大学を選べる');
must(G.offers.some(function (o) { return o.kind === 'open' && o.noEkiden && o.tier === 'club'; }), '駅伝に出ないクラブを選べる');
var dlisting = JSON.stringify(G.offers.map(function (o) { return (o.kind === 'scout' ? '[スカウト] ' : '[自分で選ぶ] ') + o.school + '（' + prefName(o.pref) + '）' + (o.noEkiden ? ' 駅伝なし' : ' 1部' + (o.seed || '') + '位相当') + ' ' + (o.hint || ''); }), null, 1);
var noek = G.offers.findIndex(function (o) { return o.noEkiden && o.tier !== 'club'; });
proceedEdition(undefined, noek);
must(G.ed === 'dai' && G.noEkiden === true, '駅伝のない大学');
must(!G.sched.some(function (e) { return e.kind === 'ekiden'; }), '駅伝のない大学に駅伝が日程にない');
must(G.sched.some(function (e) { return e.kind === 'meet' && e.key === 'dai_inkare'; }) && G.sched.some(function (e) { return e.kind === 'kiroku'; }), 'インカレと記録会は残る');
// 1年通して問題なく進み、駅伝に出ず、年間総合の発表もない
var yd = 0, ek = 0, nyTxt = '';
for (var g2 = 0; g2 < 400 && yd < 1; g2++) {
  if (G.nyMsg) { nyTxt += G.nyMsg.join('/'); G.nyMsg = null; yd++; break; }
  var e2 = todaysEvent(); if (e2) { if (e2.kind === 'ekiden') ek++; playRace(e2); afterRace(); continue; } trainDay(trainPolicy());
}
must(ek === 0, '駅伝に出ていない'); must(nyTxt.indexOf('年間総合') < 0, '駅伝のない大学では年間総合の発表がない: ' + nyTxt);
// 駅伝あり(1部下位)
pl = atGrad('kou', 18); toGrad('kou'); var def = G.offers.findIndex(function (o) { return o.def; });
proceedEdition(undefined, -1);
must(G.ed === 'dai' && !G.noEkiden && G.sched.some(function (e) { return e.kind === 'ekiden'; }), '標準(一般入試の1部校)は駅伝あり');
log.push('--- 大学進学時の進路例 ---\\n' + dlisting);
// D4 社会人
pl = atGrad('dai', 18); pl[34] = 80500; pl[35] = 166000; toGrad('dai');
must(G.pendingEdition === 'sha', 'dai卒業');
must(G.offers.some(function (o) { return o.kind === 'scout'; }) && G.offers.some(function (o) { return o.noEkiden; }), '社会人：スカウトと駅伝に出ない道');
var ni = G.offers.findIndex(function (o) { return o.noEkiden; }); proceedEdition(undefined, ni);
must(G.ed === 'sha' && G.noEkiden && !G.sched.some(function (e) { return e.kind === 'ekiden'; }), '駅伝に出ない社会人');
// D5 性格・成長タイプと環境の相性（隠し補正）
var cases = [[4, 1, 1], [4, 1, -1], [2, 3, 1], [2, 3, -1], [0, 2, 1], [0, 2, -1]], mm = {};
cases.forEach(function (c) { var b = [], bb = []; bb[24] = c[0]; bb[65] = c[1]; mm[c.join()] = growthMult(bb, c[2]); must(mm[c.join()] >= 0.9 && mm[c.join()] <= 1.12, '補正の範囲'); });
must(mm['4,1,1'] > 1.03 && mm['4,1,-1'] < 0.97, '勝負師の早熟は強豪で伸び、弱小で伸びにくい');
must(mm['2,3,-1'] > 1.05 && mm['2,3,1'] < 0.95, 'マイペースの晩成は弱小で伸び、強豪で伸びにくい');
must(Math.abs(mm['0,2,1'] - 1) < 0.001 && Math.abs(mm['0,2,-1'] - 1) < 0.001, 'ふつう/普通は変わらない');
// 実際に練習の伸びが変わる（同じ練習365日）
function gain(mult) { var tot = 0; for (var r = 0; r < 60; r++) { newGame('a', 'b', 'x', 13); G.growMult = mult; var b = G.buin[G.P]; b[74] = 0; var s0 = b[11] + b[12] + b[13]; for (var d = 0; d < 300; d++) { var e = todaysEvent(); if (e) { G.entries['done' + e.id] = true; afterRace(); continue; } trainDay(trainPolicy()); } tot += (b[11] + b[12] + b[13]) - s0; } return tot / 60; }
var g1 = gain(1.0), gHi = gain(1.1), gLo = gain(0.9);
must(gHi > g1 && g1 > gLo, '補正が練習の伸びに効く ' + gLo.toFixed(0) + '<' + g1.toFixed(0) + '<' + gHi.toFixed(0));
log.push('練習の伸び(300日の能力合計): 補正0.9→' + gLo.toFixed(0) + ' / 1.0→' + g1.toFixed(0) + ' / 1.1→' + gHi.toFixed(0));
// ヒント文に数字・タイムがない
var hints = []; for (var pe = 0; pe < 5; pe++) for (var ty = 1; ty <= 3; ty++) [1, -1, 0.6, -0.6].forEach(function (en) { var bb = []; bb[24] = pe; bb[65] = ty; var h = fitHint(bb, en); if (h) hints.push(h); });
must(hints.length > 10 && hints.every(function (h) { return !/[0-9０-９%％]/.test(h); }), 'ヒントに数字がない');
log.push('ヒント例: ' + hints.slice(0, 3).join(' / '));

// ---------- E. 記録会の2種目日 ----------
newGame('記', '録', 'x', 13);
var kE = G.sched.find(function (e) { return e.kind === 'kiroku' && kirokuDists(e).length === 2; });
must(kE, '中学に2種目日がある'); var dl = kirokuDists(kE);
function healthy() { var b = G.buin[G.P]; b[18] = 30; b[21] = 25; b[22] = 0; b[11] = b[12] = b[13] = 200; b[14] = b[15] = b[16] = 500; }
healthy(); var rr = runKirokukai(kE, dl);
must(rr.events.length === 2 && rr.events[0].dist === dl[0] && rr.events[1].dist === dl[1], '2種目の結果が出る');
must(rr.events.every(function (ev) { return ev.rows.some(function (x) { return x.me && x.t < 599999; }); }), '両方に出場できる');
// 1種目だけ出る
healthy(); G.entries = {}; rr = runKirokukai(kE, [dl[1]]);
must(rr.events[0].rows.find(function (x) { return x.me; }).t >= 599999 && rr.events[1].rows.find(function (x) { return x.me; }).t < 599999, '1種目だけ選べる');
// 疲労が持ち越される：2種目目は1種目だけのときより遅くなる（平均）、疲労も増える
var sumSecond = 0, sumSingle = 0, fatPair = 0, fatSingle = 0, K = 300;
for (var r = 0; r < K; r++) {
  healthy(); G.entries = {}; var a = runKirokukai(kE, dl); sumSecond += a.events[1].rows.find(function (x) { return x.me; }).t; fatPair += G.buin[G.P][21];
  healthy(); G.entries = {}; var s1 = runKirokukai(kE, [dl[1]]); sumSingle += s1.events[1].rows.find(function (x) { return x.me; }).t; fatSingle += G.buin[G.P][21];
}
must(sumSecond / K > sumSingle / K, '2種目目は1種目目の疲労で遅くなる ' + (sumSecond / K).toFixed(0) + ' vs ' + (sumSingle / K).toFixed(0));
must(fatPair > fatSingle, '2種目で疲労が増える');
log.push('2種目日 ' + dl.join('+') + '：' + dl[1] + 'm の平均タイム 単独 ' + (sumSingle / K / 100).toFixed(2) + '秒 → 2種目目 ' + (sumSecond / K / 100).toFixed(2) + '秒、レース後の疲労 単独 ' + (fatSingle / K).toFixed(1) + ' → 2種目 ' + (fatPair / K).toFixed(1));
// ケガ中は2種目目に出られない
healthy(); G.buin[G.P][18] = 190; G.kihon[14] = 0; G.entries = {}; rr = runKirokukai(kE, dl);
return { F: F, log: log };
`;
const SRC = srcNew();
let res;
try { res = run(SRC, BODY, {}); } catch (e) { console.error(e); process.exit(1); }
res.log.forEach(l => console.log(l));
res.F.forEach(f => fail(f));
// 旧セーブの移行
const OLD = srcOld();
const oldSave = run(OLD, `newGame('旧','版','桜ヶ丘中',13); var g=0; while(g++<2000){ var e=todaysEvent(); if(e){G.entries['done'+e.id]=true; afterRace(); continue;} trainDay({type:'rote'}); } return JSON.stringify(G);`, {});
const mig = run(SRC, POLICY + `G = JSON.parse(__arg); var before = G.sched.filter(function(e){return e.kind==='kiroku' && (e.dist==='5000'||e.dist==='10000'||e.dist==='half');}).length; G.ver = 2; migrateSave(G);
  var bad = G.sched.filter(function(e){ return e.kind==='kiroku' && kirokuDists(e).some(function(d){return d!=='800'&&d!=='1500'&&d!=='3000';}); }).length;
  var pastDone = G.sched.filter(function(e){ return G.entries['done'+e.id]; }).length;
  var g=0; while(g++<400){ var e=todaysEvent(); if(e){ playRace(e); afterRace(); continue;} trainDay(trainPolicy()); }
  return { before: before, bad: bad, pastDone: pastDone, day: G.day, ver: G.ver };`, oldSave);
console.log('旧セーブ移行:', JSON.stringify(mig));
if (!(mig.bad === 0 && mig.ver === 5 && mig.before > 0 && mig.pastDone > 0)) fail('旧セーブ移行 ' + JSON.stringify(mig));
console.log(process.exitCode ? 'round10_test NG' : 'round10_test OK');
