// =====================================================================
//  大会
// =====================================================================
function setShiji() { for (var i = 1; i <= G.N; i++) G.buin[i][32] = G.buin[i][31]; } // 原作: buin[32] = buin[31]

// ---------------- 記録会（原作 frame95〜110） ----------------
function runKirokukai(e) {
  setShiji();
  var res = [];
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i], derenai = false;
    if (i === G.P) derenai = !isEntered(e) || (G.kihon[14] == 1 && b[18] > 119);
    else derenai = b[18] > 119; // 監督: ケガ人は欠場
    var row = { i: i, name: nameOf(i), gr: ED[G.ed].gradeLabel(b[7]), me: i === G.P, t: 599999, s: "---", pb: false };
    if (!derenai) {
      var t = trackTime(i, e.dist, false);
      row.t = t; row.s = fmtTime(e.dist, t);
      if (setPB(i, e.dist, t)) { row.pb = true; b[22] -= 3; b[22] -= 3; rekidaiAdd(i, e.dist, t); } // 原作: 自己新で調子-3、歴代入りでさらに-3
      addHist(i, "記録会　" + DIST_LABEL[e.dist], row.s, row.pb ? "自己新" : "");
    }
    res.push(row);
  }
  G.entries["done" + e.id] = true;
  var sorted = res.slice().sort(function (a, b) { return a.t - b.t; });
  sorted.forEach(function (r, k) { r.rank = r.t < 599999 ? k + 1 : "-"; });
  return { kind: "kiroku", title: "記録会　　　" + DIST_LABEL[e.dist], dist: e.dist, rows: res, sorted: sorted };
}

// ---------------- 個人戦（原作インカレ frame130〜150 方式） ----------------
// 自分は出場種目を選べる。残り枠は監督が予想タイム順で割り当て（1人1種目、各種目3人）。
function meetEligible(e, dist, i) {
  var m = MEET[e.key];
  if (!m.needQual) return true;
  var q = G.qual["meet_" + e.key] || [];
  return q.some(function (x) { return x.uid === G.buin[i][0] && x.dist === dist; });
}
function meetEntries(e, playerDist) {
  var m = MEET[e.key], taken = {}, ent = {};
  m.dists.forEach(function (d) { ent[d] = []; });
  if (playerDist && meetEligible(e, playerDist, G.P) && G.buin[G.P][18] < 180) { ent[playerDist].push(G.P); taken[G.P] = 1; }
  m.dists.forEach(function (d) {
    var c = [];
    for (var i = 1; i <= G.N; i++) if (!taken[i] && i !== G.P && G.buin[i][18] < 120 && meetEligible(e, d, i)) c.push(i);
    c.sort(function (a, b) { return trackTime(a, d, true, true) - trackTime(b, d, true, true); });
    while (ent[d].length < 3 && c.length) { var x = c.shift(); ent[d].push(x); taken[x] = 1; }
  });
  return ent;
}
function runMeet(e, playerDist) {
  setShiji();
  var m = MEET[e.key], ent = meetEntries(e, playerDist);
  var ourSlot = G.ed === "dai" ? G.dai.seed : 8;
  var names = rivalNames16(ourSlot);
  var out = { kind: "meet", title: m.name, events: [] };
  var mult = ED[G.ed].ref * (1 + m.lvl);
  var nextQ = [];
  m.dists.forEach(function (d) {
    var list = [];
    for (var k = 1; k <= 48; k++) list[k] = { k: k, t: Math.floor(rivalMeetTime(d, k) * mult), team: names[Math.floor((k - 1) / 3) + 1], who: "" };
    ent[d].forEach(function (i, n) {
      var t = trackTime(i, d, true);
      var k = (ourSlot - 1) * 3 + n + 1;
      list[k] = { k: k, t: t, team: G.teamName, who: nameOf(i), i: i, me: i === G.P };
    });
    // 自校の空き枠（3人未満）は不参加
    for (var n2 = ent[d].length; n2 < 3; n2++) list[(ourSlot - 1) * 3 + n2 + 1] = null;
    var arr = list.filter(function (x) { return x; });
    arr.sort(function (a, b) { return a.t - b.t; });
    arr.forEach(function (r, idx) {
      r.rank = idx + 1; r.s = fmtTime(d, r.t);
      if (r.i) {
        var pb = setPB(r.i, d, r.t);
        if (pb) { G.buin[r.i][22] -= 5; rekidaiAdd(r.i, d, r.t); } // 原作 rekiinka: 自己新で調子-5
        addHist(r.i, m.name + "　" + DIST_LABEL[d], r.s, r.rank + "位" + (pb ? "（自己新）" : ""));
        if (m.qualTop && r.rank <= m.qualTop) nextQ.push({ uid: G.buin[r.i][0], dist: d });
        if (m.qualTime && r.t <= m.qualTime[d]) nextQ.push({ uid: G.buin[r.i][0], dist: d });
      }
    });
    out.events.push({ dist: d, rows: arr });
  });
  if (m.next) {
    // 県総体と県通信など、複数大会の出場権を合算する
    var key = "meet_" + m.next, have = G.qual[key] || [];
    nextQ.forEach(function (e) {
      if (!have.some(function (x) { return x.uid === e.uid && x.dist === e.dist; })) have.push(e);
    });
    G.qual[key] = have;
    out.qualMsg = nextQ.some(function (x) { return x.uid === G.buin[G.P][0]; }) ? "★ " + MEET[m.next].name + " の出場権を獲得！" : "";
  }
  G.entries["done" + e.id] = true;
  return out;
}
function rivalNames16(ourSlot) {
  var names = [null];
  if (G.ed === "dai") { for (var s = 1; s <= 16; s++) names[s] = teamName36(G.dai.order[s]); return names; }
  var p = 0;
  for (var s2 = 1; s2 <= 16; s2++) { if (s2 === ourSlot) names[s2] = G.teamName; else { names[s2] = G.pool[p % G.pool.length].d[0]; p++; } }
  return names;
}

// ---------------- クロカン・ハーフ（原作 frame115〜127 方式、80人） ----------------
function runRoad(e) {
  setShiji();
  var r = ROAD[e.key], sc = r.type === "xc" ? r.km / 8 : 1, mult = ED[G.ed].ref * (1 + r.lvl);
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
