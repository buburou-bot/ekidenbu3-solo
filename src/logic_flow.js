// =====================================================================
//  日程・進行
// =====================================================================
function buildSchedule(ed) {
  var L = [];
  function K(day, dist) { L.push({ day: day, kind: "kiroku", dist: dist }); }
  function E(day, key) { L.push({ day: day, kind: "ekiden", key: key }); }
  function M(day, key) { L.push({ day: day, kind: "meet", key: key }); }
  function Rd(day, key) { L.push({ day: day, kind: "road", key: key }); }
  if (ed === "chu") {
    K(109, "800"); K(116, "1500"); K(125, "3000"); K(144, "1500"); K(165, "800"); K(179, "3000");
    M(200, "chu_ken"); M(231, "chu_zenchu");
    K(256, "3000"); K(266, "1500"); K(277, "800"); K(291, "5000");
    E(305, "chu_ken"); K(327, "3000"); E(347, "chu_zen");
    Rd(25, "chu_xc"); K(53, "1500"); K(73, "3000");
  } else if (ed === "kou") {
    K(102, "5000"); K(109, "1500"); K(116, "800"); K(123, "10000");
    M(151, "kou_ken"); M(172, "kou_chiku"); K(193, "5000"); M(214, "kou_ih");
    K(257, "1500"); K(270, "5000"); K(285, "800"); K(292, "10000");
    E(306, "kou_ken"); K(327, "5000"); E(355, "kou_zen");
    K(18, "half"); Rd(46, "kou_xc"); K(74, "5000");
  } else if (ed === "dai") {
    // 原作 nittei / taitai をそのまま使用（２部駅伝・新年度を除く）＋ 800m 記録会を追加
    for (var n = 1; n <= 39; n++) {
      var t = ORIG.taitai[n], d = ORIG.nittei[n];
      if (t >= 101 && t <= 104) K(d, ["1500", "5000", "10000", "half"][t - 101]);
      else if (t === 31) M(d, "dai_inkare");
      else if (t === 24) Rd(d, "dai_xc");
      else if (t === 25) Rd(d, "dai_half");
      else if (t >= 1 && t <= 16) E(d, t);
    }
    K(120, "800"); K(169, "800"); K(238, "800"); K(313, "800");
  } else if (ed === "sha") {
    K(109, "1500"); K(116, "800"); K(123, "10000"); K(130, "5000");
    M(163, "sha_nihon"); K(192, "5000"); K(200, "10000");
    M(263, "sha_jitsu"); K(277, "800"); K(291, "5000");
    E(307, "sha_east"); K(332, "10000"); K(340, "5000");
    E(1, "sha_ny"); Rd(32, "sha_half"); K(67, "half");
  }
  // 年度順（4/1 起点）に並べる
  L.forEach(function (e) { e.ord = e.day >= 91 ? e.day - 91 : e.day + 274; });
  L.sort(function (a, b) { return a.ord - b.ord; });
  L.forEach(function (e, idx) { e.id = idx; });
  return L;
}
function eventLabel(e) {
  if (e.kind === "kiroku") return "記録会　" + DIST_LABEL[e.dist];
  if (e.kind === "ekiden") return ekidenSpec(e.key).name;
  if (e.kind === "meet") return MEET[e.key].name;
  if (e.kind === "road") return ROAD[e.key].name;
}
function dayOrd(d) { return d >= 91 ? d - 91 : d + 274; }

// ---------------- 新規ゲーム ----------------
function newGame(sei, mei, school) {
  G = {
    ver: 1, ed: "chu", edYear: 1, year: 1, day: 91, N: 0, P: 0, buin: [null],
    kihon: [], coachKihon: [], teamName: school || "桜ヶ丘中", career: [],
    hist: [], reki: {}, kukanRec: {}, log: [], qual: {}, entries: {}, pref: {},
    coachPtr: 0, sched: [], pool: [], dai: null, ended: false, lastNY: 0, uid: 1
  };
  for (var k = 0; k <= 40; k++) { G.kihon[k] = 0; G.coachKihon[k] = 0; }
  // 原作の初期設定値（kihon[19]=5, [21]=4, [22]=6, ローテ 1..5番）
  G.kihon[19] = 5; G.kihon[21] = 4; G.kihon[22] = 6;
  // 自分の設定（初期値：ケガをしたら自動でリハビリ・休み、治ったら自動復帰。設定画面で変更可）
  G.kihon[14] = 1; G.kihon[15] = 1; G.kihon[16] = 1; G.kihon[17] = 1; G.kihon[18] = 1;
  G.kihon[25] = 1; G.kihon[26] = 1; G.kihon[27] = 5; G.kihon[28] = 9; G.kihon[29] = 2; G.kihon[30] = 6;
  // 監督（チームメイト用）設定：ケガ時は自動でリハビリ・休み、治れば自動復帰
  G.coachKihon[15] = 1; G.coachKihon[16] = 1; G.coachKihon[17] = 1; G.coachKihon[18] = 1; G.coachKihon[20] = 8; G.coachKihon[22] = 5;
  var p = makePlayer(sei, mei);
  startEdition("chu", p, school);
  G.log = [];
  return G;
}
function coachRotation() { // 監督のローテ：スピ→スタ→精神→スタ→スピ、強度はチーム平均能力で決定
  var sum = 0, n = 0;
  for (var i = 1; i <= G.N; i++) if (i !== G.P) { sum += sumStat(i) / 3; n++; }
  var lv = Math.max(1, Math.min(4, Math.floor((sum / Math.max(1, n) + 20) / 100) + 1));
  return [lv, 4 + lv, 8 + lv, 4 + lv, lv];
}
function startEdition(ed, player, teamName) {
  var e = ED[ed];
  G.ed = ed; G.edYear = 1; G.teamName = teamName;
  player[7] = 1; player[28] = player[28] || 1; player[20] = 1;
  var mem = [player];
  // 学年ごとの人数（中学・高校: 10人 / 大学: 23人＝6人×3学年＋同期5人 / 社会人: 23人）
  var dist;
  if (ed === "chu" || ed === "kou") dist = [3, 3, 4];
  else if (ed === "dai") dist = [5, 6, 6, 6];
  else dist = [4, 4, 3, 3, 3, 2, 2, 2];
  for (var g = 0; g < dist.length; g++) for (var c = 0; c < dist[g]; c++) mem.push(makeMember(ed, g + 1));
  setRoster(mem);
  G.sched = buildSchedule(ed);
  G.pool = ed === "dai" ? [] : genTeamPool(ed);
  G.entries = {}; G.qual = {}; G.pref = {};
  if (!G.reki[ed]) G.reki[ed] = {};
  if (ed === "dai") initLeague();
  assignGroups();
  G.career.push({ ed: ed, team: teamName, year: G.year });
  tyouseiire();
}
function setRoster(mem) {
  var player = null;
  mem.forEach(function (b) { if (G.P && b === G.buin[G.P]) player = b; });
  if (!player) player = mem[0];
  mem.sort(function (a, b) { return b[7] - a[7] || (a[0] - b[0]); });
  G.buin = [null].concat(mem);
  G.N = mem.length;
  for (var i = 1; i <= G.N; i++) if (G.buin[i] === player) G.P = i;
}
function assignGroups() { // 監督の区分け：能力上位半分が1軍
  var idx = [];
  for (var i = 1; i <= G.N; i++) if (i !== G.P) idx.push(i);
  idx.sort(function (a, b) { return sumStat(b) - sumStat(a); });
  idx.forEach(function (i, r) {
    var b = G.buin[i]; var g = r < Math.ceil(idx.length / 2) ? 1 : 2;
    b[20] = g; if (b[28] !== 0 && b[18] < 120) b[28] = g;
  });
}
function sumStat(i) { var b = G.buin[i]; return b[11] + b[12] + b[13]; }

// ---------------- 大学編リーグ（原作 tuika / daikijo） ----------------
function initLeague() {
  // 原作「イージー」と同じく1部6番手からスタート
  var t2 = [];
  for (var i = 1; i <= 35; i++) t2[i] = i;
  t2.splice(6, 0, 36); // 6番目に自校(36)
  var L = { seed: 6, order: [0], pts: [], form: [], gpTime: [] };
  for (var s = 1; s <= 36; s++) L.order[s] = t2[s];
  for (var t = 1; t <= 36; t++) { L.pts[t] = 0; L.form[t] = Math.floor(R() * 7); L.gpTime[t] = 0; }
  G.dai = L;
}
function teamName36(t) { return t === 36 ? G.teamName : ORIG.daikijo[t][0]; }

// ---------------- 1日の練習 ----------------
// menu: { type:"rote" } | { type:"menu", reb:1..12 } | { type:"rest" }
function coachMenuToday() {
  var next = nextEvent(true);
  if (G.day % 7 === 0 || (next && next.daysTo === 1)) return { type: "rest" };
  var rot = coachRotation();
  var reb = rot[G.coachPtr % rot.length];
  return { type: "rote", reb: reb };
}
function trainDay(playerMenu) {
  var team = coachMenuToday();
  if (team.type === "rote") G.coachPtr++;
  var pm = playerMenu || { type: "rote" };
  if (pm.type === "rote") {
    pm = { type: "rote", reb: G.kihon[G.kihon[25] + 25] };
    if (G.kihon[25] === 5) G.kihon[25] = 1; else G.kihon[25]++;
  }
  var menus = [];
  for (var i = 1; i <= G.N; i++) {
    var m = (i === G.P) ? pm : team; menus[i] = m;
    if (m.type === "rest") { kyuyobi(i); continue; }
    var b = G.buin[i];
    if (b[28] == 0) yasumiire(i);
    else if (b[28] == 1) { itigun(i, m.reb); if (m.type === "menu") extraFatigue(i, m.reb, 1); rezohantei(i, m.reb); kegahantei(i); }
    else if (b[28] == 2) { nigun(i, m.reb); if (m.type === "menu") extraFatigue(i, m.reb, 2); rezohantei(i, m.reb); kegahantei(i); }
  }
  for (i = 1; i <= G.N; i++) if (menus[i].type !== "rest") kojiren(i);
  jikohantei();
  nextDay();
  return team;
}
function nextDay() {
  G.day++;
  if (G.day === 366) { G.day = 1; G.year++; }
  if (G.day === 91 && G.lastNY !== G.year) newFiscalYear();
  tyouseiire();
  if (G.day % 7 === 1) assignGroups();
}
function afterRace() { G.day++; if (G.day === 366) { G.day = 1; G.year++; } herasiire(); if (G.day === 91 && G.lastNY !== G.year) newFiscalYear(); tyouseiire(); }

// 今日／次の大会
function todaysEvent() {
  for (var k = 0; k < G.sched.length; k++) {
    var e = G.sched[k];
    if (e.day === G.day && !G.entries["done" + e.id] && eventAvailable(e)) return e;
  }
  return null;
}
function eventAvailable(e) {
  if (e.kind === "ekiden" && typeof e.key === "string" && EKIDEN[e.key].needQual) return !!G.qual["eki_" + e.key];
  if (e.kind === "meet" && MEET[e.key].needQual) { var q = G.qual["meet_" + e.key]; return !!(q && q.length); }
  return true;
}
function nextEvent(teamOnly) {
  var cur = dayOrd(G.day), best = null;
  for (var k = 0; k < G.sched.length; k++) {
    var e = G.sched[k]; var o = dayOrd(e.day);
    if (o >= cur && !G.entries["done" + e.id] && eventAvailable(e)) { if (!best || o < dayOrd(best.day)) best = e; }
  }
  if (!best) return null;
  return { ev: best, daysTo: dayOrd(best.day) - cur };
}
function upcoming(n) {
  var cur = dayOrd(G.day), out = [];
  for (var k = 0; k < G.sched.length && out.length < n; k++) {
    var e = G.sched[k]; var o = dayOrd(e.day);
    if (o >= cur && !G.entries["done" + e.id] && eventAvailable(e)) out.push({ ev: e, daysTo: o - cur });
  }
  var ny = 365 - cur;
  if (out.length < n) out.push({ ev: { kind: "ny" }, daysTo: ny });
  return out;
}
function isEntered(e) { return G.entries["ent" + e.id] !== false; }

// 履歴（原作 buin[101..] の個人履歴に相当）
function addHist(i, name, timeStr, note) {
  if (i !== G.P) return;
  G.hist.unshift({ y: G.year, d: G.day, ed: G.ed, gr: ED[G.ed].gradeLabel(G.buin[G.P][7]), name: name, t: timeStr, note: note || "" });
  if (G.hist.length > 400) G.hist.pop();
}
// 歴代記録（原作 rekidaiire: 部員1人につき1枠、上位20）
function rekidaiAdd(i, dist, t) {
  var R0 = G.reki[G.ed]; if (!R0[dist]) R0[dist] = [];
  var L = R0[dist], b = G.buin[i], uid = b[0];
  for (var k = 0; k < L.length; k++) if (L[k].uid === uid) { if (L[k].t <= t) return; L.splice(k, 1); break; }
  L.push({ uid: uid, t: t, y: G.year, d: G.day, name: b[1] + " " + b[2], me: i === G.P });
  L.sort(function (a, b) { return a.t - b.t; });
  if (L.length > 20) L.length = 20;
}
function setPB(i, dist, t) {
  var b = G.buin[i], ix = PB_IDX[dist];
  if (t < b[ix[0]]) { b[ix[0]] = t; b[ix[1]] = G.year * 1000 + G.day; return true; }
  return false;
}
