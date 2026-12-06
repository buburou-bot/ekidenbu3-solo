// =====================================================================
//  駅伝（原作 frame155〜170 / 総合１ の計算式）
// =====================================================================
var EK = null;
function ekidenSecTime(i, sec, predict) {
  var b = G.buin[i], kh = karihiroOf(b, true);
  var sp = b[11] - kh, st = b[12] - kh, se = b[13] - kh;
  var berus = Math.floor(sec[0] + (500 - sp) * sec[1] + (500 - st) * sec[2] + (500 - se) * sec[3]);
  var berus2 = Math.floor(berus + (6 - Math.floor(b[25])) * sec[4] + (6 - Math.floor(b[26])) * sec[5] * 0.5);
  berus2 = Math.floor(berus2 * gradeFactor(i));
  if (predict) return berus2;
  return sijiire(i, berus2, sec[7]);
}
// 監督のオーダー決め：長い区間から、基準タイム比で最も速い部員を当てる（ケガ人は極力外す）
function coachOrder(spec) {
  var n = spec.secs.length, cand = [];
  for (var i = 1; i <= G.N; i++) cand.push(i);
  cand.sort(function (a, b) { return (G.buin[a][18] >= 120) - (G.buin[b][18] >= 120) || sumStat(b) - sumStat(a); });
  var pool = cand.slice(0, Math.max(n, cand.filter(function (i) { return G.buin[i][18] < 120; }).length));
  var ace = (spec.aceLeg != null) ? spec.aceLeg : -1;
  var secIdx = spec.secs.map(function (s, k) { return k; }).sort(function (a, b) {
    if (a === ace) return -1;
    if (b === ace) return 1;
    var dlen = spec.secs[b][0] - spec.secs[a][0];
    return dlen || (a - b); // 距離が同じなら1区（若い番号）を優先
  });
  var order = [], used = {};
  secIdx.forEach(function (k) {
    var best = null, bv = 1e9;
    pool.forEach(function (i) {
      if (used[i]) return;
      var inj = G.buin[i][18] >= 120 ? 1 : 0;
      var v = ekidenSecTime(i, spec.secs[k], true) / spec.secs[k][0] + inj * 10;
      if (v < bv) { bv = v; best = i; }
    });
    order[k] = best; used[best] = 1;
  });
  return order;
}
function ekidenSetup(e) {
  var spec = ekidenSpec(e.key);
  var ourSlot = G.ed === "dai" ? G.dai.seed : spec.slot;
  var teams = [null];
  if (G.ed === "dai") {
    for (var s = 1; s <= 16; s++) teams[s] = { tid: G.dai.order[s], name: teamName36(G.dai.order[s]), ours: s === ourSlot, rank: 1 };
  } else {
    var idx = [], p;
    for (p = 0; p < G.pool.length; p++) idx.push(p);
    if (spec.lvl <= 0.001) { for (p = idx.length - 1; p > 0; p--) { var j = Math.floor(R() * (p + 1)); var tmp = idx[p]; idx[p] = idx[j]; idx[j] = tmp; } }
    var q = 0;
    for (s = 1; s <= 16; s++) {
      if (s === ourSlot) teams[s] = { name: G.teamName, ours: true };
      else { var pi = idx[q++]; teams[s] = { pid: pi, name: G.pool[pi].d[0], ours: false, rank: q }; }
    }
  }
  EK = { e: e, key: e.key, spec: spec, ourSlot: ourSlot, teams: teams, order: coachOrder(spec), sec: 0, times: [], cum: [], secRank: [], cumRank: [], started: false, done: false };
  for (s = 1; s <= 16; s++) { EK.times[s] = []; EK.cum[s] = 0; }
  if (e.key === "chu_ken" || e.key === "chu_zen") chuEkiAssignOpponents(teams, e.key);
  return EK;
}
function playerSection() { for (var k = 0; k < EK.order.length; k++) if (EK.order[k] === G.P) return k; return -1; }
function swapPlayerSection(k) { // 自分の希望区間に入れ替え（自分が選ばれている時のみ）
  var cur = playerSection(); if (cur < 0 || k === cur) return;
  var other = EK.order[k]; EK.order[k] = G.P; EK.order[cur] = other;
}
// 原作 ekitobi：各校の好不調(tuika[4]) をマルコフ遷移
function formStep(f) {
  switch (f) {
    case 0: return 1;
    case 1: return R() > 0.3 ? 2 : 0;
    case 2: return R() > 0.4 ? 3 : 1;
    case 3: return R() > 0.5 ? 4 : 2;
    case 4: return R() > 0.6 ? 5 : 3;
    case 5: return R() > 0.7 ? 6 : 4;
    case 6: return 5;
  }
  return 0;
}
function ekidenStart() {
  setShiji();
  for (var s = 1; s <= 16; s++) {
    var t = EK.teams[s]; if (t.ours) continue;
    if (G.ed === "dai") G.dai.form[t.tid] = formStep(G.dai.form[t.tid]);
    else G.pool[t.pid].form = formStep(G.pool[t.pid].form);
  }
  EK.started = true;
}
function ekidenStep() { // 1区間ぶん計算（原作 総合１）
  var k = EK.sec, sec = EK.spec.secs[k], mult = ED[G.ed].ref * (1 + lvlOf(EK.spec));
  for (var s = 1; s <= 16; s++) {
    var t = EK.teams[s], time;
    if (t.ours) {
      var i = EK.order[k];
      time = ekidenSecTime(i, sec, false);
    } else if (t.legs) {
      var formC = G.ed === "dai" ? G.dai.form[t.tid] : G.pool[t.pid].form;
      time = Math.round(t.legs[k] * (1 + ((formC || 3) - 3) * 0.004));
      if (k > 0 && EK.times[s][0] && time <= EK.times[s][0]) time = EK.times[s][0] + 2;
    } else {
      var d = G.ed === "dai" ? ORIG.daikijo[t.tid] : G.pool[t.pid].d;
      var form = G.ed === "dai" ? G.dai.form[t.tid] : G.pool[t.pid].form;
      var kt = sec[0] * ((d[sec[6] * 2 - 1] + form * 0.3 + (s - 1) * 0.25) * 0.01) + sec[0];
      kt = kt * mult * (1 + (EK.spec.spread || 0) * (EK.teams[s].rank - 1) / 15);
      time = Math.floor(R() * 0.02 * d[sec[6] * 2] * kt + kt * (1 - 0.01 * d[sec[6] * 2]));
    }
    EK.times[s][k] = time; EK.cum[s] += time;
  }
  var sl = []; for (s = 1; s <= 16; s++) sl.push(s);
  var secR = sl.slice().sort(function (a, b) { return EK.times[a][k] - EK.times[b][k]; });
  var cumR = sl.slice().sort(function (a, b) { return EK.cum[a] - EK.cum[b]; });
  EK.secRank[k] = secR; EK.cumRank[k] = cumR;
  // 自校走者の記録
  var me = EK.order[k], b = G.buin[me], ourSecPos = secR.indexOf(EK.ourSlot) + 1, tme = EK.times[EK.ourSlot][k];
  b[51]++; b[52] = Math.round((b[52] + sec[7]) * 1000) / 1000;
  var thr = Math.floor(sec[8] * ED[G.ed].ref);
  if (tme < thr) b[53] += thr - tme;
  if (ourSecPos === 1) b[54]++;
  if (G.ed === "chu" && me === G.P) G.scoutPts = (G.scoutPts || 0) + (ourSecPos === 1 ? 2 : ourSecPos <= 3 ? 1 : 0);
  var rk = String(EK.key) + "_" + k;
  if (!G.kukanRec[rk] || tme < G.kukanRec[rk].t) G.kukanRec[rk] = { t: tme, y: G.year, name: nameOf(me), team: G.teamName };
  addHist(me, EK.spec.name + "　" + (k + 1) + "区（" + sec[7] + "km）", ekidenire(tme), "区間" + ourSecPos + "位");
  if (G.ed === "dai") daiSectionPoints(k, secR, cumR);
  EK.sec++;
  // HAGONE は往路終了で1日進む（原作）
  if (EK.spec.kukamo === 11 && EK.sec === 5) { herasiire(); G.day++; }
  if (EK.sec >= EK.spec.secs.length) ekidenFinish();
  return k;
}
function daiSectionPoints(k, secR, cumR) {
  var km = EK.spec.kukamo, P = G.dai.pts, tid = function (s) { return EK.teams[s].tid; };
  var imakuka = k + 1;
  switch (km) { // 原作 kukanptire
    case 1: case 3: case 4: case 12: case 13: case 14: case 15: P[tid(secR[0])] += 5; break;
    case 2: case 6: case 7: case 8: case 9: case 10: case 16: P[tid(secR[0])] += 7; break;
    case 5: [12, 9, 6, 4, 2].forEach(function (v, n) { P[tid(secR[n])] += v; }); break;
    case 11: [10, 5, 2].forEach(function (v, n) { P[tid(secR[n])] += v; }); break;
  }
  if (km === 11) { // 原作 gppoiire: HAGONE 往路・復路
    if (imakuka === 5) [60, 40, 30, 20, 10].forEach(function (v, n) { P[tid(cumR[n])] += v; });
    if (imakuka === 10) {
      var sl = []; for (var s = 1; s <= 16; s++) sl.push(s);
      var fuku = function (s) { var x = 0; for (var q = 5; q < 10; q++) x += EK.times[s][q]; return x; };
      sl.sort(function (a, b) { return fuku(a) - fuku(b); });
      [60, 40, 30, 20, 10].forEach(function (v, n) { P[tid(sl[n])] += v; });
    }
  }
}
function ekidenFinish() {
  EK.done = true;
  var last = EK.cumRank[EK.spec.secs.length - 1], pos = last.indexOf(EK.ourSlot) + 1;
  EK.finalPos = pos;
  if (G.ed === "dai") {
    var km = EK.spec.kukamo;
    for (var n = 0; n < 10; n++) G.dai.pts[EK.teams[last[n]].tid] += ORIG.ekipoi[km][n + 1];
    if (km >= 6 && km <= 10) { // GPシリーズ通算タイム
      for (var s = 1; s <= 16; s++) G.dai.gpTime[EK.teams[s].tid] += EK.cum[s];
      if (km === 10) {
        var sl = []; for (s = 1; s <= 16; s++) sl.push(EK.teams[s].tid);
        sl.sort(function (a, b) { return G.dai.gpTime[a] - G.dai.gpTime[b]; });
        [100, 60, 40, 30, 20, 10].forEach(function (v, k) { G.dai.pts[sl[k]] += v; });
        for (s = 1; s <= 36; s++) G.dai.gpTime[s] = 0;
      }
    }
  }
  var target = G.ed === "dai" ? G.dai.seed : EK.spec.target;
  for (var i = 1; i <= G.N; i++) G.buin[i][22] += (pos <= target ? -1 : 1) * Math.floor(R() * 8);
  var spec = EK.spec;
  if (spec.next) {
    G.qual["eki_" + spec.next] = pos <= spec.qualTop;
    EK.qualMsg = pos <= spec.qualTop ? "★ " + EKIDEN[spec.next].name + " の出場権を獲得！" : "（" + EKIDEN[spec.next].name + " の出場権は得られず）";
  }
  var tk = "team_" + EK.key;
  if (!G.kukanRec[tk] || EK.cum[EK.ourSlot] < G.kukanRec[tk].t) G.kukanRec[tk] = { t: EK.cum[EK.ourSlot], y: G.year, team: G.teamName };
  if (playerSection() < 0) addHist(G.P, EK.spec.name, "補欠", "チーム" + pos + "位");
  G.entries["done" + EK.e.id] = true;
}


// ---------------- 中学駅伝の相手タイム（2025実測の3km換算 / 全中公式） ----------------
function chuEkiInterp(arr, rank) {
  var knots = [1, 5, 10, 16];
  if (rank <= knots[0]) return arr[0];
  if (rank >= knots[3]) return arr[3];
  var i;
  for (i = 0; i < 3; i++) {
    if (rank <= knots[i + 1]) {
      var t = (rank - knots[i]) / (knots[i + 1] - knots[i]);
      return arr[i] + t * (arr[i + 1] - arr[i]);
    }
  }
  return arr[3];
}
function chuEkiTargetsFor(key) {
  if (key === "chu_zen") return (typeof CHU_ZEN_EKI !== "undefined") ? CHU_ZEN_EKI : null;
  if (typeof CHU_KEN_EKI !== "undefined" && G.prefId && CHU_KEN_EKI[G.prefId]) return CHU_KEN_EKI[G.prefId];
  return null;
}
function chuEkiMakeLegs(tg, rank) {
  var T = chuEkiInterp(tg.tot, rank), A = chuEkiInterp(tg.ace, rank);
  if (!(T > 0)) return null;
  if (!(A > 0) || A >= T / 6 * 0.995) A = T / 6 * 0.96;
  var rest = T - A, w = [], s = 0, i, x;
  for (i = 0; i < 5; i++) { x = 1 + (R() - 0.5) * 0.06; w.push(x); s += x; }
  var legs = [Math.round(A)], used = 0, v;
  for (i = 0; i < 5; i++) {
    v = (i === 4) ? (rest - used) : (rest * w[i] / s);
    v = Math.round(v);
    if (i < 4) used += v;
    if (v <= legs[0]) v = legs[0] + 2;
    legs.push(v);
  }
  var sum = 0; for (i = 0; i < 6; i++) sum += legs[i];
  var diff = Math.round(T) - sum;
  while (diff !== 0) {
    var k = 1, worst = legs[1];
    for (i = 2; i < 6; i++) {
      if ((diff > 0 && legs[i] >= worst) || (diff < 0 && legs[i] <= worst && legs[i] > legs[0] + 2)) {
        worst = legs[i]; k = i;
      }
    }
    if (diff > 0) { legs[k]++; diff--; }
    else { if (legs[k] <= legs[0] + 2) break; legs[k]--; diff++; }
  }
  return legs;
}
function chuEkiAssignOpponents(teams, key) {
  var tg = chuEkiTargetsFor(key);
  if (!tg || !tg.tot) return;
  var rnk = 1, s;
  for (s = 1; s <= 16; s++) {
    if (teams[s].ours) continue;
    teams[s].fieldRank = rnk;
    teams[s].legs = chuEkiMakeLegs(tg, rnk);
    rnk++;
  }
}

// =====================================================================
//  新年度（原作 frame51/52/73）
// =====================================================================
function newFiscalYear() {
  G.lastNY = G.year;
  var msgs = [];
  if (G.ed === "dai") msgs = msgs.concat(daiSeasonEnd());
  for (var i = 1; i <= G.N; i++) G.buin[i][7]++;
  var e = ED[G.ed], me = G.buin[G.P];
  G.entries = {}; G.qual = {};
  if (me[7] > e.years) {
    var k = ED_ORDER.indexOf(G.ed);
    if (k === ED_ORDER.length - 1) { G.ended = true; msgs.push("引退"); G.nyMsg = msgs; return; }
    G.pendingEdition = ED_ORDER[k + 1];
    G.offers = G.pendingEdition === "kou" ? genScoutOffers() : null;
    msgs.push(e.name + " 卒業！ → " + ED[G.pendingEdition].name + " へ");
    if (G.offers && G.offers.length) msgs.push("強豪校から" + G.offers.length + "件のスカウトが届いています！");
    G.nyMsg = msgs;
    return;
  }
  // 卒業・引退と新入部員
  var keep = [];
  for (i = 1; i <= G.N; i++) {
    var b = G.buin[i];
    if (i === G.P) { keep.push(b); continue; }
    var leave = b[7] > e.years;
    if (G.ed === "sha" && b[7] >= 6 && R() < 0.3) leave = true;
    if (!leave) keep.push(b);
  }
  var gone = G.N - keep.length;
  while (keep.length < e.teammates + 1) keep.push(makeMember(G.ed, 1, G.teamBoost));
  setRoster(keep);
  G.edYear++;
  msgs.push("新年度：" + gone + "人が卒業・引退し、新入部員が入部しました");
  G.nyMsg = msgs;
}
// 中学卒業時のスカウト：個人戦・駅伝の成績（G.scoutPts）に応じて、他県の強豪高校から声がかかる
//  強豪＝全国高校駅伝2025の都道府県代表の成績が良い県。boost は入部後のチームメイトの能力底上げ。
function genScoutOffers() {
  var pts = G.scoutPts || 0, n = Math.min(3, Math.floor((pts - 2) / 4));
  if (n <= 0) return [];
  var med = []; for (var q = 1; q <= 47; q++) med.push(PREFDATA[q].ekiH);
  med.sort(function (a, b) { return a - b; }); var m0 = med[23];
  var cand = [];
  for (q = 1; q <= 47; q++) if (q !== G.prefId && PREFDATA[q].ekiHrank <= 30) cand.push(q);
  cand.sort(function (a, b) { return PREFDATA[a].ekiH - PREFDATA[b].ekiH; });
  cand = cand.slice(0, Math.max(6, Math.min(cand.length, 24 - pts * 2)));
  var offers = [];
  while (offers.length < n && cand.length) {
    var pi = cand.splice(Math.floor(R() * cand.length), 1)[0], P = PREFDATA[pi];
    var boost = Math.max(0, Math.min(70, Math.round(80 * (m0 - P.ekiH) / 300)));
    offers.push({ pref: pi, school: fuzzSchool(P.ekiHteam), boost: boost, rank: P.ekiHrank });
  }
  offers.sort(function (a, b) { return a.rank - b.rank; });
  return offers;
}
// offerIdx: -1 または未指定＝地元（同じ県）で進学。0以上＝スカウトを受けて移籍
function proceedEdition(teamName, offerIdx) {
  var ed = G.pendingEdition; if (!ed) return;
  G.pendingEdition = null;
  var me = G.buin[G.P], boost = 0, offer = (offerIdx >= 0 && G.offers) ? G.offers[offerIdx] : null;
  if (offer) { G.prefId = offer.pref; boost = offer.boost; if (!teamName) teamName = offer.school; }
  G.offers = null;
  startEdition(ed, me, teamName || defaultTeamName(ed), boost);
}
function defaultTeamName(ed) {
  return { chu: "桜ヶ丘中", kou: prefName(G.prefId) + "青葉高", dai: "東都大", sha: "ひとり製作所" }[ed];
}
function daiSeasonEnd() {
  var L = G.dai, msgs = [];
  var sl = []; for (var s = 1; s <= 16; s++) sl.push(L.order[s]);
  sl.sort(function (a, b) { return L.pts[b] - L.pts[a]; });
  var rank = sl.indexOf(36) + 1;
  msgs.push("年間総合 " + rank + "位（" + L.pts[36] + "pt）");
  if (rank === 1) msgs.push("★ 年度　総合優勝 ★　おめでとー");
  // 下位2校と2部上位2校の入れ替え（自校は降格しない）
  var down = sl.slice(14).filter(function (t) { return t !== 36; });
  var up = [L.order[17], L.order[18]];
  var newOrder = sl.slice(0, 16);
  var rest = [];
  for (s = 17; s <= 36; s++) rest.push(L.order[s]);
  down.forEach(function (t, n) { var p = newOrder.indexOf(t); newOrder[p] = up[n]; rest.splice(rest.indexOf(up[n]), 1); rest.push(t); });
  var order = [0].concat(newOrder).concat(rest);
  L.order = order;
  for (s = 1; s <= 36; s++) if (order[s] === 36) L.seed = s;
  for (var t = 1; t <= 36; t++) { L.pts[t] = 0; L.form[t] = Math.floor(R() * 7); }
  if (!G.daiHistory) G.daiHistory = [];
  G.daiHistory.push({ y: G.year, rank: rank });
  return msgs;
}
