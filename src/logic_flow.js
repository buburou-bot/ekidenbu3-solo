// =====================================================================
//  日程・進行
// =====================================================================
var KIROKU_PAIRS = { "800|1500": 1, "1500|5000": 1, "5000|10000": 1 };
function mergeKiroku(ks) { // 近い日（3日以内）の記録会のうち、組み合わせとして自然なもの（800+1500、1500+5000、5000+10000）を1日にまとめる
  ks.sort(function (a, b) { return a.day - b.day; });
  var out = [];
  ks.forEach(function (k) {
    var last = out[out.length - 1];
    if (last && last.dists.length === 1 && k.day - last.day <= 3 && KIROKU_PAIRS[last.dists[0] + "|" + k.dist]) last.dists.push(k.dist);
    else out.push({ day: k.day, dists: [k.dist] });
  });
  return out;
}
// 記録会は1日に2種目まで出られる（800+1500、1500+3000/5000、5000+10000）。種目の組は dists の配列。
function buildSchedule(ed, opt) {
  var L = [], noEkiden = !!(opt && opt.noEkiden);
  function K(day, dist) { L.push({ day: day, kind: "kiroku", dist: dist, dists: [dist] }); }
  function K2(day, d1, d2) { L.push({ day: day, kind: "kiroku", dist: d1, dists: [d1, d2] }); }
  function E(day, key) { if (!noEkiden) L.push({ day: day, kind: "ekiden", key: key }); }
  function M(day, key) { L.push({ day: day, kind: "meet", key: key }); }
  function Rd(day, key) { L.push({ day: day, kind: "road", key: key }); }
  if (ed === "chu") {
    K2(109, "800", "1500"); K2(125, "1500", "3000");
    M(157, "chu_chiku");  // 6/6 地区総体（各種目6位以内が県総体へ）
    K2(165, "800", "1500");
    M(171, "chu_ken");  // 6/20 県総体（地区総体の出場権が必要。県通信は従来どおり誰でも出られる）
    K2(179, "1500", "3000");
    M(200, "chu_tsushin");  // 7/19 県通信陸上（1年1500m を追加。1500m はタイムレース決勝）
    M(231, "chu_zenchu");  // 8/19 全中
    M(252, "chu_kyosenB");  // 9/9 国体県予選 少年B 3000m（中3・高1。優勝で県代表）
    M(276, "chu_kokutaiB");  // 10/3 国体 少年B 3000m（県予選の優勝者）
    M(297, "chu_jo");  // 10/24 ジュニアオリンピック（1年1500m・2年1500m・3年3000m。県代表）
    K2(256, "1500", "3000"); K2(277, "800", "1500");
    E(305, "chu_ken"); K2(327, "1500", "3000"); E(347, "chu_zen");
    Rd(25, "chu_xc"); K2(53, "800", "1500"); K2(73, "1500", "3000");
  } else if (ed === "kou") {
    K2(102, "1500", "5000"); K2(116, "800", "1500");
    M(151, "kou_ken"); M(172, "kou_chiku"); K2(193, "1500", "5000"); M(214, "kou_ih");
    K2(257, "800", "1500"); K2(285, "1500", "5000");
    M(276, "kou_kokutai"); // 10/3 国民スポーツ大会 少年A 5000m（県代表。出場は選べる）
    M(252, "kou_kyosenB"); M(277, "kou_kokutaiB"); // 9/9 国体県予選（高1・中3）／10/4 国体 少年B 3000m（高1）
    K2(264, "1500", "3000"); // 年1回の3000m記録会
    E(306, "kou_ken"); K2(327, "1500", "5000"); E(355, "kou_zen");
    Rd(46, "kou_xc"); K2(74, "800", "1500");
  } else if (ed === "dai") {
    // 原作 nittei / taitai を使用（２部駅伝・新年度を除く）＋ 800m 記録会を追加。近い日の記録会は1日2種目にまとめる
    var ks = [];
    for (var n = 1; n <= 39; n++) {
      var t = ORIG.taitai[n], d = ORIG.nittei[n];
      if (t >= 101 && t <= 104) ks.push({ day: d, dist: ["1500", "5000", "10000", "half"][t - 101] });
      else if (t === 31) M(d, "dai_inkare");
      else if (t === 24) Rd(d, "dai_xc");
      else if (t === 25) Rd(d, "dai_half");
      else if (t >= 1 && t <= 16) E(d, t);
    }
    [120, 169, 238, 313].forEach(function (d) { ks.push({ day: d, dist: "800" }); });
    M(276, "dai_kokutai"); // 10/3 国民スポーツ大会 成年 5000m（県代表。出場は選べる）
    L.push({ day: 150, kind: "kiroku", dist: "1500", dists: ["1500", "3000"] }); // 年1回の3000m記録会
    mergeKiroku(ks).forEach(function (g) { L.push({ day: g.day, kind: "kiroku", dist: g.dists[0], dists: g.dists }); });
  } else if (ed === "sha") {
    K2(109, "800", "1500"); K2(123, "5000", "10000");
    M(163, "sha_nihon"); K2(192, "5000", "10000");
    M(263, "sha_jitsu"); K2(277, "800", "1500"); K2(291, "1500", "5000");
    K2(225, "1500", "3000"); // 年1回の3000m記録会（社会人編は国体なし）
    E(307, "sha_east"); K2(332, "5000", "10000");
    E(1, "sha_ny"); Rd(32, "sha_half"); K(67, "half");
  }
  addWorldEvents(L, ed); // 日本選手権（高校・大学）、世界陸上・五輪、代表発表
  L = splitMeetDays(L); // 大会は種目ごとに日を分ける（記録会は同日のまま）
  resolveSchedDays(L);
  // 年度順（4/1 起点）に並べる
  L.forEach(function (e) { e.ord = e.day >= 91 ? e.day - 91 : e.day + 274; });
  L.sort(function (a, b) { return a.ord - b.ord; });
  L.forEach(function (e, idx) { e.id = idx; });
  return L;
}
function meetDayDists(e) { return e && e.dist ? [e.dist] : (MEET[e.key] ? MEET[e.key].dists : []); }
function splitMeetDays(L) { // 複数種目の大会を、種目ごとに連続した日へ分ける
  var out = [];
  L.forEach(function (e) {
    var m = e.kind === "meet" ? MEET[e.key] : null;
    if (!m || !m.dists || m.dists.length <= 1) { out.push(e); return; }
    m.dists.forEach(function (dist, i) {
      var ne = { day: e.day + i, kind: "meet", key: e.key, dist: dist };
      if (e.world) ne.world = true;
      out.push(ne);
    });
  });
  return out;
}
function isSplitMeet(e) { return e.kind === "meet" && e.dist && MEET[e.key] && MEET[e.key].dists && MEET[e.key].dists.length > 1; }
function resolveSchedDays(L) { // 複数日の大会はひとまとまりのまま、他の予定と重ならない位置へずらす
  var occ = {}, series = {};
  L.forEach(function (e) {
    if (e.kind === "announce") return;
    if (isSplitMeet(e)) { (series[e.key] = series[e.key] || []).push(e); return; }
    occ[e.day] = 1;
  });
  Object.keys(series).sort(function (a, b) {
    var da = Math.min.apply(null, series[a].map(function (e) { return e.day; }));
    var db = Math.min.apply(null, series[b].map(function (e) { return e.day; }));
    return da - db;
  }).forEach(function (key) {
    var evs = series[key], n = evs.length;
    evs.sort(function (a, b) { return MEET[key].dists.indexOf(a.dist) - MEET[key].dists.indexOf(b.dist); });
    var start = Math.min.apply(null, evs.map(function (e) { return e.day; }));
    function free(s) {
      if (s < 1 || s + n - 1 > 365) return false;
      for (var i = 0; i < n; i++) if (occ[s + i]) return false;
      return true;
    }
    var guard = 0;
    while (!free(start) && guard++ < 400) start++;
    evs.forEach(function (e, i) { e.day = start + i; occ[e.day] = 1; });
  });
}
function eventLabel(e) {
  if (e.kind === "kiroku") return "記録会　" + kirokuDists(e).map(function (d) { return DIST_LABEL[d]; }).join("＋");
  if (e.kind === "ekiden") return ekidenSpec(e.key).name;
  if (e.kind === "meet") return MEET[e.key].name + (e.dist ? "　" + DIST_LABEL[e.dist] : "");
  if (e.kind === "road") return ROAD[e.key].name + (ROAD[e.key].type === "xc" ? "　" + ROAD[e.key].km + "km" : ROAD[e.key].km ? "　" + (ROAD[e.key].km === 21.0975 ? "ハーフ" : ROAD[e.key].km + "km") : "");
  if (e.kind === "announce") return worldName(e.key, realYear(G.year)) + " 日本代表発表";
}
// 旧バージョンのセーブ（ver<3）を現行仕様へ。日程（記録会の種目・2種目日）を作り直し、学校名の候補も県内の学校に入れ替える
function migrateSave(g) {
  if (g.ver >= 12) return g;
  if (g.ver < 3 || g.ver == null) g = migrateSave3(g);
  if (g.ver < 4) g = migrateSave4(g);
  if (g.ver < 5) g = migrateSave5(g);
  if (g.ver < 6) g = migrateSave6(g);
  if (g.ver < 7) g = migrateSave7(g);
  if (g.ver < 8) g = migrateSave8(g);
  if (g.ver < 9) g = migrateSave9(g);
  if (g.ver < 10) g = migrateSave10(g);
  if (g.ver < 11 || g.ver == null) g = migrateSave11(g);
  return migrateSave12(g);
}
// Round 21（ver 12）: 大会を種目ごとの開催日に分ける。済み・出欠は大会単位で引き継ぎ、過ぎた日は済みにする
function migrateSave12(g) {
  G = g; g.ver = 12; g.meetUsed = g.meetUsed || {};
  var old = g.sched || [], doneMeet = {}, entMeet = {}, cur = dayOrd(g.day);
  old.forEach(function (e) {
    if (e.kind !== "meet") return;
    if (g.entries && g.entries["done" + e.id]) doneMeet[e.key + ":" + e.day] = 1;
    if (g.entries && g.entries["ent" + e.id] === false) entMeet[e.key] = 1;
  });
  var oldVals = {}, keyOf = {};
  old.forEach(function (e) { keyOf[e.id] = e.kind + ":" + e.day + ":" + (e.key != null ? e.key : e.dist) + ":" + (e.dist || ""); });
  Object.keys(g.entries || {}).forEach(function (k) {
    var m = /^(done|ent|kd)(\d+)$/.exec(k);
    if (m && keyOf[m[2]]) oldVals[m[1] + "|" + keyOf[m[2]]] = g.entries[k];
  });
  g.sched = buildSchedule(g.ed, { noEkiden: g.noEkiden });
  g.entries = {};
  g.sched.forEach(function (e) {
    var kk = e.kind + ":" + e.day + ":" + (e.key != null ? e.key : e.dist) + ":" + (e.dist || "");
    ["done", "ent", "kd"].forEach(function (p) { if (oldVals[p + "|" + kk] !== undefined) g.entries[p + e.id] = oldVals[p + "|" + kk]; });
    if (e.kind === "meet") {
      var parentDone = Object.keys(doneMeet).some(function (k) { return k.indexOf(e.key + ":") === 0; });
      if (parentDone || dayOrd(e.day) < cur) g.entries["done" + e.id] = true;
      if (entMeet[e.key]) g.entries["ent" + e.id] = false;
    } else if (dayOrd(e.day) < cur) g.entries["done" + e.id] = true;
  });
  old.forEach(function (e) { // 社会人の国体は今後開かないが、すでに過ぎた分は済みとして残す
    if (e.kind !== "meet" || e.key !== "sha_kokutai") return;
    if (!(dayOrd(e.day) < cur || (g.entries && doneMeet[e.key + ":" + e.day]))) return;
    if (g.sched.some(function (x) { return x.key === "sha_kokutai"; })) return;
    var nid = 0; g.sched.forEach(function (x) { if (x.id >= nid) nid = x.id + 1; });
    var ev = { day: e.day, kind: "meet", key: "sha_kokutai", ord: dayOrd(e.day), id: nid };
    g.sched.push(ev); g.entries["done" + ev.id] = true;
  });
  g.sched.sort(function (a, b) { return a.ord - b.ord || a.id - b.id; });
  refreshWorldEvents();
  return G;
}
// Round 19（ver 11）: 社会人編の国体をなくす（これからの分を日程から外す）、少年B（国体県予選・国体）・年1回の3000m記録会を日程に足す。済み・出欠は変えない
function migrateSave11(g) {
  G = g; g.ver = 11; g.natWin = g.natWin || {};
  var cur = dayOrd(g.day), nid = 0;
  g.sched = g.sched || []; g.entries = g.entries || {};
  g.sched = g.sched.filter(function (e) { return !(e.kind === "meet" && e.key === "sha_kokutai" && !g.entries["done" + e.id] && dayOrd(e.day) >= cur); });
  g.sched.forEach(function (e) { if (e.id >= nid) nid = e.id + 1; });
  var add = { chu: [[252, "meet", "chu_kyosenB"], [276, "meet", "chu_kokutaiB"]], kou: [[252, "meet", "kou_kyosenB"], [277, "meet", "kou_kokutaiB"], [264, "kiroku", ["1500", "3000"]]], dai: [[150, "kiroku", ["1500", "3000"]]], sha: [[225, "kiroku", ["1500", "3000"]]] }[g.ed] || [];
  add.forEach(function (a) {
    if (a[1] === "meet" ? g.sched.some(function (e) { return e.kind === "meet" && e.key === a[2]; }) : g.sched.some(function (e) { return e.kind === "kiroku" && e.day === a[0] && (e.dists || [e.dist]).indexOf("3000") >= 0; })) return;
    var ev = a[1] === "meet" ? { day: a[0], kind: "meet", key: a[2], ord: dayOrd(a[0]), id: nid++ } : { day: a[0], kind: "kiroku", dist: a[2][0], dists: a[2].slice(), ord: dayOrd(a[0]), id: nid++ };
    g.sched.push(ev);
    if (dayOrd(a[0]) < cur) g.entries["done" + ev.id] = true;
  });
  g.sched.sort(function (a, b) { return a.ord - b.ord || a.id - b.id; });
  return G;
}
// Round 18（ver 10）: ジュニアオリンピック（中学）・国体5000m（高校・大学・社会人）を日程に足す。済み・出欠は変えない
function migrateSave10(g) {
  G = g; g.ver = 10;
  var add = { chu: [[297, "chu_jo"]], kou: [[276, "kou_kokutai"]], dai: [[276, "dai_kokutai"]], sha: [[276, "sha_kokutai"]] }[g.ed] || [];
  var cur = dayOrd(g.day), nid = 0;
  (g.sched || []).forEach(function (e) { if (e.id >= nid) nid = e.id + 1; });
  add.forEach(function (a) {
    if (g.sched.some(function (e) { return e.kind === "meet" && e.key === a[1]; })) return;
    var ev = { day: a[0], kind: "meet", key: a[1], ord: dayOrd(a[0]), id: nid++ };
    g.sched.push(ev);
    if (dayOrd(a[0]) < cur) g.entries["done" + ev.id] = true;
  });
  g.sched.sort(function (a, b) { return a.ord - b.ord || a.id - b.id; });
  return G;
}
// Round 14（ver 7）: 学年補正（タイムの倍率）をやめ、中学・高校の選手は「未成熟の分」だけ能力を下げる方式に。
//   中学・高校のセーブ：成長曲線のある選手から、いまの時点の未成熟分 D(t) を差し引く（旧・学年補正とほぼ同じだけタイムが遅い状態になり、そこから成熟で戻る）。
//   大学・社会人のセーブ：学年補正はもう 1 だったので能力はそのまま（差し引き 0）。自己ベストなどの記録はそのまま。
function migrateSave7(g) {
  G = g; g.ver = 7;
  ensureGrowAll();
  return G;
}
// Round 17（ver 9）: 練習の強度が 1〜8 になった（旧の 1〜4 → 新の 5〜8）。ローテの設定と「直前の練習」の番号を読み替える
function migrateSave9(g) {
  G = g; g.ver = 9;
  [g.kihon, g.coachKihon].forEach(function (K) { if (K) for (var k = 26; k <= 30; k++) if (K[k] >= 1 && K[k] <= 12) K[k] = oldRebToNew(K[k]); });
  (g.buin || []).forEach(function (b) { if (b) { if (b[57] === 21) b[57] = 99; else if (b[57] >= 1 && b[57] <= 12) b[57] = oldRebToNew(b[57]); } });
  return G;
}
// Round 16（ver 8）: 中学の強さ（chuTier）。旧セーブは、これまでのとおり中堅（mid）とする（能力は変えない）
function migrateSave8(g) {
  G = g; g.ver = 8;
  if (!g.chuTier) g.chuTier = "mid";
  return G;
}
// Round 13（ver 6）: 成長曲線を作り直した（ピークのあと衰える・タイプは傾向）。旧曲線の選手に新しい曲線を割り当てる（これまでの能力は変えない）
function migrateSave6(g) {
  G = g; g.ver = 6;
  ensureGrowAll();
  return G;
}
// Round 12（ver 5）: 成長曲線。成長タイプのある選手（自分・中高のチームメイト）に曲線を割り当てる（これまでの成長は変えず、これからの倍率だけ）
function migrateSave5(g) {
  G = g; g.ver = 5;
  ensureGrowAll();
  return G;
}
// Round 11（ver 4）: 世界陸上・五輪・日本選手権を追加。日程を作り直し、済み・出欠の設定は種類と日付で引き継ぐ
function migrateSave4(g) {
  if (g.ver >= 4) return g;
  var oldSched = g.sched || [], keyOf = {}, ent = g.entries || {}, newEnt = {};
  oldSched.forEach(function (e) { keyOf[e.id] = e.kind + ":" + e.day + ":" + (e.key != null ? e.key : e.dist); });
  var oldVals = {};
  Object.keys(ent).forEach(function (k) { var m = /^(done|ent|kd)(\d+)$/.exec(k); if (m && keyOf[m[2]]) oldVals[m[1] + "|" + keyOf[m[2]]] = ent[k]; else newEnt[k] = ent[k]; });
  g.ver = 4; g.baseYear = g.baseYear || 2027; g.jnc = g.jnc || {}; g.worldSel = g.worldSel || {}; g.worldHist = g.worldHist || []; g.recent = g.recent || {};
  G = g;
  var cur = dayOrd(G.day);
  G.sched = buildSchedule(G.ed, { noEkiden: G.noEkiden });
  G.entries = newEnt;
  G.sched.forEach(function (e) {
    var kk = e.kind + ":" + e.day + ":" + (e.key != null ? e.key : e.dist);
    ["done", "ent", "kd"].forEach(function (p) { if (oldVals[p + "|" + kk] !== undefined) G.entries[p + e.id] = oldVals[p + "|" + kk]; });
    if (e.world && dayOrd(e.day) < cur) G.entries["done" + e.id] = true;
  });
  refreshWorldEvents();
  return G;
}
function migrateSave3(g) {
  if (g.ver >= 3) return g;
  var old = g.sched || [], doneDays = {};
  old.forEach(function (e) { if (g.entries && g.entries["done" + e.id]) doneDays[e.kind + ":" + e.day] = 1; });
  g.ver = 3; g.homePref = g.homePref || g.prefId; g.noEkiden = !!g.noEkiden; g.env = g.env || 0; g.growMult = g.growMult || 1;
  var cur = dayOrd(g.day);
  G = g;
  G.sched = buildSchedule(G.ed, { noEkiden: G.noEkiden });
  G.entries = {};
  G.sched.forEach(function (e) {
    if (dayOrd(e.day) < cur || doneDays[e.kind + ":" + e.day]) G.entries["done" + e.id] = true;
  });
  if (G.ed !== "dai") G.pool = genTeamPool(G.ed);
  if (G.pendingEdition) G.offers = genOffers(G.pendingEdition); // 卒業画面で止まっていた旧セーブ：新しい進路の選択肢を作り直す
  return G;
}
function kirokuDists(e) { return e.dists || [e.dist]; }
function dayOrd(d) { return d >= 91 ? d - 91 : d + 274; }

// ---------------- 新規ゲーム ----------------
function newGame(sei, mei, school, prefId) {
  G = {
    ver: 12, baseYear: 2027, jnc: {}, worldSel: {}, worldHist: [], recent: {}, meetUsed: {}, ed: "chu", edYear: 1, year: 1, day: 91, N: 0, P: 0, buin: [null],
    kihon: [], coachKihon: [], teamName: school || "桜ヶ丘中", career: [],
    hist: [], reki: {}, kukanRec: {}, log: [], qual: {}, entries: {}, pref: {},
    coachPtr: 0, sched: [], pool: [], dai: null, ended: false, lastNY: 0, uid: 1,
    prefId: prefId || 13, homePref: prefId || 13, scoutPts: 0, teamBoost: 0, offers: null
  };
  for (var k = 0; k <= 40; k++) { G.kihon[k] = 0; G.coachKihon[k] = 0; }
  // 原作の初期設定値（kihon[19]=5, [21]=4, [22]=6, ローテ 1..5番）
  G.kihon[19] = 5; G.kihon[21] = 4; G.kihon[22] = 6;
  // 自分の設定（初期値：ケガをしたら自動でリハビリ・休み、治ったら自動復帰。設定画面で変更可）
  G.kihon[14] = 1; G.kihon[15] = 1; G.kihon[16] = 1; G.kihon[17] = 1; G.kihon[18] = 1;
  G.kihon[25] = 1; G.kihon[26] = 1; G.kihon[27] = 9; G.kihon[28] = 17; G.kihon[29] = 2; G.kihon[30] = 10; // Round 17: ローテの初期値はスピ１・スタ１・精神１・スピ２・スタ２（軽い強度。中1でも疲労がたまりにくい）
  // 監督（チームメイト用）設定：ケガ時は自動でリハビリ・休み、治れば自動復帰
  G.coachKihon[15] = 1; G.coachKihon[16] = 1; G.coachKihon[17] = 1; G.coachKihon[18] = 1; G.coachKihon[20] = 8; G.coachKihon[22] = 5;
  var p = makePlayer(sei, mei);
  p[6] = G.prefId;
  // Round 16: 入学する中学の強さをランダムに決める（チームメイトの強さと、部の環境）
  G.chuTier = rollChuTier();
  startEdition("chu", p, school, CHU_TIER[G.chuTier].boost, { env: TIER_ENV[G.chuTier] });
  G.log = ["入学したのは「" + G.teamName + "」。" + chuTierBlurb(G.chuTier) + "です。"];
  return G;
}
function coachTypeToday() { // 監督の種目ローテ：スピ→スタ→精神→スタ→スピ
  return [0, 1, 2, 1, 0][G.coachPtr % 5];
}
function coachMenuFor(i) { // その部員の今の能力に合った強度（1〜8）を選ぶ（Round 17：能力が低い選手には新しい軽い強度）
  var typ = coachTypeToday();
  var st = 11 + typ;
  return { type: "menu", reb: typ * 8 + autoLevel(G.buin[i][st]) };
}
// opt: { noEkiden: 駅伝に出ない進路, env: 環境の強さ（-1の少人数・自由 〜 +1の強豪）, seed: 大学の1部順位 }
function startEdition(ed, player, teamName, boost, opt) {
  var e = ED[ed];
  opt = opt || {};
  G.teamBoost = boost || 0; G.scoutPts = 0;
  G.noEkiden = !!opt.noEkiden && (ed === "dai" || ed === "sha");
  G.env = opt.env || 0;
  G.growMult = growthMult(player, G.env);
  G.ed = ed; G.edYear = 1; G.teamName = teamName;
  player[7] = 1; player[28] = player[28] || 1; player[20] = 1;
  var mem = [player];
  // 学年ごとの人数（中学・高校: 10人 / 大学: 23人＝6人×3学年＋同期5人 / 社会人: 23人）
  var dist;
  if (ed === "chu" || ed === "kou") dist = [3, 3, 4];
  else if (ed === "dai") dist = [5, 6, 6, 6];
  else dist = [4, 4, 3, 3, 3, 2, 2, 2];
  for (var g = 0; g < dist.length; g++) for (var c = 0; c < dist[g]; c++) mem.push(makeMember(ed, g + 1, G.teamBoost));
  setRoster(mem);
  G.sched = buildSchedule(ed, { noEkiden: G.noEkiden });
  refreshWorldEvents();
  G.pool = ed === "dai" ? [] : genTeamPool(ed);
  G.entries = {}; G.qual = {}; G.pref = {}; G.meetUsed = {};
  if (!G.reki[ed]) G.reki[ed] = {};
  if (ed === "dai") initLeague(opt.seed);
  G.career.push({ ed: ed, team: teamName, year: G.year, pref: G.prefId, noEkiden: G.noEkiden });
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
function sumStat(i) { var b = G.buin[i]; return b[11] + b[12] + b[13]; }

// ---------------- 大学編リーグ（原作 tuika / daikijo） ----------------
function initLeague(seed) {
  // 原作「イージー」と同じく1部6番手からスタート（スカウトで強豪大に入った場合はもっと上、弱い大学ならもっと下）
  seed = Math.max(1, Math.min(16, seed || 6));
  var t2 = [];
  for (var i = 1; i <= 35; i++) t2[i] = i;
  t2.splice(seed, 0, 36);
  var L = { seed: seed, order: [0], pts: [], form: [], gpTime: [] };
  for (var s = 1; s <= 36; s++) L.order[s] = t2[s];
  for (var t = 1; t <= 36; t++) { L.pts[t] = 0; L.form[t] = Math.floor(R() * 7); L.gpTime[t] = 0; }
  G.dai = L;
}
function teamName36(t) { return t === 36 ? G.teamName : ORIG.daikijo[t][0]; }

// ---------------- 1日の練習 ----------------
// menu: { type:"rote" } | { type:"menu", reb:1..24 } | { type:"rest" }
function isCoachRestDay() {
  var next = nextEvent(true);
  return G.day % 7 === 0 || (next && next.daysTo === 1);
}
function trainDay(playerMenu) {
  var teamRest = isCoachRestDay();
  if (!teamRest) G.coachPtr++;
  var pm = playerMenu || { type: "rote" };
  if (pm.type === "rote") {
    pm = { type: "rote", reb: G.kihon[G.kihon[25] + 25] };
    if (G.kihon[25] === 5) G.kihon[25] = 1; else G.kihon[25]++;
  }
  var menus = [];
  for (var i = 1; i <= G.N; i++) {
    var m = (i === G.P) ? pm : (teamRest ? { type: "rest" } : coachMenuFor(i));
    menus[i] = m;
    if (m.type === "rest") { kyuyobi(i); continue; }
    var b = G.buin[i];
    // b[28]==0 はケガ等による休み（1軍/2軍の区分は廃止。練習はすべて原作の1軍式 itigun）
    if (b[28] == 0) yasumiire(i);
    else { itigun(i, m.reb); if (m.type === "menu") extraFatigue(i, m.reb, 1); rezohantei(i, m.reb); kegahantei(i); }
  }
  for (i = 1; i <= G.N; i++) if (menus[i].type !== "rest") kojiren(i);
  jikohantei();
  nextDay();
  return teamRest ? { type: "rest" } : { type: "menu" };
}
function nextDay() {
  G.day++;
  if (G.day === 366) { G.day = 1; G.year++; }
  if (G.day === 91 && G.lastNY !== G.year) newFiscalYear();
  tyouseiire();
  worldTick();
  growthTick();
}
function afterRace() { G.day++; if (G.day === 366) { G.day = 1; G.year++; } herasiire(); if (G.day === 91 && G.lastNY !== G.year) newFiscalYear(); tyouseiire(); worldTick(); growthTick(); }

// 今日／次の大会
function todaysEvent() {
  for (var k = 0; k < G.sched.length; k++) {
    var e = G.sched[k];
    if (e.day === G.day && e.kind !== "announce" && !G.entries["done" + e.id] && eventAvailable(e)) return e;
  }
  return null;
}
function eventAvailable(e) {
  if (e.world) return e.kind === "announce" ? !!e.active : worldMeetAvailable(e);
  if (e.kind === "meet" && MEET[e.key].entryStd && !jncMeetAvailable(e)) return false;
  if (e.kind === "meet" && MEET[e.key].grade && !MEET[e.key].sel) return meetDayDists(e).some(function (d) { return meetEligible(e, d, G.P); }); // 国体県予選（中3・高1だけ）
  if (e.kind === "meet" && MEET[e.key].sel) return MEET[e.key].dists.some(function (d) { return meetEligible(e, d, G.P); }); // 県代表に選ばれたときだけ（ジュニアオリンピック・国体）。他学年の日は応援
  if (e.kind === "ekiden" && typeof e.key === "string" && EKIDEN[e.key].needQual) return !!G.qual["eki_" + e.key];
  if (e.kind === "meet" && MEET[e.key].needQual) { var q = G.qual["meet_" + e.key]; return !!(q && q.length); }
  return true;
}
function nextEvent(teamOnly) {
  var cur = dayOrd(G.day), best = null;
  for (var k = 0; k < G.sched.length; k++) {
    var e = G.sched[k]; var o = dayOrd(e.day);
    if (o >= cur && e.kind !== "announce" && !G.entries["done" + e.id] && eventAvailable(e)) { if (!best || o < dayOrd(best.day)) best = e; }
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
  dist = dBase(dist);
  var R0 = G.reki[G.ed]; if (!R0[dist]) R0[dist] = [];
  var L = R0[dist], b = G.buin[i], uid = b[0];
  for (var k = 0; k < L.length; k++) if (L[k].uid === uid) { if (L[k].t <= t) return; L.splice(k, 1); break; }
  L.push({ uid: uid, t: t, y: G.year, d: G.day, name: b[1] + " " + b[2], me: i === G.P });
  L.sort(function (a, b) { return a.t - b.t; });
  if (L.length > 20) L.length = 20;
}
function setPB(i, dist, t) {
  dist = dBase(dist);
  var b = G.buin[i], ix = PB_IDX[dist];
  if (i === G.P) recordPerf(dist, t); // 世界陸上・五輪の選考に使う期間内ベスト
  if (t < b[ix[0]]) { b[ix[0]] = t; b[ix[1]] = G.year * 1000 + G.day; return true; }
  return false;
}
