// =====================================================================
//  世界陸上・オリンピック・日本選手権（Round 11 で追加。原作にはない新規システム）
//   カレンダー: 実際の開催年・月（世界陸上は奇数年の9月、五輪は2028年ロサンゼルスから4年ごとの7〜8月）。ゲーム1年目＝2027年度。
//   代表選考: 日本陸連の選考要項（参加標準記録・日本選手権の成績・世界ランキング）を簡略化して再現。1種目の代表は最大3人。
//   レース: 実際の方式（予選→準決勝→決勝、五輪は敗者復活戦つき）。相手は実際の大会の各ラウンドの記録（data_world.js）。
//   出典は README 参照。
// =====================================================================
var WDISTS = ["800", "1500", "5000", "10000"];
// 開催地と初日（ゲーム内の日。例: 253 = 9月10日）。世界陸上2031・五輪2032は日程未発表のため想定（README参照）
var WORLD_CAL = {
  wch: { 2027: ["北京", 253], 2029: ["ナイロビ", 251], 2031: ["ミュンヘン", 249], 2033: ["（開催地未定）", 250], 2035: ["（開催地未定）", 250], 2037: ["（開催地未定）", 250], 2039: ["（開催地未定）", 250] },
  oly: { 2028: ["ロサンゼルス", 196], 2032: ["ブリスベン", 212], 2036: ["（開催地未定）", 205], 2040: ["（開催地未定）", 205] }
};
var WORLD_DEF = { wch: 250, oly: 205 };
var WORLD_ANN = { wch: 239, oly: 186 }; // 代表発表日（8/27・7/5）
// 参加標準記録の有効期間（ゲーム内の日。hi=その年の締切、lo=前年の開始、lo10=10000m の開始）
var WORLD_WIN = { wch: { hi: 234, lo: 235, lo10: 54 }, oly: { hi: 180, lo: 181, lo10: 353 } };
// 日本選手権の申込資格記録（2026年 第110回、男子の「申込資格記録」。5000mは参加標準のみ）
var JNC_STD = { "800": 10900, "1500": 22350, "5000": 81600, "10000": 168000 };
var RANK_JR = 24; // 世界ランキング枠（簡略）の対象にする日本選手権の順位
var JNC_DAY = 163; // 6月12日

function worldActiveKey(Y) { return Y % 2 === 1 ? "wch" : ((Y - 2028) % 4 === 0 ? "oly" : null); }
function worldName(key, Y) {
  var c = (WORLD_CAL[key] || {})[Y];
  return (key === "wch" ? "世界陸上" : "オリンピック") + Y + (c && c[0].charAt(0) !== "（" ? "　" + c[0] : "");
}
function worldInfo(key, gy) {
  var Y = realYear(gy), c = (WORLD_CAL[key] || {})[Y];
  return { key: key, Y: Y, city: c ? c[0] : "", day: c ? c[1] : WORLD_DEF[key], name: worldName(key, Y) };
}
function worldSelKey(key, gy) { return key + realYear(gy == null ? G.year : gy); }
function worldWindow(key, d, gy) { // 参加標準記録が有効な期間 [lo, hi]（G.year*1000+日 の形）
  var w = WORLD_WIN[key];
  if (key === "wch") return [(gy - 1) * 1000 + (d === "10000" ? w.lo10 : w.lo), gy * 1000 + w.hi];
  return [(d === "10000" ? gy - 2 : gy - 1) * 1000 + (d === "10000" ? w.lo10 : w.lo), gy * 1000 + w.hi];
}
function worldStd(key, d) { return WORLD.std[key][d]; }

// ---------------- 自分の記録の保管（選考に使う期間内ベスト） ----------------
function recordPerf(dist, t) {
  dist = dBase(dist);
  if (WDISTS.indexOf(dist) < 0 && dist !== "3000") return; // 3000m も（中学のジュニアオリンピックの選考に）
  G.recent = G.recent || {};
  var L = G.recent[dist] = G.recent[dist] || [], k = G.year * 1000 + G.day;
  L.push({ k: k, t: t });
  var lim = (G.year - 3) * 1000;
  if (L.length > 60 || (L[0] && L[0].k < lim)) G.recent[dist] = L.filter(function (x) { return x.k >= lim; }).slice(-60);
}
function windowBest(d, lo, hi) {
  var best = 599999, L = (G.recent && G.recent[d]) || [];
  L.forEach(function (x) { if (x.k >= lo && x.k <= hi && x.t < best) best = x.t; });
  var b = G.buin[G.P], ix = PB_IDX[d], k = b[ix[1]] || 1091;
  if (k >= lo && k <= hi && b[ix[0]] < best) best = b[ix[0]];
  return best;
}
// 日本選手権の申込資格（高校・大学編。有効期間は前年1月1日〜その年の5月24日）
function jncEligible(d, i) {
  var b = G.buin[i], ix = PB_IDX[d], lo = (G.year - 1) * 1000 + 1, hi = G.year * 1000 + 144;
  if (i === G.P) return windowBest(d, lo, hi) <= JNC_STD[d];
  return b[ix[0]] <= JNC_STD[d];
}

// ---------------- 日程 ----------------
function addWorldEvents(L, ed) { // buildSchedule から: 日本選手権（高校・大学）、世界陸上・五輪、代表発表。実際の年に合わせて refreshWorldEvents で有効化
  if (ed === "kou" || ed === "dai") L.push({ day: JNC_DAY, kind: "meet", key: "jnc_open" });
  if (ed === "kou" || ed === "dai" || ed === "sha") {
    ["wch", "oly"].forEach(function (key) {
      L.push({ day: WORLD_DEF[key], kind: "meet", key: key, world: true });
      L.push({ day: WORLD_ANN[key], kind: "announce", key: key, world: true });
    });
  }
}
function refreshWorldEvents() { // その年に開催されるほうだけを有効にし、開催日を実際の日程にする（他の予定と重なれば翌日に）
  var Y = realYear(G.year), act = worldActiveKey(Y);
  G.sched.forEach(function (e) {
    if (!e.world) return;
    e.active = e.key === act;
    if (e.kind === "meet") MEET[e.key].name = worldName(e.key, Y);
  });
  ["wch", "oly"].forEach(function (key) {
    var meets = G.sched.filter(function (e) { return e.world && e.kind === "meet" && e.key === key; });
    var ann = G.sched.filter(function (e) { return e.world && e.kind === "announce" && e.key === key; })[0];
    if (ann) { ann.day = WORLD_ANN[key]; ann.ord = dayOrd(ann.day); }
    if (!meets.length || key !== act) return;
    var base = worldInfo(key, G.year).day, order = MEET[key].dists, n = meets.length;
    meets.sort(function (a, b) { return order.indexOf(a.dist) - order.indexOf(b.dist); });
    function blocked(s) {
      if (s < 1 || s + n - 1 > 365) return true;
      for (var i = 0; i < n; i++) {
        var d = s + i;
        if (G.sched.some(function (o) { return meets.indexOf(o) < 0 && o.day === d && o.kind !== "announce" && !(o.world && !o.active); })) return true;
      }
      return false;
    }
    var start = base, guard = 0;
    while (blocked(start) && guard++ < 400) start++;
    meets.forEach(function (e, idx) { e.day = start + idx; e.ord = dayOrd(e.day); });
  });
  G.sched.sort(function (a, b) { return a.ord - b.ord || a.id - b.id; });
}
function worldSelOf(key) { G.worldSel = G.worldSel || {}; var sk = worldSelKey(key); return G.worldSel[sk] || (G.worldSel[sk] = { final: false, dists: {}, why: {} }); }
function worldAnnounced(key) { var s = G.worldSel && G.worldSel[worldSelKey(key)]; return !!(s && s.final); }
function worldDistsOf(comp) { // 今年の代表に選ばれた種目（自分）
  var s = G.worldSel && G.worldSel[worldSelKey(comp)];
  return s && s.final ? WDISTS.filter(function (d) { return s.dists[d]; }) : [];
}
function jncMeetAvailable(e) { // 日本選手権（高校・大学編）は申込資格記録をもつ種目があるときだけ
  var ds = (typeof meetDayDists === "function" ? meetDayDists(e) : MEET[e.key].dists);
  if (e.dist) return jncEligible(e.dist, G.P) || MEET[e.key].dists.some(function (d) { return jncEligible(d, G.P); });
  return ds.some(function (d) { return jncEligible(d, G.P); });
}
function worldAnnEvent(key) { for (var k = 0; k < G.sched.length; k++) { var e = G.sched[k]; if (e.world && e.kind === "announce" && e.key === key) return e; } return null; }
function worldMeetAvailable(e) { // 世界陸上・五輪に出られるのは、代表発表のあと、選ばれた年・種目だけ
  if (!e.active) return false;
  var ann = worldAnnEvent(e.key);
  if (!worldAnnounced(e.key)) {
    if (ann && dayOrd(G.day) >= dayOrd(ann.day)) worldAnnounce(e.key); else return false; // 発表日を過ぎていれば（日がとんだ場合など）ここで確定
  }
  return worldDistsOf(e.key).length > 0;
}
function worldTick() { // 毎日の終わり（nextDay/afterRace）から。代表発表の日になったら選考結果を確定して知らせる
  if (!G.sched) return;
  for (var k = 0; k < G.sched.length; k++) {
    var e = G.sched[k];
    if (e.world && e.kind === "announce" && e.active && e.day === G.day && !G.entries["done" + e.id]) {
      G.entries["done" + e.id] = true;
      var msgs = worldAnnounce(e.key);
      G.nyMsg = (G.nyMsg || []).concat(msgs);
    }
  }
}

// ---------------- 代表選考（日本陸連の選考要項を簡略化） ----------------
//  条件（小さいほど優先）
//   4: 日本選手権で3位以内 かつ 日本選手権までに参加標準記録（即時内定）
//   5: 日本選手権で8位以内 かつ 有効期間内に参加標準記録
//   6: 日本選手権で24位以内 かつ 世界ランキングの枠に入る記録（標準記録＋許容 WORLD.tol 以内で近似）
//   7: 日本選手権の成績に関わらず、有効期間内に参加標準記録（標準突破者）
//  各種目の代表は最大3人。同じ条件なら日本選手権の順位が上の人を優先。相手（日本の他選手）は日本選手権の順位から確率で決める。
function jncOf(gy) { return (G.jnc && G.jnc[gy]) || null; }
function playerCond(key, d, gy) {
  var std = worldStd(key, d), tol = WORLD.tol[d], w = worldWindow(key, d, gy), jd = jncOf(gy);
  var jk = jd ? jd.k : gy * 1000 + JNC_DAY, tbJ = windowBest(d, w[0], jk), tbF = windowBest(d, w[0], w[1]);
  var jr = jd && jd.me && jd.me[d] ? jd.me[d] : 99, c = 0;
  if (jr <= 3 && tbJ <= std) c = 4;
  else if (jr <= 8 && tbF <= std) c = 5;
  else if (jr <= RANK_JR && tbF <= std * (1 + tol)) c = 6;
  else if (tbF <= std) c = 7;
  return { c: c, jr: jr, tbJ: tbJ, tbF: tbF };
}
function rollRivals(d, jd) { // 日本選手権の上位8人（相手）の選考条件を一度だけ決める（種目ごと）
  var base = { "800": 0.25, "1500": 0.25, "5000": 0.55, "10000": 0.5 }[d], decay = [1, 0.85, 0.7, 0.5, 0.4, 0.3, 0.2, 0.15], out = [];
  for (var jr = 1; jr <= 8; jr++) {
    if (R() < base * decay[jr - 1]) out.push({ jr: jr, c: (jr <= 3 && R() < 0.5) ? 4 : (R() < 0.45 ? 7 : (R() < 0.7 ? 6 : 8)) });
  }
  return out;
}
function worldCompute(key) { // 確定時の選考。結果は G.worldSel に保存
  var gy = G.year, sel = worldSelOf(key), jd = jncOf(gy);
  if (jd) { jd.riv = jd.riv || {}; }
  WDISTS.forEach(function (d) {
    var pc = playerCond(key, d, gy), riv;
    if (jd) { jd.riv = jd.riv || {}; riv = jd.riv[d] = jd.riv[d] || rollRivals(d, jd); } else riv = rollRivals(d, null);
    sel.why[d] = { c: pc.c, jr: pc.jr, tb: pc.tbF };
    if (!pc.c) return;
    var all = riv.map(function (r) { return { c: r.c, jr: r.jr, me: false }; });
    if (pc.jr <= 8) all = all.filter(function (r) { return r.jr !== pc.jr; }); // 同じ順位の相手は自分に置き換え（簡略）
    all.push({ c: pc.c, jr: pc.jr, me: true });
    all.sort(function (a, b) { return a.c - b.c || a.jr - b.jr; });
    sel.dists[d] = all.slice(0, 3).some(function (x) { return x.me; }) ? pc.c : 0;
    if (!sel.dists[d]) delete sel.dists[d];
  });
}
var COND_TXT = {
  4: "日本選手権3位以内＋参加標準記録（即時内定）", 5: "日本選手権8位以内＋参加標準記録", 6: "日本選手権上位＋世界ランキング枠",
  7: "参加標準記録突破"
};
function worldAnnounce(key) { // 代表発表。メッセージ（配列）を返す
  var sel = worldSelOf(key), Y = realYear(G.year), nm = worldName(key, Y), msgs = [];
  if (!sel.final) { worldCompute(key); sel.final = true; sel.msgs = null; }
  var ds = WDISTS.filter(function (d) { return sel.dists[d]; });
  if (ds.length) {
    msgs.push(nm + " 日本代表が発表されました。あなたは " + ds.map(function (d) { return DIST_LABEL[d]; }).join("・") + " の代表に選ばれました！（" + COND_TXT[sel.dists[ds[0]]] + "）");
    if (G.ed !== "sha") G.scoutPts = (G.scoutPts || 0) + 3;
  } else {
    var near = WDISTS.map(function (d) { return sel.why[d] ? { d: d, tb: sel.why[d].tb } : null; }).filter(function (x) { return x && x.tb < 599999; });
    near.sort(function (a, b) { return a.tb / worldStd(key, a.d) - b.tb / worldStd(key, b.d); });
    msgs.push(nm + " 日本代表が発表されました。今回は代表に選ばれませんでした。" + (near.length ? "（" + DIST_LABEL[near[0].d] + "の標準記録は " + fmtTime(near[0].d, worldStd(key, near[0].d)) + "）" : ""));
  }
  sel.msgs = msgs;
  return msgs;
}
function jncRecord(M) { // 日本選手権の結果を保存（代表選考に使う）
  var m = M.m, jd = G.jnc = G.jnc || {}, gy = G.year, rec = jd[gy] = jd[gy] || { k: gy * 1000 + G.day, me: {} };
  rec.me = rec.me || {};
  (M.e && M.e.dist ? [M.e.dist] : m.dists).forEach(function (d) {
    var D = M.D[d]; if (!D) return;
    var me = D.field.filter(function (en) { return en.me; })[0];
    if (me) {
      var fin = me.lastStage === D.plan.length - 1;
      rec.me[d] = fin ? me.rank : 99;
    }
  });
  var keys = Object.keys(jd).map(Number).sort(function (a, b) { return a - b; }); if (keys.length > 4) delete jd[keys[0]];
}

// ---------------- 世界大会の結果 ----------------
function worldRecord(M) {
  var m = M.m, Y = realYear(G.year), ev = M.out.events, msgs = [], H = G.worldHist = G.worldHist || [];
  (M.e && M.e.dist ? [M.e.dist] : m.dists).forEach(function (d) {
    var D = M.D[d]; if (!D) return;
    var me = D.field.filter(function (en) { return en.me; })[0];
    if (!me) return;
    var fin = me.lastStage === D.plan.length - 1, rn = D.plan[me.lastStage].name;
    var rec = { y: G.year, Y: Y, key: m.comp, name: m.name, dist: d, round: rn, final: fin, rank: fin ? me.rank : 0, t: me.tBest, n: D.field.length };
    H.push(rec);
    var txt = DIST_LABEL[d] + "：" + (fin ? "決勝 " + me.rank + "位" : rn + "敗退") + "（" + fmtTime(d, me.lastT) + "）";
    if (fin && me.rank <= 3) txt += " 　メダル獲得！";
    else if (fin && me.rank <= 8) txt += " 　入賞！";
    msgs.push(txt);
    if (G.ed !== "sha") G.scoutPts = (G.scoutPts || 0) + (fin ? (me.rank <= 8 ? 6 : 4) : (me.lastStage >= 1 ? 3 : 2));
    addHist(G.P, m.name + "　" + DIST_LABEL[d], fmtTime(d, me.tBest), fin ? "決勝" + me.rank + "位" : rn + "敗退");
  });
  M.out.qualMsg = msgs.join("　／　");
  M.out.worldMsgs = msgs;
}
function worldPlayerSummary() { // 記録タブ用: 世界大会の出場履歴（新しい順）
  return (G.worldHist || []).slice().reverse();
}
