// =====================================================================
//  大会
// =====================================================================
function setShiji() { for (var i = 1; i <= G.N; i++) G.buin[i][32] = G.buin[i][31]; } // 原作: buin[32] = buin[31]

// ---------------- 記録会（原作 frame95〜110） ----------------
// 記録会は1日に1〜2種目（e.dists）。2種目目は、1種目目で溜まった疲労・調子がそのまま持ち越される（sijiire が疲労を加えるため、公式大会の2種目出場と同じ）。
// pd: 自分が走る種目（省略時は G.entries["kd"+id]、それもなければ全種目。欠場なら空）。チームメイトは、ケガ人と、1種目目で疲れ切った人を除いて全種目に出る。
function runKirokukai(e, pd) {
  setShiji();
  var dl = kirokuDists(e), mine;
  if (pd != null) mine = normDists(pd);
  else if (!isEntered(e)) mine = [];
  else mine = G.entries["kd" + e.id] || dl;
  var events = [];
  dl.forEach(function (dist, k) {
    var res = [];
    for (var i = 1; i <= G.N; i++) {
      var b = G.buin[i], derenai = false;
      if (i === G.P) derenai = mine.indexOf(dist) < 0 || (G.kihon[14] == 1 && b[18] > 119) || (k > 0 && b[18] > 179);
      else derenai = b[18] > 119 || (k > 0 && b[21] > 70); // 監督: ケガ人は欠場。2種目目は疲労が大きい部員を外す
      var row = { i: i, name: nameOf(i), gr: ED[G.ed].gradeLabel(b[7]), me: i === G.P, t: 599999, s: "---", pb: false };
      if (!derenai) {
        var tt = trackTime(i, dist, false);
        row.t = tt; row.s = fmtTime(dist, tt);
        if (setPB(i, dist, tt)) { row.pb = true; b[22] -= 3; b[22] -= 3; rekidaiAdd(i, dist, tt); } // 原作: 自己新で調子-3、歴代入りでさらに-3
        addHist(i, "記録会　" + DIST_LABEL[dist], row.s, row.pb ? "自己新" : "");
      }
      res.push(row);
    }
    var sorted = res.slice().sort(function (a, b) { return a.t - b.t; });
    sorted.forEach(function (r, q) { r.rank = r.t < 599999 ? q + 1 : "-"; });
    events.push({ dist: dist, title: "記録会　　　" + DIST_LABEL[dist], rows: res, sorted: sorted });
  });
  G.entries["done" + e.id] = true;
  return { kind: "kiroku", title: "記録会　　　" + dl.map(function (d) { return DIST_LABEL[d]; }).join("＋"), dist: dl[0], rows: events[0].rows, sorted: events[0].sorted, events: events };
}

// ---------------- 個人戦（原作インカレ frame130〜150 方式） ----------------
// 自分は出場種目を選べる（maxEv 種目まで。リレー除く）。残り枠は監督が割り当て（各種目3人まで、1人は最大 min(maxEv,2) 種目）。
function meetEligible(e, dist, i) {
  var m = MEET[e.key];
  if (!m.needQual) return true;
  var q = G.qual["meet_" + e.key] || [];
  return q.some(function (x) { return x.uid === G.buin[i][0] && x.dist === dist; });
}
function meetMaxEv(m) { return m.maxEv || 1; }
function normDists(pd) { return !pd ? [] : (Array.isArray(pd) ? pd.slice() : [pd]); }
function meetPlayerCanEnter(e, d) { return meetEligible(e, d, G.P) && G.buin[G.P][18] < 180; }
function coachScore(i, d) { return trackTime(i, d, true, true) / trackBase(d, 300, 300, 300, 300); } // 種目間で比べられる得意度（小さいほど得意）
function meetEntries(e, playerDists) {
  var m = MEET[e.key], ent = {}, cnt = {}, where = {}, maxEv = meetMaxEv(m), dl = m.dists;
  dl.forEach(function (d) { ent[d] = []; });
  var pds = [];
  normDists(playerDists).forEach(function (d) { if (dl.indexOf(d) >= 0 && pds.indexOf(d) < 0 && pds.length < maxEv && meetPlayerCanEnter(e, d)) pds.push(d); });
  pds.sort(function (a, b) { return dl.indexOf(a) - dl.indexOf(b); });
  pds.forEach(function (d) { ent[d].push(G.P); });
  cnt[G.P] = 99; // 自分の種目は自分で選ぶ（監督は追加しない）
  function cands(d, ok) {
    var c = [];
    for (var i = 1; i <= G.N; i++) if (i !== G.P && ent[d].indexOf(i) < 0 && G.buin[i][18] < 120 && meetEligible(e, d, i) && ok(i)) c.push(i);
    return c;
  }
  function put(d, i) { ent[d].push(i); cnt[i] = (cnt[i] || 0) + 1; (where[i] = where[i] || []).push(d); }
  if (maxEv <= 1) { // 従来: 1人1種目
    dl.forEach(function (d) {
      var c = cands(d, function (i) { return !cnt[i]; });
      c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
      while (ent[d].length < 3 && c.length) put(d, c.shift());
    });
    return ent;
  }
  var cap = Math.min(maxEv, 2);
  // A: まず各種目の本命2人（1人1種目目）。1枠は「兼ねる選手」用にあけておく
  dl.forEach(function (d) {
    var c = cands(d, function (i) { return !cnt[i]; });
    c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
    while (ent[d].length < 2 && c.length) put(d, c.shift());
  });
  // B: 空いた枠は、隣の種目に出る選手が兼ねる（800+1500、1500+3000/5000）。得意度の高い順
  dl.forEach(function (d) {
    var di = dl.indexOf(d);
    while (ent[d].length < 3) {
      var c = cands(d, function (i) { return cnt[i] === 1 && cnt[i] < cap && where[i].some(function (w) { return Math.abs(dl.indexOf(w) - di) === 1; }); });
      if (!c.length) break;
      c.sort(function (a, b) { return coachScore(a, d) - coachScore(b, d); });
      put(d, c.shift());
    }
  });
  // C: それでも空くなら、まだどこにも出ていない選手
  dl.forEach(function (d) {
    var c = cands(d, function (i) { return !cnt[i]; });
    c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
    while (ent[d].length < 3 && c.length) put(d, c.shift());
  });
  return ent;
}
// ---------------- 予選→決勝（800m / 1500m） ----------------
// 準決勝はなし。1ラウンド目（予選）は各組上位 auto 人＋それ以外のタイム上位で total 人が決勝へ。
var HEAT_CFG = { "800": { size: 8, auto: 1, total: 8 }, "1500": { size: 8, auto: 2, total: 12 } };
function heatCfg(m, d) { return (m.heats && HEAT_CFG[d]) ? HEAT_CFG[d] : null; }
function fieldGradeScale() { // 実際の大会は学年混合（上位は3年生中心）なので、相手の強さは自分の学年に依存させない
  return 1;
}
function me_b() { return G.buin[G.P]; }
function meetFieldN(m) { return m.fieldN || 48; }
// 地区大会: 都道府県の記録表のうち「その地区に入る約 1/D の選手」を再現する。
//  地区1位 ＝ 県内 b 位相当（b は幾何分布: 平均 ≒ D。12%ほどの確率で県1位級の選手が同じ地区にいる）
//  地区k位 ＝ 県内 b+(k-1)*step 位相当
function districtBase(m) {
  var D = m.district.D, b = 1 + Math.floor(Math.log(Math.max(1e-9, R())) / Math.log(1 - 1 / D));
  return Math.min(m.district.cap || 16, b);
}
function rivalBaseTimes(e, d) { // 相手 fieldN 人の基準タイム(cs)  index 1..N
  var m = MEET[e.key], n = meetFieldN(m), arr = [], k;
  if (m.prefLevel) {
    var sc = fieldGradeScale(), b0 = m.district ? districtBase(m) : 1;
    for (k = 1; k <= n; k++) {
      var pr = m.district ? Math.round(b0 + (k - 1) * m.district.step) : k;
      arr[k] = Math.floor(prefTime(G.ed, d, pr) * sc * (1 + (R() - 0.5) * 0.012));
    }
    // どのチームがどの順位かはランダム
    var ts = arr.slice(1);
    for (k = ts.length - 1; k > 0; k--) { var j = Math.floor(R() * (k + 1)); var tmp = ts[k]; ts[k] = ts[j]; ts[j] = tmp; }
    for (k = 1; k <= n; k++) arr[k] = ts[k - 1];
  } else {
    var mult = ED[G.ed].ref * (1 + m.lvl);
    for (k = 1; k <= n; k++) arr[k] = Math.floor(rivalMeetTime(d, k) * mult);
  }
  return arr;
}
function meetStart(e, playerDists) {
  setShiji();
  var m = MEET[e.key], ent = meetEntries(e, playerDists);
  var n = meetFieldN(m), nTeams = n / 3;
  var ourSlot = G.ed === "dai" ? G.dai.seed : nTeams;
  var names = rivalNamesN(nTeams, ourSlot, m.national);
  var M = { e: e, m: m, D: {}, playerDist: null, playerDists: [], out: { kind: "meet", title: m.name, events: [] } };
  m.dists.forEach(function (d) {
    var base = rivalBaseTimes(e, d), field = [];
    for (var k = 1; k <= n; k++) field.push({ team: names[Math.floor((k - 1) / 3) + 1], teamSlot: Math.floor((k - 1) / 3) + 1, who: "", base: base[k] });
    field = field.filter(function (x) { return x.teamSlot !== ourSlot; });
    ent[d].forEach(function (i) { field.push({ team: G.teamName, teamSlot: ourSlot, who: nameOf(i), i: i, me: i === G.P, base: 0 }); });
    var D = { dist: d, field: field, cfg: heatCfg(m, d), stage: 0, alive: field.slice(), rounds: [], done: false, prep: null };
    M.D[d] = D;
    if (ent[d].indexOf(G.P) >= 0) M.playerDists.push(d);
  });
  M.playerDist = M.playerDists.length ? M.playerDists[0] : null;
  m.dists.forEach(function (d) { if (M.playerDists.indexOf(d) < 0) while (!M.D[d].done) { meetPrepRound(M.D[d]); meetRunRound(M, M.D[d]); } });
  return M;
}
// 自分の次の種目へ進める（なければ false）。1種目目の疲労・調子はそのまま次の種目に持ち越す（trackTime/sijiire は b[21],b[22] を使う）
function meetAdvance(M) {
  var k = M.playerDists.indexOf(M.playerDist);
  if (k < 0 || k + 1 >= M.playerDists.length) return false;
  M.playerDist = M.playerDists[k + 1];
  meetPrepRound(M.D[M.playerDist]);
  return true;
}
function roundName(D) { return D.cfg ? (D.stage === 0 ? "予選" : "決勝") : "決勝"; }
function isHeatRound(D) { return !!D.cfg && D.stage === 0; }
function meetPrepRound(D) { // 組分け（予選はタイム順のスネーク配分）
  var d = D.dist, alive = D.alive.slice();
  if (!isHeatRound(D)) { D.prep = { heats: [alive] }; return D.prep; }
  alive.forEach(function (en) { en.seed = en.i ? trackTime(en.i, d, true, true) : en.base; });
  alive.sort(function (a, b) { return a.seed - b.seed; });
  var H = Math.ceil(alive.length / D.cfg.size), heats = [];
  for (var h = 0; h < H; h++) heats.push([]);
  alive.forEach(function (en, idx) { var row = Math.floor(idx / H), pos = idx % H; heats[row % 2 === 0 ? pos : H - 1 - pos].push(en); });
  D.prep = { heats: heats };
  return D.prep;
}
function meetRunRound(M, D) { // 現在のラウンドを実行（自分の指示は b[31] を setShiji で取り込む）
  var d = D.dist, m = M.m, heatRound = isHeatRound(D), rname = roundName(D);
  setShiji();
  if (!D.prep) meetPrepRound(D);
  var heats = D.prep.heats, res = { name: rname, heat: heatRound, heats: [] };
  var all = [];
  heats.forEach(function (hs, hi) {
    hs.forEach(function (en) {
      var t = en.i ? trackTime(en.i, d, true) : Math.floor(en.base * (1 + (heatRound ? 0.012 : 0) + (R() - 0.5) * 0.01));
      en.t = t; if (heatRound) en.tHeat = t; else en.tFinal = t;
      en.tBest = en.tBest ? Math.min(en.tBest, t) : t;
      all.push(en);
      if (en.i) {
        var pb = setPB(en.i, d, t);
        if (pb) { G.buin[en.i][22] -= 5; rekidaiAdd(en.i, d, t); en.pbNow = true; }
      }
    });
    var sorted = hs.slice().sort(function (a, b) { return a.t - b.t; });
    sorted.forEach(function (en, r) { en.roundRank = r + 1; en.roundNo = hi + 1; });
    res.heats.push({ no: hi + 1, rows: sorted });
  });
  if (heatRound) {
    var adv = [], rest = [];
    res.heats.forEach(function (h) { h.rows.forEach(function (en, r) { if (r < D.cfg.auto) { en.adv = "auto"; adv.push(en); } else rest.push(en); }); });
    rest.sort(function (a, b) { return a.t - b.t; });
    var total = Math.max(D.cfg.total, adv.length);
    while (adv.length < total && rest.length) { var x = rest.shift(); x.adv = "q"; adv.push(x); }
    rest.forEach(function (en) { en.adv = null; });
    D.alive = adv; D.stage = 1; D.prep = null;
  } else {
    D.done = true; D.prep = null;
  }
  // 履歴（自分のみ）
  all.forEach(function (en) {
    if (en.i === G.P) {
      var note = heatRound ? (en.roundNo + "組" + en.roundRank + "着" + (en.adv ? "（決勝進出）" : "（予選敗退）")) : (en.roundRank + "位");
      addHist(en.i, m.name + "　" + DIST_LABEL[d] + (D.cfg ? "　" + rname : ""), fmtTime(d, en.t), note + (en.pbNow ? "（自己新）" : ""));
    }
    en.pbNow = false;
  });
  D.rounds.push(res);
  if (heatRound && !D.field.some(function (en) { return en.me && en.adv; })) {
    // 自分が予選敗退（または不出場）なら決勝は自動で進める
    if (D.field.some(function (en) { return en.me; })) { while (!D.done) { meetPrepRound(D); meetRunRound(M, D); } }
  }
  return res;
}
function meetPlayerRound(M) { var D = M.D[M.playerDist]; if (!D.prep) meetPrepRound(D); var r = meetRunRound(M, D); return r; }
function meetStandings(D) { // 総合順位: 決勝進出者は決勝タイム順、敗退者は予選タイム順
  var fin = D.field.filter(function (en) { return en.tFinal; }).sort(function (a, b) { return a.tFinal - b.tFinal; });
  var out = D.field.filter(function (en) { return !en.tFinal; }).sort(function (a, b) { return a.tHeat - b.tHeat; });
  var arr = fin.concat(out);
  arr.forEach(function (en, k) { en.rank = k + 1; });
  return arr;
}
function meetFinish(M) {
  var m = M.m, out = M.out, nextQ = [], myRanks = [];
  m.dists.forEach(function (d) {
    var D = M.D[d], arr = meetStandings(D);
    var rows = arr.map(function (en) {
      var t = en.tFinal || en.tHeat;
      return { rank: en.rank, team: en.team, who: en.who, i: en.i, me: en.me, t: t, s: fmtTime(d, t), note: en.tFinal ? (D.cfg ? "決勝" : "") : "予選敗退" };
    });
    arr.forEach(function (en) {
      if (!en.i) return;
      var uid = G.buin[en.i][0];
      if (m.qualTop && en.rank <= m.qualTop) nextQ.push({ uid: uid, dist: d });
      if (m.qualTime && en.tBest <= m.qualTime[d]) nextQ.push({ uid: uid, dist: d });
      if (en.me) myRanks.push(en.rank);
    });
    out.events.push({ dist: d, rows: rows, rounds: D.rounds.map(function (r) { return { name: r.name, heat: r.heat, heats: r.heats.map(function (h) { return { no: h.no, rows: h.rows.map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, s: fmtTime(d, en.t), rank: en.roundRank, adv: en.adv || null }; }) }; }) }; }) });
  });
  if (myRanks.length) scoutNote(m, Math.min.apply(null, myRanks)); // 2種目に出ても、スカウト評価は良い方の順位1回分
  if (m.next) {
    // 県総体と県通信など、複数大会の出場権を合算する
    var key = "meet_" + m.next, have = G.qual[key] || [];
    nextQ.forEach(function (e) {
      if (!have.some(function (x) { return x.uid === e.uid && x.dist === e.dist; })) have.push(e);
    });
    G.qual[key] = have;
    var myUid = G.buin[G.P][0], myQ = nextQ.filter(function (x) { return x.uid === myUid; }).map(function (x) { return DIST_LABEL[x.dist]; });
    out.qualMsg = myQ.length ? "★ " + MEET[m.next].name + " の出場権を獲得！（" + myQ.join("・") + "）" : "";
  }
  G.entries["done" + M.e.id] = true;
  return out;
}
function runMeet(e, playerDists) { // 一括実行（テスト・自動進行用）。playerDists は種目 or 種目の配列
  var M = meetStart(e, playerDists);
  if (M.playerDist) do { while (!M.D[M.playerDist].done) meetPlayerRound(M); } while (meetAdvance(M));
  return meetFinish(M);
}
// スカウト評価点（中学編のみ）：個人戦の順位・全中出場・駅伝の区間順位
function scoutNote(m, rank) {
  if (G.ed !== "chu" && G.ed !== "kou" && G.ed !== "dai") return;
  var p = rank === 1 ? 4 : rank <= 3 ? 3 : rank <= 8 ? 2 : rank <= 16 ? 1 : 0;
  if (m === MEET.chu_chiku || m === MEET.kou_chiku) p = rank === 1 ? 2 : rank <= 3 ? 1 : 0; // 地区・ブロックは評価を控えめに
  if (m === MEET.chu_zenchu || m === MEET.kou_ih) p += 2 + (rank <= 8 ? 3 : 0);
  if (m === MEET.dai_inkare) p = rank === 1 ? 6 : rank <= 3 ? 4 : rank <= 8 ? 2 : rank <= 16 ? 1 : 0;
  G.scoutPts = (G.scoutPts || 0) + p;
}
function rivalNamesN(nTeams, ourSlot, national) {
  var names = [null];
  if (G.ed === "dai") { for (var s = 1; s <= nTeams; s++) names[s] = teamName36(G.dai.order[s]); return names; }
  if (national && (G.ed === "chu" || G.ed === "kou")) { // 全国・ブロック大会は各県の学校が集まる
    var nn = natSchoolNames(G.ed, nTeams, G.prefId), q2 = 0;
    for (var s3 = 1; s3 <= nTeams; s3++) { if (s3 === ourSlot) names[s3] = G.teamName; else names[s3] = nn[q2++]; }
    return names;
  }
  var p = 0;
  for (var s2 = 1; s2 <= nTeams; s2++) { if (s2 === ourSlot) names[s2] = G.teamName; else { names[s2] = G.pool[p % G.pool.length].d[0]; p++; } }
  return names;
}
function rivalNames16(ourSlot) { return rivalNamesN(16, ourSlot); }

// ---------------- クロカン・ハーフ（原作 frame115〜127 方式、80人） ----------------
function runRoad(e) {
  setShiji();
  var r = ROAD[e.key], sc = r.type === "xc" ? r.km / 8 : 1, mult = ED[G.ed].ref * (1 + lvlOf(r));
  var ourSlot = G.ed === "dai" ? G.dai.seed : 8;
  var names = rivalNames16(ourSlot);
  // 自校5人：自分（出場可なら）＋監督選考
  var c = [];
  for (var i = 1; i <= G.N; i++) if (i !== G.P && G.buin[i][18] < 120) c.push(i);
  c.sort(function (a, b) { return roadOurTime(a, r, sc, true) - roadOurTime(b, r, sc, true); });
  var ours = [];
  if (isEntered(e) && G.buin[G.P][18] < 180) ours.push(G.P);
  while (ours.length < 5 && c.length) ours.push(c.shift());
  var kurotime = [];
  for (var k = 1; k <= 80; k++) {
    var t;
    if (r.type === "xc") {
      if (R() < 0.2) t = 1380 + Math.floor((k - 1) / 5) * 3 + (k - 1) % 5 * 30 + Math.floor(R() * 100);
      else t = 1440 + Math.floor((k - 1) / 5) * 2 + (k - 1) % 5 * 18 + Math.floor(R() * 50);
    } else t = 3590 + Math.floor((k - 1) / 5) * 9 + (k - 1) % 5 * 40 + Math.floor(R() * 120);
    kurotime[k] = { t: Math.floor(t * sc * mult), team: names[Math.floor((k - 1) / 5) + 1], slot: Math.floor((k - 1) / 5) + 1, who: "" };
  }
  for (var n = 0; n < 5; n++) {
    var kk = (ourSlot - 1) * 5 + n + 1;
    if (n < ours.length) { var ii = ours[n]; kurotime[kk] = { t: roadOurTime(ii, r, sc, false), team: G.teamName, slot: ourSlot, who: nameOf(ii), i: ii, me: ii === G.P }; }
    else kurotime[kk] = null;
  }
  var arr = kurotime.filter(function (x) { return x; });
  arr.sort(function (a, b) { return a.t - b.t; });
  arr.forEach(function (x, idx) {
    x.rank = idx + 1; x.s = roadire(x.t);
    if (G.ed === "dai" && r.pts && idx < 20) { var tid = G.dai.order[x.slot]; G.dai.pts[tid] += kuropt[idx + 1]; x.pt = kuropt[idx + 1]; }
    if (x.i) {
      var note = x.rank + "位";
      if (r.type === "half" && setPB(x.i, "half", x.t)) { note += "（自己新）"; G.buin[x.i][22] -= 5; rekidaiAdd(x.i, "half", x.t); }
      addHist(x.i, r.name + (r.type === "xc" ? "（" + r.km + "km）" : ""), x.s, note);
    }
  });
  G.entries["done" + e.id] = true;
  return { kind: "road", title: r.name, rows: arr, pts: G.ed === "dai" && r.pts };
}
function roadOurTime(i, r, sc, predict) {
  var b = G.buin[i], kh = karihiroOf(b, false), berus2;
  var sp = b[11] - kh, st = b[12] - kh, se = b[13] - kh;
  if (r.type === "xc") {
    var berus = Math.floor(1390 + (500 - sp) * 0.2 + (500 - st) * 0.16 + (500 - se) * 0.2);
    berus2 = berus + (6 - Math.floor(b[25])) * 6 + (6 - Math.floor(b[26])) * 3;
  } else berus2 = Math.floor(3590 + (500 - sp) * 0.3 + (500 - st) * 0.45 + (500 - se) * 0.5);
  berus2 = Math.floor(berus2 * sc * gradeFactor(i));
  if (predict) return berus2;
  return sijiire(i, berus2, r.type === "xc" ? 12 * sc : 21.1);
}
