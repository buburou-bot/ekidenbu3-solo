// 第11ラウンドの検証：世界陸上・五輪・日本選手権（日程・代表選考・ラウンド方式・結果の反映・旧セーブ移行）
const cp = require('child_process'), path = require('path');
const { srcNew, run, POLICY } = require('./sim_lib');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
const BODY = POLICY + `
var F = [], log = [];
function must(c, m) { if (!c) F.push(m); }
function toEdition(ed, stopAtDay) { // 方針プレイで編を進める（卒業は最初の選択肢）
  newGame('試', '験', '桜ヶ丘中', 13); var guard = 0;
  while (G.ed !== ed && guard++ < 20000) {
    if (G.pendingEdition) proceedEdition(undefined, (G.offers && G.offers.length) ? 0 : -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
}
function playUntil(year, day) { // 指定の日の朝まで（大会は走る）
  var guard = 0;
  while ((G.year < year || (G.year === year && G.day < day)) && guard++ < 6000) {
    if (G.pendingEdition) proceedEdition(undefined, (G.offers && G.offers.length) ? 0 : -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
    trainDay(trainPolicy());
  }
}
// ---------- A. データ ----------
['wch', 'oly'].forEach(function (c) { WDISTS.forEach(function (d) {
  var ev = WORLD.ev[c][d]; must(ev.plan.length === ev.stages.length, c + d + ' plan と stages の数');
  ev.plan.forEach(function (sp, s) { must(ev.stages[s].t.length >= 4 && ev.stages[s].t.length === ev.stages[s].nat.length, c + d + ' stage' + s + ' の記録と国名');
    if (sp.kind !== 'final') must(sp.nh >= 1 && sp.auto >= 1, c + d + ' 予選の組数・着順通過'); });
  must(ev.plan[ev.plan.length - 1].kind === 'final', c + d + ' 最後は決勝');
}); });
must(WORLD.std.wch['5000'] === 77000 && WORLD.std.oly['1500'] === 21000 && WORLD.std.wch['10000'] === 160800 && WORLD.std.wch['800'] === 10300, '標準記録');
// ---------- B. カレンダー ----------
var YM = { 2027: 'wch', 2028: 'oly', 2029: 'wch', 2030: null, 2031: 'wch', 2032: 'oly', 2033: 'wch', 2034: null, 2035: 'wch', 2036: 'oly' };
Object.keys(YM).forEach(function (Y) { must(worldActiveKey(+Y) === YM[Y], '開催年 ' + Y); });
['kou', 'dai', 'sha'].forEach(function (ed) {
  newGame('試', '験', '桜ヶ丘中', 13); G.ed = ed; G.sched = buildSchedule(ed, {});
  must(G.sched.some(function (e) { return e.key === 'wch'; }) && G.sched.some(function (e) { return e.key === 'oly'; }), ed + ' に世界大会の枠');
  for (var gy = 1; gy <= 18; gy++) {
    G.year = gy; refreshWorldEvents(); var Y = realYear(gy), act = worldActiveKey(Y);
    var act1 = G.sched.filter(function (e) { return e.world && e.kind === 'meet' && e.active; });
    must(act1.length === (act ? 4 : 0), ed + ' ' + Y + ' 有効な世界大会の数 ' + act1.length);
    if (act1.length) {
      var e1 = act1[0]; must(e1.key === act, ed + ' ' + Y + ' 種類');
      must(MEET[act].name.indexOf(String(Y)) >= 0, '大会名に年');
      must(!G.sched.some(function (o) { return o !== e1 && o.day === e1.day && o.kind !== 'announce' && !(o.world && !o.active); }), ed + ' ' + Y + ' 他の予定と重ならない（日' + e1.day + '）');
      var an = G.sched.filter(function (e) { return e.kind === 'announce' && e.active; })[0];
      must(an && dayOrd(an.day) < dayOrd(e1.day), '代表発表は大会より前');
      if (Y === 2027 && ed === 'sha') must(hidukeire(e1.day) === '9月10日', '世界陸上2027 北京は9月10日: ' + hidukeire(e1.day));
      if (Y === 2028 && ed === 'sha') must(hidukeire(e1.day) === '7月15日', 'LA五輪2028 7月15日: ' + hidukeire(e1.day));
      if (Y === 2029 && ed === 'sha') must(hidukeire(e1.day) === '9月8日', 'ナイロビ2029 9月8日');
    }
    for (var k = 1; k < G.sched.length; k++) must(G.sched[k - 1].ord <= G.sched[k].ord, '日程は年度順');
  }
  if (ed !== 'sha') must(G.sched.some(function (e) { return e.key === 'jnc_open' && e.day === 163; }), ed + ' に6月12日の日本選手権');
});
newGame('試', '験', '桜ヶ丘中', 13);
must(!G.sched.some(function (e) { return e.world || e.key === 'jnc_open'; }), '中学編には世界大会・日本選手権はない');
must(yearStr(1) === '2027年' && yearStr(5) === '2031年', '西暦表示');
must(buildSchedule('sha').some(function (e) { return e.key === 'sha_nihon' && e.day === 163; }), '社会人編の日本選手権');
// ---------- C. 代表選考 ----------
toEdition('sha');
G.year = 11; G.day = 91; // 2037年4月（世界陸上の年）
refreshWorldEvents(); G.entries = {}; G.recent = {}; G.jnc = {}; G.worldSel = {}; G.worldHist = [];
var b = G.buin[G.P], STD5 = WORLD.std.wch['5000'], tol = WORLD.tol['5000'];
function resetSel(jr, tbBefore, tbAfter, who) {
  G.worldSel = {}; G.recent = {}; G.jnc = {}; G.entries = {};
  var jk = G.year * 1000 + 163;
  if (tbBefore) G.recent['5000'] = [{ k: jk - 20, t: tbBefore }];
  if (tbAfter) G.recent['5000'] = (G.recent['5000'] || []).concat([{ k: jk + 30, t: tbAfter }]);
  WDISTS.forEach(function (d) { b[PB_IDX[d][1]] = 1091; }); // 自己ベストの日付は古い扱い（有効期間の外）
  if (jr) G.jnc[G.year] = { k: jk, me: { '5000': jr }, riv: { '800': [], '1500': [], '5000': who || [], '10000': [] } };
  else G.jnc[G.year] = { k: jk, me: {}, riv: { '800': [], '1500': [], '5000': who || [], '10000': [] } };
}
function sel5() { var s = worldSelOf('wch'); worldAnnounce('wch'); return s.dists['5000'] || 0; }
resetSel(2, STD5 - 100); must(sel5() === 4, '日本選手権2位＋標準（日本選手権前）は条件4（内定）');
resetSel(2, null, STD5 - 100); must(sel5() === 5, '標準を日本選手権のあとに出したら条件5');
resetSel(7, STD5 - 100); must(sel5() === 5, '日本選手権7位＋標準は条件5');
resetSel(15, Math.floor(STD5 * (1 + tol * 0.9))); must(sel5() === 6, '日本選手権15位＋ランキング枠（標準＋許容内）は条件6');
resetSel(15, Math.floor(STD5 * (1 + tol * 1.2))); must(sel5() === 0, '許容を超えたら選ばれない');
resetSel(30, Math.floor(STD5 * (1 + tol * 0.5))); must(sel5() === 0, '日本選手権25位以下はランキング枠に入れない');
resetSel(0, STD5 - 50); must(sel5() === 7, '日本選手権に出なくても標準突破なら条件7');
resetSel(1, STD5 + 1); must(sel5() === 6, '日本選手権1位で標準にわずかに届かない（許容内）は条件6');
// 有効期間：期間より前・締切のあとの記録は使えない
resetSel(2, null, null); G.recent['5000'] = [{ k: (G.year - 1) * 1000 + 100, t: STD5 - 300 }]; must(sel5() === 0, '有効期間より前の記録は使えない');
resetSel(2, null, null); G.recent['5000'] = [{ k: G.year * 1000 + 240, t: STD5 - 300 }]; must(sel5() === 0, '締切（8/22）のあとの記録は使えない');
// 1種目3人まで
resetSel(2, STD5 - 100, null, [{ jr: 1, c: 4 }, { jr: 3, c: 4 }, { jr: 5, c: 4 }]); G.jnc[G.year].me['5000'] = 8; G.recent['5000'] = [{ k: G.year * 1000 + 170, t: STD5 - 100 }];
must(sel5() === 0, '他に3人が先に決まっていれば（日本選手権8位・条件5）選ばれない');
resetSel(8, STD5 - 100, null, [{ jr: 1, c: 4 }, { jr: 2, c: 4 }]); must(sel5() === 4 || sel5() === 5, '他に2人なら選ばれる');
// 発表と出場
resetSel(2, STD5 - 100); G.day = 238; G.entries = {}; refreshWorldEvents();
var wm = G.sched.filter(function (e) { return e.key === 'wch' && e.kind === 'meet'; })[0], an = G.sched.filter(function (e) { return e.key === 'wch' && e.kind === 'announce'; })[0];
G.day = an.day - 1; must(!eventAvailable(wm) && eventAvailable(an), '発表前は出場できない・発表は予定に出る');
G.nyMsg = null; trainDay({ type: 'rest' }); must(G.day === an.day, '発表日になった');
must(G.nyMsg && G.nyMsg.some(function (m) { return /日本代表/.test(m) && /5000m/.test(m); }), '発表メッセージ ' + JSON.stringify(G.nyMsg));
must(worldAnnounced('wch') && worldDistsOf('wch').join() === '5000' && eventAvailable(wm), '発表後は出場できる');
must(!todaysEvent() || todaysEvent().kind !== 'announce', '発表は1日を使う大会ではない');
// 選ばれなければ出られない
resetSel(0, null); G.day = an.day - 1; G.entries = {}; trainDay({ type: 'rest' });
must(worldDistsOf('wch').length === 0 && !eventAvailable(wm), '選ばれなければ出られない');
// ---------- D. ラウンド方式（全種目・全大会） ----------
var PL = { wch: { '800': ['予選', '準決勝', '決勝'], '1500': ['予選', '準決勝', '決勝'], '5000': ['予選', '決勝'], '10000': ['決勝'] },
  oly: { '800': ['予選', '敗者復活', '準決勝', '決勝'], '1500': ['予選', '敗者復活', '準決勝', '決勝'], '5000': ['予選', '決勝'], '10000': ['決勝'] } };
var stat = {};
['wch', 'oly'].forEach(function (comp) {
  G.year = comp === 'wch' ? 11 : 12; G.day = 91; refreshWorldEvents(); G.entries = {};
  var sk = worldSelKey(comp); G.worldSel = {}; G.worldSel[sk] = { final: true, dists: { '800': 4, '1500': 4, '5000': 4, '10000': 4 }, why: {}, msgs: ['テスト'] };
  WDISTS.forEach(function (d) {
    var e = G.sched.filter(function (x) { return x.key === comp && x.kind === 'meet' && x.dist === d; })[0];
    G.day = e.day;
    var names = PL[comp][d].join('>'); var reachF = 0, K = 60, pbN = 0;
    for (var rep = 0; rep < K; rep++) {
      b[18] = 0; b[21] = 0; b[22] = 0; G.entries = {}; G.meetUsed = {};
      var M = meetStart(e, d), D = M.D[d];
      must(M.playerDists.join() === d, comp + d + ' 自分が出場');
      must(D.plan.map(function (p) { return p.name; }).join('>') === names, comp + d + ' ラウンド名 ' + D.plan.map(function (p) { return p.name; }).join('>'));
      var guard = 0; while (!D.done && guard++ < 10) meetPlayerRound(M);
      must(D.done && D.rounds.length === D.plan.length, comp + d + ' 全ラウンドが実施される(自分が敗退しても自動で進む) ' + D.rounds.length);
      // 各ラウンドの人数
      D.plan.forEach(function (sp, s) {
        var rd = D.rounds[s], n = rd.heats.reduce(function (a, h) { return a + h.rows.length; }, 0), adv = 0, rep2 = 0;
        rd.heats.forEach(function (h) { h.rows.forEach(function (x) { if (x.adv === 'auto' || x.adv === 'q') adv++; if (x.adv === 'rep') rep2++; }); });
        if (sp.kind === 'final') { must(rd.heats.length === 1 && n >= 8, comp + d + ' 決勝の人数 ' + n); }
        else {
          must(rd.heats.length === sp.nh, comp + d + ' ' + sp.name + ' の組数 ' + rd.heats.length + '/' + sp.nh);
          if (sp.toRep) must(adv === sp.auto * sp.nh && adv + rep2 === n, comp + d + ' ' + sp.name + ' 着順通過/敗者復活 ' + adv + '+' + rep2 + '/' + n);
          else must(adv === Math.max(sp.total, sp.auto * sp.nh), comp + d + ' ' + sp.name + ' 通過人数 ' + adv + '/' + sp.total);
        }
        rd.heats.forEach(function (h) { h.rows.forEach(function (x, q) { must(isFinite(x.t) && x.t > 0, 'タイムが数'); if (q) must(x.t >= h.rows[q - 1].t, '組内は記録順'); }); });
      });
      // 次のラウンドの人数は前のラウンドの通過者
      for (var s2 = 1; s2 < D.rounds.length; s2++) {
        var prev = D.rounds[s2 - 1], cur = D.rounds[s2], n2 = cur.heats.reduce(function (a, h) { return a + h.rows.length; }, 0);
        var sp0 = D.plan[s2 - 1], carried = 0; prev.heats.forEach(function (h) { h.rows.forEach(function (x) { if (x.adv === 'auto' || x.adv === 'q') carried++; }); });
        if (D.plan[s2].kind === 'rep') { var reps = 0; prev.heats.forEach(function (h) { h.rows.forEach(function (x) { if (x.adv === 'rep') reps++; }); }); must(n2 === reps, comp + d + ' 敗者復活の出走者'); }
        else if (D.plan[s2 - 1].kind === 'rep') { /* 準決勝 = 予選の着順通過 + 敗者復活の通過 */ var a0 = 0; D.rounds[s2 - 2].heats.forEach(function (h) { h.rows.forEach(function (x) { if (x.adv === 'auto') a0++; }); }); must(n2 === a0 + carried, comp + d + ' 準決勝の人数'); }
        else must(n2 === carried, comp + d + ' ' + D.plan[s2].name + ' の人数 ' + n2 + '/' + carried);
      }
      var arr = meetStandings(D), me = arr.filter(function (x) { return x.me; })[0];
      for (var q = 1; q < arr.length; q++) must(arr[q - 1].lastStage > arr[q].lastStage || (arr[q - 1].lastStage === arr[q].lastStage && arr[q - 1].lastT <= arr[q].lastT), comp + d + ' 順位の並び');
      must(arr[0].lastStage === D.plan.length - 1, '1位は決勝');
      if (me.lastStage === D.plan.length - 1) reachF++;
      stat[comp + d] = stat[comp + d] || { reach: {}, n: 0 }; stat[comp + d].n++; stat[comp + d].reach[D.plan[me.lastStage].name] = (stat[comp + d].reach[D.plan[me.lastStage].name] || 0) + 1;
      // 相手の記録：決勝の最速は実際の決勝の最速付近
      var fin = D.rounds[D.rounds.length - 1].heats[0].rows.filter(function (x) { return !x.me; }), L = worldRoundTimes(comp, d, D.plan.length - 1);
      must(Math.abs(fin[0].t - L[0]) <= L[0] * 0.0006, comp + d + ' 決勝の最速 ' + fin[0].t + '/' + L[0]);
      var meetOut = meetFinish(M); must(meetOut.events.length === 1 && meetOut.qualMsg && /敗退|決勝/.test(meetOut.qualMsg), '結果メッセージ ' + meetOut.qualMsg);
      G.entries = {}; if (rep === 0) log.push(comp + ' ' + d + ' ' + meetOut.qualMsg);
    }
  });
});
log.push('自分の到達ラウンド（標準的な選手、60回）: ' + JSON.stringify(stat));
// ---------- E. 結果の反映（PB・履歴・記録） ----------
G.year = 11; G.day = 91; refreshWorldEvents(); G.entries = {}; G.worldHist = [];
(function () {
  var e = G.sched.filter(function (x) { return x.key === 'wch' && x.kind === 'meet' && x.dist === '5000'; })[0]; G.worldSel = {}; G.worldSel[worldSelKey('wch')] = { final: true, dists: { '5000': 4 }, why: {}, msgs: ['t'] };
  G.day = e.day; WDISTS.forEach(function (d) { b[PB_IDX[d][1]] = 1091; }); b[34] = Math.max(b[34], 90000); G.reki.sha = G.reki.sha || {}; var h0 = G.hist.length, sp0 = G.scoutPts;
  var r = runMeet(e, '5000');
  must(b[34] < 90000 || b[38] === G.year * 1000 + G.day, '世界大会の記録がPBに反映');
  must(/世界陸上2037/.test(G.hist[0].name + G.hist[1].name), '大会履歴に残る ' + G.hist[0].name);
  must(G.worldHist.length === 1 && G.worldHist[0].dist === '5000' && G.worldHist[0].Y === 2037, '世界大会の出場記録');
  must(G.recent['5000'] && G.recent['5000'].length > 0, '選考用の記録');
  must(G.entries['done' + e.id], '大会が済み扱い');
  must((G.reki.sha['5000'] || []).some(function (x) { return x.me; }), '歴代記録に載る');
})();
// ---------- F. 高校・大学の日本選手権 ----------
toEdition('dai'); G.year = Math.max(G.year, 9); G.day = 100; refreshWorldEvents();
var jn = G.sched.filter(function (e) { return e.key === 'jnc_open' && e.dist === '5000'; })[0]; G.entries = {}; G.meetUsed = {}; G.day = jn.day;
G.recent = {}; b = G.buin[G.P]; var pbSave = WDISTS.map(function (d) { return b[PB_IDX[d][0]]; }); WDISTS.forEach(function (d) { b[PB_IDX[d][0]] = 599999; b[PB_IDX[d][1]] = 0; });
must(!eventAvailable(jn), '申込資格記録に届かなければ日本選手権に出られない');
b[34] = JNC_STD['5000'] - 100; b[38] = G.year * 1000 + 50; must(eventAvailable(jn) && meetEligible(jn, '5000', G.P) && !meetEligible(jn, '1500', G.P), '5000mだけ申込資格');
b[34] = JNC_STD['5000'] + 100; must(!meetEligible(jn, '5000', G.P), '資格に届かない');
b[34] = JNC_STD['5000'] - 100; b[18] = 0; b[21] = 0;
var jr = runMeet(jn, '5000'); must(G.jnc[G.year] && G.jnc[G.year].me['5000'] >= 1, '日本選手権の順位が選考用に保存される ' + JSON.stringify(G.jnc[G.year]));
return { F: F, log: log };
`;
const SRC = srcNew();
let res;
try { res = run(SRC, BODY, {}); } catch (e) { console.error(e); process.exit(1); }
res.log.forEach(l => console.log(l));
res.F.slice(0, 40).forEach(f => fail(f));

// ---------- G. 旧セーブ（第10ラウンド版 66e124e）の移行 ----------
const OLDF = ['data_orig.js', 'data_pref.js', 'data_chu_eki.js', 'data_school.js', 'logic_core.js', 'logic_game.js', 'logic_flow.js', 'logic_race.js', 'logic_ekiden.js'];
const OLD = OLDF.map(f => cp.execSync('git show 66e124e:src/' + f, { cwd: path.join(__dirname, '..'), maxBuffer: 1 << 28 }).toString('utf8')).join('\n');
['kou', 'dai', 'sha'].forEach(ed => {
  const oldSave = run(OLD, `newGame('旧','版','桜ヶ丘中',13); var g=0; while(G.ed!==${JSON.stringify(ed)} && g++<20000){ if(G.pendingEdition){proceedEdition(undefined,-1);} var e=todaysEvent(); if(e){G.entries['done'+e.id]=true; afterRace(); continue;} trainDay({type:'rote'}); }
    for (var k=0;k<400;k++){ var e2=todaysEvent(); if(e2){G.entries['done'+e2.id]=true; afterRace(); continue;} trainDay({type:'rote'}); }
    return JSON.stringify(G);`, {});
  const mig = run(SRC, POLICY + `G = JSON.parse(__arg); var oldSched = G.sched.length, oldDone = G.sched.filter(function(e){return G.entries['done'+e.id];}).map(function(e){return e.kind+':'+e.day;});
    var oldVer = G.ver; var ok = (G.ver === 3); G = migrateSave(G);
    var newDone = G.sched.filter(function(e){return G.entries['done'+e.id];}).map(function(e){return e.kind+':'+e.day;});
    var lost = oldDone.filter(function(x){ return newDone.indexOf(x) < 0; });
    var hasWorld = G.sched.some(function(e){ return e.world; });
    var cnt = 0, g=0, y0 = G.year; while(g++<3000){ if(G.pendingEdition) proceedEdition(undefined, -1); if(G.nyMsg) G.nyMsg=null; var e=todaysEvent(); if(e){ playRace(e); cnt++; afterRace(); continue;} trainDay(trainPolicy()); }
    return { oldVer: oldVer, ver: G.ver, base: G.baseYear, lost: lost, hasWorld: hasWorld, cnt: cnt, y: G.year, nWorld: (G.worldHist||[]).length, announced: Object.keys(G.worldSel||{}).filter(function(k){return G.worldSel[k].final;}).length };`, oldSave);
  console.log('旧セーブ移行 ' + ed + ':', JSON.stringify(mig));
  if (!(mig.oldVer === 3 && mig.ver === 12 && mig.base === 2027 && mig.lost.length === 0 && mig.hasWorld && mig.cnt > 20 && mig.announced >= 1)) fail('旧セーブ移行 ' + ed + ' ' + JSON.stringify(mig));
});
if (!process.exitCode) console.log('round11_test OK');
