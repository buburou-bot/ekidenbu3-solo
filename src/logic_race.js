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
  if (dGrade(dist) && G.buin[i][7] !== dGrade(dist)) return false; // 1年1500m・2年1500m・3年3000m は、その学年だけ
  if (m.grade && G.buin[i][7] !== m.grade) return false; // 国体県予選・少年B：対象の学年だけ
  if (m.sel) return natSelected(e, dist, i); // ジュニアオリンピック・国体：県代表に選ばれた人だけ
  if (m.world) return i === G.P && worldDistsOf(m.comp).indexOf(dist) >= 0; // 世界陸上・五輪は日本代表に選ばれた種目だけ（自分のみ）
  if (m.entryStd) return jncEligible(dist, i); // 日本選手権（大学・高校）は申込資格記録が必要
  if (!m.needQual) return true;
  var q = G.qual["meet_" + e.key] || [];
  return q.some(function (x) { return x.uid === G.buin[i][0] && x.dist === dist; });
}
function meetMaxEv(m) { return m.maxEv || 1; }
function normDists(pd) { return !pd ? [] : (Array.isArray(pd) ? pd.slice() : [pd]); }
function meetUsedKey(e) { return G.year + ":" + e.key; }
function meetUsedList(i, e) {
  var bag = (G.meetUsed && G.meetUsed[meetUsedKey(e)]) || {};
  return bag[G.buin[i][0]] || [];
}
function meetMarkUsed(i, dist, e) {
  G.meetUsed = G.meetUsed || {};
  var k = meetUsedKey(e), uid = G.buin[i][0];
  G.meetUsed[k] = G.meetUsed[k] || {};
  var L = G.meetUsed[k][uid] = G.meetUsed[k][uid] || [];
  if (L.indexOf(dist) < 0) L.push(dist);
}
function meetPlayerCanEnter(e, d) {
  if (!(meetEligible(e, d, G.P) && G.buin[G.P][18] < 180)) return false;
  var used = meetUsedList(G.P, e), m = MEET[e.key];
  if (used.indexOf(d) >= 0) return false;
  if (used.some(function (x) { return dBase(x) === dBase(d); })) return false;
  if (used.length >= meetMaxEv(m)) return false;
  return true;
}
function coachScore(i, d) { return trackTime(i, d, true, true) / trackBase(d, 300, 300, 300, 300); } // 種目間で比べられる得意度（小さいほど得意）
function gradeEventPending(e, i) { // 同じ大会のあとの日に、その選手の学年別種目（1年1500m など）が残っている
  if (!e || !e.dist || !G.sched) return false;
  var g = G.buin[i][7], cur = dayOrd(e.day);
  return G.sched.some(function (o) {
    return o.kind === "meet" && o.key === e.key && o.dist && dGrade(o.dist) === g && dayOrd(o.day) > cur && !G.entries["done" + o.id];
  });
}
function meetEntries(e, playerDists) {
  var m = MEET[e.key], ent = {}, cnt = {}, where = {}, maxEv = meetMaxEv(m), dl = meetDayDists(e);
  dl.forEach(function (d) { ent[d] = []; });
  if (m.world) { // 日本代表は自分だけ（部員は出ない）
    var wd = [];
    normDists(playerDists).forEach(function (d) { if (dl.indexOf(d) >= 0 && wd.indexOf(d) < 0 && wd.length < maxEv && meetPlayerCanEnter(e, d)) wd.push(d); });
    wd.forEach(function (d) { ent[d].push(G.P); });
    return ent;
  }
  for (var s = 1; s <= G.N; s++) {
    var used = meetUsedList(s, e);
    if (used.length) { cnt[s] = used.length; where[s] = used.slice(); }
  }
  var pds = [];
  var already = meetUsedList(G.P, e).length;
  normDists(playerDists).forEach(function (d) { if (dl.indexOf(d) >= 0 && pds.indexOf(d) < 0 && already + pds.length < maxEv && meetPlayerCanEnter(e, d) && !pds.some(function (x) { return dBase(x) === dBase(d); })) pds.push(d); });
  pds.sort(function (a, b) { return dl.indexOf(a) - dl.indexOf(b); });
  pds.forEach(function (d) { ent[d].push(G.P); });
  cnt[G.P] = 99; // 自分の種目は自分で選ぶ（監督は追加しない）
  var TM = m.teamMax || 3; // 1種目に出す部員の数（通常は3人まで）
  function sameBase(i, d) { return (where[i] || []).some(function (w) { return dBase(w) === dBase(d); }); } // 1500m と 1年1500m の両方には出ない
  function holdGrade(i, d) { // 1年1500m などが残っている1年生は、同じ1500mと、出場上限いっぱいになる出場を後回しにする
    if (dGrade(d) || !gradeEventPending(e, i)) return false;
    if (dBase(d) === "1500") return true;
    return (cnt[i] || 0) >= Math.min(maxEv, 2) - 1;
  }
  function cands(d, ok) {
    var c = [];
    for (var i = 1; i <= G.N; i++) if (i !== G.P && ent[d].indexOf(i) < 0 && G.buin[i][18] < 120 && meetEligible(e, d, i) && !sameBase(i, d) && !holdGrade(i, d) && ok(i)) c.push(i);
    return c;
  }
  function put(d, i) { ent[d].push(i); cnt[i] = (cnt[i] || 0) + 1; (where[i] = where[i] || []).push(d); }
  var cap = Math.min(maxEv, 2);
  // 学年別種目（1年1500m など）は先に、その学年の選手で枠を埋める
  dl.filter(function (d) { return dGrade(d); }).forEach(function (d) {
    var c = cands(d, function (i) { return (cnt[i] || 0) < cap; });
    c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
    while (ent[d].length < TM && c.length) put(d, c.shift());
  });
  if (maxEv <= 1) { // 従来: 1人1種目
    dl.forEach(function (d) {
      if (dGrade(d)) return;
      var c = cands(d, function (i) { return !cnt[i]; });
      c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
      while (ent[d].length < TM && c.length) put(d, c.shift());
    });
    return ent;
  }
  // A: まず各種目の本命2人（1人1種目目）。1枠は「兼ねる選手」用にあけておく
  dl.forEach(function (d) {
    if (dGrade(d)) return;
    var c = cands(d, function (i) { return !cnt[i]; });
    c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
    while (ent[d].length < Math.min(2, TM) && c.length) put(d, c.shift());
  });
  // B: 空いた枠は、隣の種目に出る選手が兼ねる（800+1500、1500+3000/5000）。得意度の高い順
  // 日程が種目ごとに分かれたあとは、同じ大会のこれまでの出場種目を隣とみなす
  var allD = m.dists;
  dl.forEach(function (d) {
    var di = allD.indexOf(d);
    while (ent[d].length < TM) {
      var c = cands(d, function (i) { return cnt[i] >= 1 && cnt[i] < cap && where[i].some(function (w) { return Math.abs(allD.indexOf(w) - di) === 1 || dGrade(w); }); });
      if (!c.length) break;
      c.sort(function (a, b) { return coachScore(a, d) - coachScore(b, d); });
      put(d, c.shift());
    }
  });
  // C: それでも空くなら、まだどこにも出ていない選手
  dl.forEach(function (d) {
    var c = cands(d, function (i) { return !cnt[i]; });
    c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
    while (ent[d].length < TM && c.length) put(d, c.shift());
  });
  return ent;
}
// ---------------- 予選→決勝（800m / 1500m） ----------------
// 準決勝はなし。1ラウンド目（予選）は各組上位 auto 人＋それ以外のタイム上位で total 人が決勝へ。
var HEAT_CFG = { "800": { size: 8, auto: 1, total: 8 }, "1500": { size: 8, auto: 2, total: 12 } };
function heatCfg(m, d) { var p = planFor(m, d); return p.length > 1 ? p[0] : null; }
// ラウンド構成。予選→決勝（従来）、世界陸上・五輪は実際の方式（予選→準決勝→決勝、五輪は敗者復活あり）。kind: heat/rep/semi/final
function planFor(m, d) {
  if (m.world) return WORLD.ev[m.comp][d].plan;
  if (m.tr && m.tr.indexOf(d) >= 0) return [{ kind: "final", name: "決勝（タイムレース）", tr: true, size: m.trSize || 16 }]; // Round 18: タイムレース決勝（何組かに分けて走り、全体のタイム順で順位を決める。予選なし）
  var c = (m.heats && HEAT_CFG[d]) ? HEAT_CFG[d] : null;
  return c ? [{ kind: "heat", name: "予選", size: c.size, auto: c.auto, total: c.total }, { kind: "final", name: "決勝" }] : [{ kind: "final", name: "決勝" }];
}
function roundSpec(D) { return D.plan[D.stage]; }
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
      arr[k] = Math.floor(prefTime(G.ed, d, pr) * sc * (DIST_GF[d] || 1) * (1 + (R() - 0.5) * 0.012));
    }
    // どのチームがどの順位かはランダム
    var ts = arr.slice(1);
    for (k = ts.length - 1; k > 0; k--) { var j = Math.floor(R() * (k + 1)); var tmp = ts[k]; ts[k] = ts[j]; ts[j] = tmp; }
    for (k = 1; k <= n; k++) arr[k] = ts[k - 1];
  } else {
    var mult = (m.refOne ? 1 : ED[G.ed].ref) * (1 + m.lvl);
    for (k = 1; k <= n; k++) arr[k] = Math.floor(rivalMeetTime(d, k) * mult);
  }
  return arr;
}
function meetStart(e, playerDists) {
  setShiji();
  var m = MEET[e.key], ent = meetEntries(e, playerDists);
  var n = meetFieldN(m), nTeams = n / 3;
  var ourSlot = (m.nat || m.kyosen) ? 0 : G.ed === "dai" ? G.dai.seed : nTeams;
  var names = (m.world || m.nat || m.kyosen) ? null : rivalNamesN(nTeams, ourSlot, m.national);
  var dayDists = meetDayDists(e);
  var M = { e: e, m: m, D: {}, playerDist: null, playerDists: [], out: { kind: "meet", title: m.name + (e.dist ? "　" + DIST_LABEL[e.dist] : ""), events: [] } };
  dayDists.forEach(function (d) {
    var field = [], plan = planFor(m, d);
    if (m.world) { // 実際の世界大会の出場者（国名）。タイムは各ラウンドの実測分布から割り当てる（assignWorldTimes）
      var ev0 = WORLD.ev[m.comp][d].stages[0];
      for (var w = 0; w < ev0.t.length; w++) field.push({ team: ev0.nat[w], teamSlot: 0, who: "", base: ev0.t[w], wk: w + 1, bias: (R() + R() + R() - 1.5) * 0.25 });
      ent[d].forEach(function (i) { field.push({ team: "日本", teamSlot: 0, who: nameOf(i), i: i, me: i === G.P, base: 0 }); });
    } else if (m.nat) { // ジュニアオリンピック・国体：各都道府県の代表
      natField(e, d).forEach(function (x, k) { field.push({ team: x.team, teamSlot: k + 1, who: "", base: x.base }); });
      ent[d].forEach(function (i) { field.push({ team: i === G.P ? G.teamName : G.teamName, teamSlot: 0, who: nameOf(i), i: i, me: i === G.P, base: 0 }); });
    } else if (m.kyosen) { // 国体県予選：その県の中3＋高1
      kyosenField(e, d).forEach(function (x, k) { field.push({ team: x.team, teamSlot: k + 1, who: "", base: x.base }); });
      ent[d].forEach(function (i) { field.push({ team: G.teamName, teamSlot: 0, who: nameOf(i), i: i, me: i === G.P, base: 0 }); });
    } else {
      var base = rivalBaseTimes(e, d);
      for (var k = 1; k <= n; k++) field.push({ team: names[Math.floor((k - 1) / 3) + 1], teamSlot: Math.floor((k - 1) / 3) + 1, who: "", base: base[k] });
      field = field.filter(function (x) { return x.teamSlot !== ourSlot; });
      ent[d].forEach(function (i) { field.push({ team: G.teamName, teamSlot: ourSlot, who: nameOf(i), i: i, me: i === G.P, base: 0 }); });
    }
    var D = { dist: d, field: field, plan: plan, cfg: plan.length > 1 ? plan[0] : null, stage: 0, alive: field.slice(), bye: null, rounds: [], done: false, prep: null };
    M.D[d] = D;
    if (ent[d].indexOf(G.P) >= 0) M.playerDists.push(d);
  });
  M.playerDist = M.playerDists.length ? M.playerDists[0] : null;
  dayDists.forEach(function (d) { if (M.playerDists.indexOf(d) < 0) while (!M.D[d].done) { meetPrepRound(M.D[d]); meetRunRound(M, M.D[d]); } });
  return M;
}
// 自分の次の種目へ進める（なければ false）。1種目目の疲労・調子はそのまま次の種目に持ち越す（trackTime/sijiire は b[21],b[22] を使う）
function meetAdvance(M) {
  var k = M.playerDists.indexOf(M.playerDist);
  if (k < 0 || k + 1 >= M.playerDists.length) return false;
  M.playerDist = M.playerDists[k + 1];
  if (M.m.world) worldRest(2); // 種目の間は2日あく
  meetPrepRound(M.D[M.playerDist]);
  return true;
}
function roundName(D) { return roundSpec(D).name; }
function isHeatRound(D) { return roundSpec(D).kind !== "final"; }
function meetPrepRound(D) { // 組分け（予選・準決勝はタイム順のスネーク配分）
  var d = D.dist, alive = D.alive.slice(), spec = roundSpec(D);
  if (!isHeatRound(D)) {
    if (spec.tr && alive.length > spec.size) { // タイムレース決勝：速い人ほど後の組（組の人数はそろえる）
      alive.forEach(function (en) { en.seed = en.i ? trackTime(en.i, d, true, true) : (en.lastT || en.base); });
      alive.sort(function (a, b) { return a.seed - b.seed; });
      var HN = Math.ceil(alive.length / spec.size), per = Math.ceil(alive.length / HN), hs2 = [];
      for (var q = 0; q < HN; q++) hs2.unshift(alive.slice(q * per, (q + 1) * per));
      D.prep = { heats: hs2.filter(function (h) { return h.length; }) };
      return D.prep;
    }
    D.prep = { heats: [alive] }; return D.prep;
  }
  alive.forEach(function (en) { en.seed = en.i ? trackTime(en.i, d, true, true) : (en.lastT || en.base); });
  alive.sort(function (a, b) { return a.seed - b.seed; });
  var H = spec.nh || Math.ceil(alive.length / spec.size), heats = [];
  for (var h = 0; h < H; h++) heats.push([]);
  alive.forEach(function (en, idx) { var row = Math.floor(idx / H), pos = idx % H; heats[row % 2 === 0 ? pos : H - 1 - pos].push(en); });
  D.prep = { heats: heats };
  return D.prep;
}
// 世界陸上・五輪の相手：そのラウンドの実測タイム（昇順）を、強さ順（実測の予選順位＋ゆらぎ）に割り当てる。
// そのラウンドの相手タイム（昇順）。ペースが遅い戦術的なラウンド（五輪の5000m決勝など）でも、同じ順位の選手が
// 世界陸上・五輪の「同じかそれ以前のラウンド」で出した記録より遅くならないようにする（選手の実力を超えて遅い決勝にしない）
var _wrt = {}, KIND_ORD = { heat: 0, rep: 1, semi: 2, final: 3 };
function worldRoundTimes(comp, dist, stage) {
  var key = comp + dist + stage;
  if (_wrt[key]) return _wrt[key];
  var cur = WORLD.ev[comp][dist], ko = KIND_ORD[cur.plan[stage].kind], lists = [];
  ["wch", "oly"].forEach(function (c) {
    var ev = WORLD.ev[c][dist];
    ev.plan.forEach(function (sp, s) { if (KIND_ORD[sp.kind] <= ko) lists.push(ev.stages[s].t.slice().sort(function (a, b) { return a - b; })); });
  });
  var own = cur.stages[stage].t.slice().sort(function (a, b) { return a - b; });
  return (_wrt[key] = own.map(function (x, j) { var m = x; lists.forEach(function (l) { if (j < l.length && l[j] < m) m = l[j]; }); return m; }));
}
function assignWorldTimes(M, D) {
  var L = worldRoundTimes(M.m.comp, D.dist, D.stage), rivals = [];
  D.prep.heats.forEach(function (hs) { hs.forEach(function (en) { if (!en.i) rivals.push(en); }); });
  rivals.forEach(function (en) { en.sc = en.wk * Math.exp(en.bias + 0.18 * (R() + R() + R() - 1.5)); });
  rivals.sort(function (a, b) { return a.sc - b.sc; });
  rivals.forEach(function (en, j) {
    var t = j < L.length ? L[j] : L[L.length - 1] * (1 + 0.004 * (j - L.length + 1));
    en.wt = Math.floor(t * (1 + (R() - 0.5) * 0.0008));
  });
}
function worldRest(days) { var b = G.buin[G.P]; b[21] = Math.max(0, b[21] - 18 * days); }
function meetRunRound(M, D) { // 現在のラウンドを実行（自分の指示は b[31] を setShiji で取り込む）
  var d = D.dist, m = M.m, spec = roundSpec(D), heatRound = isHeatRound(D), rname = spec.name;
  setShiji();
  if (!D.prep) meetPrepRound(D);
  if (m.world) assignWorldTimes(M, D);
  var heats = D.prep.heats, res = { name: rname, heat: heatRound, heats: [], kind: spec.kind, nextName: heatRound ? D.plan[D.stage + (spec.toRep ? 2 : 1)].name : "", repName: spec.toRep ? D.plan[D.stage + 1].name : "" };
  var all = [];
  heats.forEach(function (hs, hi) {
    hs.forEach(function (en) {
      var t = en.i ? trackTime(en.i, d, true) : (m.world ? en.wt : Math.floor(en.base * (1 + (heatRound ? 0.012 : 0) + (R() - 0.5) * 0.01)));
      en.t = t; en.lastStage = D.stage; en.lastT = t; en.adv = null;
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
  if (spec.tr) { // タイムレース：順位は全組のタイム順
    all.slice().sort(function (a, b) { return a.t - b.t; }).forEach(function (en, k) { en.roundRank = k + 1; });
    res.tr = true;
    res.heats.forEach(function (h) { h.rows.sort(function (a, b) { return a.t - b.t; }); });
  }
  var meAdv = null;
  if (heatRound) {
    var adv = [], rest = [];
    res.heats.forEach(function (h) { h.rows.forEach(function (en, r) { if (r < spec.auto) { en.adv = "auto"; adv.push(en); } else rest.push(en); }); });
    rest.sort(function (a, b) { return a.t - b.t; });
    if (spec.toRep) { // 五輪の予選：着順通過者は準決勝へ、残りは敗者復活戦へ
      D.bye = adv; rest.forEach(function (en) { en.adv = "rep"; }); D.alive = rest.slice();
    } else {
      var total = Math.max(spec.total, adv.length);
      while (adv.length < total && rest.length) { var x = rest.shift(); x.adv = "q"; adv.push(x); }
      rest.forEach(function (en) { en.adv = null; });
      D.alive = (D.bye || []).concat(adv); D.bye = null;
    }
    D.stage++; D.prep = null;
    if (m.world && D.alive.some(function (en) { return en.me; })) worldRest(spec.gap || 2); // 次のラウンドまで日があく
  } else {
    D.done = true; D.prep = null;
  }
  // このラウンドの結果を保存（通過の印 adv は次のラウンドで書き換わるので、その時点の写しを持つ）
  res.heats = res.heats.map(function (h) { return { no: h.no, rows: h.rows.map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, t: en.t, roundRank: en.roundRank, rank: en.roundRank, adv: en.adv || null }; }) }; });
  // 履歴（自分のみ）
  all.forEach(function (en) {
    if (en.i === G.P) {
      var note = heatRound ? (en.roundNo + "組" + en.roundRank + "着" + (en.adv === "rep" ? "（" + res.repName + "へ）" : en.adv ? "（" + res.nextName + "進出）" : "（" + rname + "敗退）")) : (en.roundRank + "位");
      addHist(en.i, m.name + "　" + DIST_LABEL[d] + (D.cfg ? "　" + rname : ""), fmtTime(d, en.t), note + (en.pbNow ? "（自己新）" : ""));
    }
    en.pbNow = false;
  });
  D.rounds.push(res);
  meetAuto(M, D);
  return res;
}
// 自分が敗退したラウンド以降、また自分が免除（予選で着順通過→敗者復活戦）のラウンドは自動で進める
function meetAuto(M, D) {
  if (D._auto) return; D._auto = true;
  var hasMe = D.field.some(function (en) { return en.me; });
  while (!D.done && hasMe) {
    var inA = D.alive.some(function (en) { return en.me; }), inBye = (D.bye || []).some(function (en) { return en.me; });
    if (!inA && !inBye) { meetPrepRound(D); meetRunRound(M, D); }
    else if (!inA && inBye && roundSpec(D).kind === "rep") { meetPrepRound(D); meetRunRound(M, D); }
    else break;
  }
  D._auto = false;
}
function meetPlayerRound(M) { var D = M.D[M.playerDist]; if (!D.prep) meetPrepRound(D); var r = meetRunRound(M, D); return r; }
function meetStandings(D) { // 総合順位: 進んだラウンドが先のほうが上位、同じラウンドでは記録順
  var arr = D.field.slice().sort(function (a, b) { return ((b.lastStage == null ? -1 : b.lastStage) - (a.lastStage == null ? -1 : a.lastStage)) || (a.lastT - b.lastT); });
  arr.forEach(function (en, k) { en.rank = k + 1; });
  return arr;
}
function e0key(M) { return M.e.key; }
function meetFinish(M) {
  var m = M.m, out = M.out, nextQ = [], myRanks = [];
  meetDayDists(M.e).forEach(function (d) {
    var D = M.D[d], arr = meetStandings(D);
    var rows = arr.map(function (en) {
      var t = en.lastT, fin = en.lastStage === D.plan.length - 1;
      return { rank: en.rank, team: en.team, who: en.who, i: en.i, me: en.me, t: t, s: fmtTime(d, t), note: fin ? (D.cfg ? "決勝" : "") : D.plan[en.lastStage].name + "敗退" };
    });
    arr.forEach(function (en) {
      if (!en.i) return;
      var uid = G.buin[en.i][0];
      if (m.qualTop && en.rank <= m.qualTop) nextQ.push({ uid: uid, dist: d });
      if (m.qualTime && en.tBest <= m.qualTime[d]) nextQ.push({ uid: uid, dist: d });
      if (en.me) myRanks.push(en.rank);
      if (en.rank === 1 && ((m.kyosen) || (e0key(M) === "kou_ken" && d === "5000"))) natWinSet(m.kyosen ? "B" : "A", en.i); // 国体の選考：県予選・県高校総体5000mの優勝者
      meetMarkUsed(en.i, d, M.e);
    });
    out.events.push({ dist: d, rows: rows, rounds: D.rounds.map(function (r) { return { name: r.name, heat: r.heat, tr: r.tr, heats: r.heats.map(function (h) { return { no: h.no, rows: h.rows.map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, s: fmtTime(d, en.t), rank: en.roundRank, adv: en.adv || null }; }) }; }) }; }) });
  });
  if (m.world) worldRecord(M);
  else if (myRanks.length) scoutNote(m, Math.min.apply(null, myRanks), M.e.key); // 2種目に出ても、スカウト評価は良い方の順位1回分
  if (m.jnc) jncRecord(M);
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
function scoutNote(m, rank, meetKey) {
  if (G.ed !== "chu" && G.ed !== "kou" && G.ed !== "dai") return;
  var p = rank === 1 ? 4 : rank <= 3 ? 3 : rank <= 8 ? 2 : rank <= 16 ? 1 : 0;
  if (m === MEET.chu_chiku || m === MEET.kou_chiku) p = rank === 1 ? 2 : rank <= 3 ? 1 : 0; // 地区・ブロックは評価を控えめに
  if (m === MEET.chu_zenchu || m === MEET.kou_ih) p += 2 + (rank <= 8 ? 3 : 0);
  if (m.nat) p += 2 + (rank <= 8 ? 2 : 0); // ジュニアオリンピック・国体（県代表）
  if (m === MEET.dai_inkare) p = rank === 1 ? 6 : rank <= 3 ? 4 : rank <= 8 ? 2 : rank <= 16 ? 1 : 0;
  if (meetKey) { // 種目ごとに日が分かれた大会では、いちばん良い順位の1回分だけ残す
    G.scoutMeet = G.scoutMeet || {};
    var sk = G.year + ":" + meetKey, prev = G.scoutMeet[sk] || 0;
    if (p <= prev) return;
    G.scoutPts = (G.scoutPts || 0) + (p - prev);
    G.scoutMeet[sk] = p;
    return;
  }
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
      addHist(x.i, r.name + (r.type === "xc" ? "（" + r.km + "km）" : r.km === 21.0975 ? "（ハーフ）" : ""), x.s, note);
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
  berus2 = Math.floor(berus2 * sc);
  if (predict) return berus2;
  return sijiire(i, berus2, r.type === "xc" ? 12 * sc : 21.1);
}
