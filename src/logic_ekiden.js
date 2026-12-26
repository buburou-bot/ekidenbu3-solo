// =====================================================================
//  駅伝（原作 frame155〜170 / 総合１ の計算式）
// =====================================================================
var EK = null;
function ekidenSecTime(i, sec, predict) {
  var b = G.buin[i], kh = karihiroOf(b, true);
  var sp = b[11] - kh, st = b[12] - kh, se = b[13] - kh;
  var berus = Math.floor(sec[0] + (500 - sp) * sec[1] + (500 - st) * sec[2] + (500 - se) * sec[3]);
  var berus2 = Math.floor(berus + (6 - Math.floor(b[25])) * sec[4] + (6 - Math.floor(b[26])) * sec[5] * 0.5);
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
  if (spec.national && (G.ed === "chu" || G.ed === "kou")) { // 全国大会：各都道府県の代表校
    var nn = natSchoolNames(G.ed, 16, G.prefId), q3 = 0;
    for (s = 1; s <= 16; s++) if (!teams[s].ours) teams[s].name = nn[q3++];
  }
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
  if (G.ed !== "sha" && me === G.P) G.scoutPts = (G.scoutPts || 0) + (ourSecPos === 1 ? 2 : ourSecPos <= 3 ? 1 : 0) + (EK.spec.national && ourSecPos <= 8 ? 1 : 0);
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
function chuEkiMakeLegs(tg, rank, T0) {
  // T0 を渡したときは、その総合タイム（出場校全体の実測）を使い、1区は 1〜16位の「1区÷（総合÷6）」の比から出す
  var T, A;
  if (T0 > 0) { var rr = Math.min(rank, 16); T = T0; A = T0 / 6 * (chuEkiInterp(tg.ace, rr) / (chuEkiInterp(tg.tot, rr) / 6)); }
  else { T = chuEkiInterp(tg.tot, rank); A = chuEkiInterp(tg.ace, rank); }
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
// Round 15: 県中学駅伝の相手＝その県の2025年の上位10校＋それより下（11位以下の出場校全体）から毎年ランダムに5校。
// 出場校全体の総合タイムは CHU_KEN_FIELD（実測。県の出場校が少ないときは実測の広がりの比で補った）。校名は実在校（使えない名前は県内の学校名で補う）
function chuKenPickRanks(F) {
  var N = F.t.length, ranks = [], i;
  for (i = 1; i <= Math.min(10, N); i++) ranks.push(i);
  var rest = []; for (i = 11; i <= N; i++) rest.push(i);
  rest = shuffled(rest);
  while (ranks.length < 15 && rest.length) ranks.push(rest.pop());
  return ranks.sort(function (a, b) { return a - b; });
}
function chuEkiAssignOpponents(teams, key) {
  var tg = chuEkiTargetsFor(key);
  if (!tg || !tg.tot) return;
  var F = (key === "chu_ken" && typeof CHU_KEN_FIELD !== "undefined" && G.prefId) ? CHU_KEN_FIELD[G.prefId] : null;
  var ranks = F ? chuKenPickRanks(F) : null, rnk = 1, s, q = 0, used = {};
  if (F) for (s = 1; s <= 16; s++) if (teams[s].ours) used[teams[s].name] = 1;
  for (s = 1; s <= 16; s++) {
    if (teams[s].ours) continue;
    if (F && q < ranks.length) {
      var r = ranks[q++];
      teams[s].fieldRank = r;
      teams[s].legs = chuEkiMakeLegs(tg, r, F.t[r - 1]);
      var nm = F.n[r - 1];
      if (nm && !used[nm] && nm !== G.teamName) teams[s].name = nm;
      used[teams[s].name] = 1;
      continue;
    }
    teams[s].fieldRank = rnk;
    teams[s].legs = chuEkiMakeLegs(tg, rnk);
    rnk++;
  }
  if (F) { // 校名の重複をなくす（実在校名と県内の学校名の候補がかぶったとき）
    var seen = {};
    for (s = 1; s <= 16; s++) {
      if (teams[s].ours) { seen[teams[s].name] = 1; continue; }
      if (seen[teams[s].name]) {
        for (var pp = 0; pp < G.pool.length; pp++) if (!seen[G.pool[pp].d[0]] && !used[G.pool[pp].d[0]]) { teams[s].name = G.pool[pp].d[0]; break; }
      }
      seen[teams[s].name] = 1;
    }
  }
}

// =====================================================================
//  新年度（原作 frame51/52/73）
// =====================================================================
function newFiscalYear() {
  G.lastNY = G.year;
  var msgs = [];
  if (G.ed === "dai" && !G.noEkiden) msgs = msgs.concat(daiSeasonEnd());
  for (var i = 1; i <= G.N; i++) G.buin[i][7]++;
  var e = ED[G.ed], me = G.buin[G.P];
  G.entries = {}; G.qual = {}; G.meetUsed = {}; G.scoutMeet = {};
  if (me[7] > e.years) {
    var k = ED_ORDER.indexOf(G.ed);
    if (k === ED_ORDER.length - 1) { G.ended = true; msgs.push("引退"); G.nyMsg = msgs; return; }
    G.pendingEdition = ED_ORDER[k + 1];
    G.offers = genOffers(G.pendingEdition);
    var ns = G.offers.filter(function (o) { return o.kind === "scout"; }).length;
    msgs.push(e.name + " 卒業！ → " + ED[G.pendingEdition].name + " へ");
    msgs.push(ns ? "実績が評価され、" + ns + "件のスカウトが届いています！進路を選んでください。" : "スカウトは届きませんでしたが、自分で進路を選べます。");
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
  refreshWorldEvents();
  var wk = worldActiveKey(realYear(G.year));
  if (wk && G.ed !== "chu") msgs.push("今年は " + worldName(wk, realYear(G.year)) + " の年です。代表選考は日本選手権（6月）の成績と標準記録で決まります。");
  G.nyMsg = msgs;
}
// =====================================================================
//  進路（スカウトと自分で選ぶ道）
//   中学→高校、高校→大学、大学→社会人の節目で、実績（個人戦の順位・全中/IH/インカレ・駅伝の区間順位・自己ベスト）に応じて
//   強豪校・チームからスカウトが届く。スカウトとは別に、必ず「自分から入れる道」（地元の公立校／一般入試の大学／駅伝のないクラブ など）がある。
//   進学先（学校名・都道府県・強さ）が次の編を決める。表示に予想タイムは出さない。
// =====================================================================
// 自己ベストによる評価点（実績の一部）。しきい値は cs（1/100秒）
function pbTier(v, ths) { for (var k = 0; k < ths.length; k++) if (v <= ths[k][0]) return ths[k][1]; return 0; }
function pbPoints(ed) {
  var b = G.buin[G.P], a = [];
  if (ed === "chu") {
    a.push(pbTier(b[63], [[52500, 6], [53500, 5], [54500, 4], [56000, 3], [58000, 2], [61000, 1]]));
    a.push(pbTier(b[33], [[24000, 4], [25000, 3], [26000, 2], [27500, 1]]));
    a.push(pbTier(b[61], [[11800, 3], [12500, 2], [13500, 1]]));
  } else if (ed === "kou") {
    a.push(pbTier(b[34], [[84000, 8], [86000, 6], [88000, 5], [90000, 4], [92000, 3], [94500, 2], [99000, 1]]));
    a.push(pbTier(b[33], [[23000, 5], [23800, 4], [24500, 3], [25500, 2], [27000, 1]]));
    a.push(pbTier(b[61], [[11200, 4], [11600, 3], [12200, 2], [13000, 1]]));
  } else {
    a.push(pbTier(b[34], [[81000, 8], [82500, 6], [84000, 5], [85500, 3], [87000, 2], [90000, 1]]));
    a.push(pbTier(b[35], [[168000, 8], [172000, 6], [177000, 4], [183000, 2], [192000, 1]]));
    a.push(b[36] < 35999 ? pbTier(b[36], [[3720, 7], [3840, 5], [3960, 3], [4140, 1]]) : 0);
  }
  a.sort(function (x, y) { return y - x; });
  return a[0] + Math.floor(a[1] / 2) + Math.floor(a[2] / 3);
}
function achievementPts(ed) { return (G.scoutPts || 0) + pbPoints(ed); }
function nScoutOffers(S) { return S < 3 ? 0 : S < 7 ? 1 : S < 11 ? 2 : S < 16 ? 3 : 4; }

// 環境（強豪＋1 〜 少人数・自由 −1）と、性格(b[24])・成長タイプ(b[65])の相性。相性が良いと自分の練習の伸びが数％増え、悪いと減る（隠し補正）
//  性格: 0ふつう 1せっかち 2マイペース 3気分屋 4勝負師（正＝強い環境で燃える／負＝自由な環境で伸びる）。早熟は強い環境で、晩成は自由な環境で伸びやすい。
function growthFit(b) { return [0, 0.4, -0.8, -0.4, 0.8][b[24] | 0] + ({ 1: 0.3, 2: 0, 3: -0.7 }[b[65] || 2]); }
function growthMult(b, env) { return Math.max(0.9, Math.min(1.12, 1 + 0.08 * (env || 0) * growthFit(b))); }
function fitHint(b, env) { // 数値を出さない、雰囲気だけのひとこと
  var f = growthFit(b), x = env * f, who = SEIKAKU[b[24] | 0] + "で" + (SEICHOU[b[65]] || "普通") + "のあなた";
  if (x > 0.3) return who + (env < 0 ? "には、のびのびと自分のペースで走れるこの環境が合いそうだ。" : "は、強い仲間と競い合うこの環境でぐんぐん伸びそうだ。");
  if (x < -0.3) return who + (env < 0 ? "には、競い合う相手が少なく、少し物足りないかもしれない。" : "には、競争の厳しいこの環境は、少し窮屈かもしれない。");
  return "";
}
var TIER_ENV = { elite: 1, strong: 0.6, mid: 0, weak: -0.6, club: -1 };
var TIER_BOOST = { elite: 60, strong: 40, mid: 20 };
// Round 16: 中学の強さ（スカウトはないので、入学する中学はランダムに決まる）
//   Round 17: 中学でも疲れずに練習できるようになり（弱い選手が軽い強度で練習する）、部員が大会の日に疲れていない分だけ全体が強くなったので、boost を一律 −110 下げて Round 16 の順位に合わせた（旧 −120/0/+150/+220）。
//   Round 20: 体ができあがるのが遅くなった（未成熟の差し引きが中2・中3で大きい）分、boost を一律 +70（−160/−40/+110/+180）して Round 19 の順位に合わせた。
//   weak 20% / mid 45% / strong 25% / elite 10%。中堅（mid）がいちばん多く、名門（elite）はめずらしい。
var CHU_TIER = {
  weak:   { p: 0.20, boost: -160, label: "部員の少ない中学" },
  mid:    { p: 0.45, boost: -40, label: "ふつうの中学" },
  strong: { p: 0.25, boost: 110,  label: "県大会上位常連の強豪中学" },
  elite:  { p: 0.10, boost: 180, label: "全国大会を狙う名門中学" }
};
var CHU_TIER_ORDER = ["weak", "mid", "strong", "elite"];
var CHU_TIER_FORCE = null; // 検証用：決めた強さにする
function rollChuTier() {
  if (CHU_TIER_FORCE) return CHU_TIER_FORCE;
  var u = R(), acc = 0;
  for (var i = 0; i < CHU_TIER_ORDER.length; i++) { acc += CHU_TIER[CHU_TIER_ORDER[i]].p; if (u < acc) return CHU_TIER_ORDER[i]; }
  return "mid";
}
function chuTierBlurb(t) { return (CHU_TIER[t] || CHU_TIER.mid).label; }
var BLURB = {
  kou: { elite: "全国高校駅伝の常連校。各地から有力選手が集まり、毎日が競争です。", strong: "全国大会を狙える強豪校。実力のある仲間が多いチームです。", mid: "県大会で上位を狙う中堅校。", weak: "部員の少ない公立校。のびのびと自分のペースで練習できます。" },
  dai: { elite: "1部リーグの上位常連。強い先輩・同期がそろい、駅伝で優勝を争います。", strong: "1部リーグの強豪。駅伝でも上位に絡むチームです。", mid: "1部リーグの中位校。", weak: "1部リーグ下位の大学。一般入試でも入れますが、駅伝では苦戦します。", club: "社会人も混ざる陸上クラブ。駅伝はなく、好きなメニューで走れます。", noek: "駅伝部のない大学。記録会や個人戦に集中できますが、駅伝には出ません（駅伝に駆り出されることもありません）。" },
  sha: { elite: "実業団駅伝の常連。トップ選手が集まる名門です。", strong: "上位を狙える実業団チーム。", mid: "中堅の実業団チーム。", weak: "駅伝の出場権を争う中堅チーム。", club: "地元企業に勤めながら市民クラブで走る道。実業団駅伝には出ません。" }
};
function offerCity(pid) { var c = SCHOOLDATA[pid].cities; return c[Math.floor(R() * c.length)]; }
function uniNameFor(pid, tier) {
  var taken = {}; for (var q = 1; q <= 35; q++) taken[ORIG.daikijo[q][0]] = 1;
  for (var tries = 0; tries < 30; tries++) {
    var suf = tier === "elite" || tier === "strong" ? ["大", "学院大", "体育大"][Math.floor(R() * 3)] : ["大", "経済大", "工業大", "学院大", "産業大"][Math.floor(R() * 5)];
    var n = offerCity(pid) + suf; if (!taken[n]) return n;
  }
  return offerCity(pid) + "総合大";
}
function mkOffer(nx, o, b) {
  o.ed = nx; o.env = TIER_ENV[o.tier] != null ? TIER_ENV[o.tier] : 0;
  if (o.noek) o.tier = o.tier || "weak";
  o.hint = fitHint(b, o.env);
  return o;
}
function genOffers(nx) {
  var b = G.buin[G.P], S = achievementPts(G.ed), n = nScoutOffers(S), offers = [], home = G.homePref || G.prefId, q;
  if (nx === "kou") {
    var cand = [];
    for (q = 1; q <= 47; q++) if (PREFDATA[q].ekiHrank <= 30) cand.push(q);
    cand.sort(function (a, c) { return PREFDATA[a].ekiH - PREFDATA[c].ekiH; });
    var med = []; for (q = 1; q <= 47; q++) med.push(PREFDATA[q].ekiH);
    med.sort(function (a, c) { return a - c; }); var m0 = med[23];
    cand = cand.slice(0, Math.max(6, Math.min(cand.length, 30 - Math.round(S * 1.2))));
    while (offers.length < n && cand.length) {
      var pi = cand.splice(Math.floor(R() * cand.length), 1)[0], P = PREFDATA[pi];
      var boost = Math.max(0, Math.min(70, Math.round(80 * (m0 - P.ekiH) / 300)));
      var tier = boost >= 50 ? "elite" : boost >= 30 ? "strong" : "mid";
      offers.push(mkOffer(nx, { kind: "scout", pref: pi, school: fuzzSchool(P.ekiHteam) + "高", tier: tier, boost: boost, rank: P.ekiHrank, blurb: BLURB.kou[tier] }, b));
    }
    offers.sort(function (a, c) { return a.rank - c.rank; });
    var pub = localSchoolNames(home, "kou", 40).filter(function (x) { return x.indexOf("虚") < 0 && x.indexOf("偽") < 0; });
    offers.push(mkOffer(nx, { kind: "open", pref: home, school: pub[Math.floor(R() * Math.min(10, pub.length))], tier: "weak", boost: -15, blurb: BLURB.kou.weak, label: "地元の公立校" }, b));
    offers.push(mkOffer(nx, { kind: "open", pref: home, school: pub[10 + Math.floor(R() * Math.min(10, pub.length - 10))], tier: "mid", boost: 0, blurb: BLURB.kou.mid, label: "地元の中堅校（一般入試）", def: true }, b));
  } else if (nx === "dai") {
    var tiers = [["elite", 2 + Math.floor(R() * 2), 60], ["strong", 4 + Math.floor(R() * 2), 40], ["mid", 7 + Math.floor(R() * 3), 20], ["mid", 9 + Math.floor(R() * 3), 12]];
    var used = {};
    for (var k = 0; k < n; k++) {
      var tr = tiers[Math.max(0, Math.min(3, 3 - Math.floor(S / 6) + k))]; // 実績が高いほど上位校から
      var pr = 1 + Math.floor(R() * 47);
      offers.push(mkOffer(nx, { kind: "scout", pref: pr, school: uniNameFor(pr, tr[0]), tier: tr[0], boost: tr[2], seed: tr[1], blurb: BLURB.dai[tr[0]] }, b));
    }
    offers.sort(function (a, c) { return a.seed - c.seed; });
    var pr1 = 1 + Math.floor(R() * 47), pr2 = 1 + Math.floor(R() * 47), pr3 = 1 + Math.floor(R() * 47);
    offers.push(mkOffer(nx, { kind: "open", pref: pr1, school: uniNameFor(pr1, "weak"), tier: "weak", boost: 0, seed: 14, blurb: BLURB.dai.weak, label: "一般入試で入れる1部の大学", def: true }, b));
    offers.push(mkOffer(nx, { kind: "open", pref: pr2, school: uniNameFor(pr2, "weak"), tier: "weak", boost: -10, noEkiden: true, blurb: BLURB.dai.noek, label: "駅伝部のない大学（一般入試）" }, b));
    offers.push(mkOffer(nx, { kind: "open", pref: pr3, school: offerCity(pr3) + "陸上クラブ", tier: "club", boost: -20, noEkiden: true, blurb: BLURB.dai.club, label: "駅伝に出ない陸上クラブ" }, b));
  } else if (nx === "sha") {
    var names = shuffled(TEAMNAMES.sha), tt = [["elite", 60], ["strong", 40], ["mid", 20], ["mid", 12]];
    for (var k2 = 0; k2 < n; k2++) {
      var tr2 = tt[Math.max(0, Math.min(3, 3 - Math.floor(S / 6) + k2))];
      offers.push(mkOffer(nx, { kind: "scout", pref: G.prefId, school: names[k2], tier: tr2[0], boost: tr2[1], blurb: BLURB.sha[tr2[0]] }, b));
    }
    offers.sort(function (a, c) { return c.boost - a.boost; });
    offers.push(mkOffer(nx, { kind: "open", pref: G.prefId, school: defaultTeamName("sha"), tier: "weak", boost: 0, blurb: BLURB.sha.weak, label: "一般応募で入れる実業団", def: true }, b));
    offers.push(mkOffer(nx, { kind: "open", pref: G.prefId, school: offerCity(1 + Math.floor(R() * 47)) + "市民ランナーズ", tier: "club", boost: -20, noEkiden: true, blurb: BLURB.sha.club, label: "駅伝に出ない市民クラブ" }, b));
  }
  return offers;
}
function defaultOfferIdx(offers) { for (var k = 0; k < offers.length; k++) if (offers[k].def) return k; return Math.max(0, offers.length - 1); }
// offerIdx: -1 または未指定＝自分から入れる標準の道（地元の中堅校など）。0以上＝G.offers の選択肢
function proceedEdition(teamName, offerIdx) {
  var ed = G.pendingEdition; if (!ed) return;
  G.pendingEdition = null;
  if (!G.offers || !G.offers.length) { G.offers = genOffers(ed); }
  var offers = G.offers, me = G.buin[G.P];
  var o = offers[(offerIdx >= 0 && offerIdx < offers.length) ? offerIdx : defaultOfferIdx(offers)];
  if (o.pref) G.prefId = o.pref;
  G.offers = null;
  startEdition(ed, me, teamName || o.school || defaultTeamName(ed), o.boost || 0, { noEkiden: o.noEkiden, env: o.env, seed: o.seed });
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
