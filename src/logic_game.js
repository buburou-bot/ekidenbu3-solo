// =====================================================================
//  ゲーム進行（編・日程・大会）
// =====================================================================
var ED = {
  chu: { name: "中学生編", short: "中学", years: 3, teammates: 10, ref: 1.10, gfRef: 1.10, gf: [1.25, 1.17, 1.10], gradeLabel: function (g) { return "中" + g; } },
  kou: { name: "高校生編", short: "高校", years: 3, teammates: 10, ref: 1.025, gfRef: 1.025, gf: [1.06, 1.035, 1.015], gradeLabel: function (g) { return "高" + g; } },
  dai: { name: "大学編", short: "大学", years: 4, teammates: 23, ref: 1.0, gf: [1, 1, 1, 1], gradeLabel: function (g) { return g + "年"; } },
  sha: { name: "社会人編", short: "社会人", years: 8, teammates: 23, ref: 1.0, gf: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], gradeLabel: function (g) { return g + "年目"; } }
};
var ED_ORDER = ["chu", "kou", "dai", "sha"];
var DIST_LABEL = { "800": "800m", "1500": "1500m", "3000": "3000m", "5000": "5000m", "10000": "10000m", "half": "ハーフ" };
var PB_IDX = { "1500": [33, 37], "5000": [34, 38], "10000": [35, 39], "half": [36, 40], "800": [61, 62], "3000": [63, 64] };
var IMAAKYO = { "800": 0.8, "1500": 1.5, "3000": 3, "5000": 5, "10000": 10, "half": 21.1 };
var SEIKAKU = ["ふつう", "せっかち", "マイペース", "気分屋", "勝負師"]; // 原作は数値のみ表示（名称は推測で付与）
var SEICHOU = [null, "早熟", "普通", "晩成"]; // 1早熟 2普通 3晩成（原作にはない。表示用。計算式には使わない）

// 学年補正（中学・高校のみ。年齢とともにタイムが縮む分）。4月1日にいきなり段差がつかないよう、
// 各学年の中ごろ（10月1日ごろ）にこれまでの学年別の値（gf）を置き、その間を日割りで滑らかにつなぐ。編の境目（中3→高1、高3→大1）も同じ曲線でつなぐ。
var GF_ANCHOR = [[0.5, 1.25], [1.5, 1.17], [2.5, 1.10], [3.5, 1.06], [4.5, 1.035], [5.5, 1.015], [6.5, 1.0]];
var ED_T0 = { chu: 0, kou: 3, dai: 6, sha: 10 };
function gfAt(t) {
  var A = GF_ANCHOR, n = A.length;
  if (t <= A[0][0]) return A[0][1];
  if (t >= A[n - 1][0]) return A[n - 1][1];
  for (var k = 0; k < n - 1; k++) if (t <= A[k + 1][0]) return A[k][1] + (A[k + 1][1] - A[k][1]) * (t - A[k][0]) / (A[k + 1][0] - A[k][0]);
  return 1;
}
function gradeFactor(i) {
  if (G.ed !== "chu" && G.ed !== "kou") return 1;
  var b = G.buin[i], g = Math.max(1, Math.min(ED[G.ed].years, b[7]));
  return gfAt(ED_T0[G.ed] + (g - 1) + Math.min(1, dayOrd(G.day) / 365));
}
// 編ごとの種目（記録会・自己ベスト表・歴代記録）。中学は800/1500/3000、高校は800/1500/5000（10000m・ハーフは出ない）
var ED_DISTS = { chu: ["800", "1500", "3000"], kou: ["800", "1500", "5000"], dai: ["800", "1500", "5000", "10000", "half"], sha: ["800", "1500", "5000", "10000", "half"] };
function nameOf(i) { var b = G.buin[i]; return b[1] + " " + b[2]; }

// ---------------- 記録会・トラック種目のタイム（原作 frame100 の式 + 800m/3000m を同形式で追加） --------
function trackBase(dist, sp, st, se, rawSp) {
  var v;
  switch (dist) {
    case "800": v = Math.floor(10450 + (500 - se) * 0.3 + (500 - st) * 0.6 + (500 - sp) * 3.0); if (rawSp > 300) v += Math.floor(rawSp - 300) * 1; return v;
    case "1500": v = Math.floor(21250 + (500 - se) * 1 + (500 - st) * 1.5 + (500 - sp) * 5); if (rawSp > 300) v += Math.floor(rawSp - 300) * 2; return v;
    case "3000": return Math.floor(46800 + (500 - se) * 3.6 + (500 - st) * 4.2 + (500 - sp) * 8.4);
    case "5000": return Math.floor(78000 + (500 - se) * 6 + (500 - st) * 7 + (500 - sp) * 14);
    case "10000": return Math.floor(162000 + (500 - se) * 20 + (500 - st) * 20 + (500 - sp) * 20);
    case "half": return Math.floor(3580 + (500 - se) * 0.5 + (500 - st) * 0.45 + (500 - sp) * 0.3);
  }
}
// withCond: 記録会は疲労のみ、インカレ等は 調子[22]・ケガ[23] も引く（原作どおり）
function karihiroOf(b, withCond) {
  var k = b[21] > 20 ? (b[21] - 20) * 2 : 0;
  if (withCond) k = k + b[22] + b[23];
  return k;
}
function trackTime(i, dist, withCond, predictOnly) {
  var b = G.buin[i], kh = karihiroOf(b, withCond);
  var berus2 = trackBase(dist, b[11] - kh, b[12] - kh, b[13] - kh, b[11]);
  berus2 = Math.floor(berus2 * gradeFactor(i));
  if (predictOnly) return berus2;
  return sijiire(i, berus2, IMAAKYO[dist]);
}
function fmtTime(dist, t) { return dist === "half" ? roadire(t) : trackire(t); }

// 原作の表示関数
function trackire(k) {
  var m = Math.floor(k / 6000), s = Math.floor((k - m * 6000) / 100), c = k - m * 6000 - s * 100;
  return m + "'" + (s < 10 ? "0" : "") + s + "''" + (c < 10 ? "0" : "") + c;
}
function roadire(k) {
  var h = Math.floor(k / 3600), m = Math.floor((k - h * 3600) / 60), s = k - h * 3600 - m * 60;
  return h + "." + (m < 10 ? "0" : "") + m + "." + (s < 10 ? "0" : "") + s;
}
function ekidenire(k) {
  var h = Math.floor(k / 3600), m = Math.floor((k - h * 3600) / 60), s = k - h * 3600 - m * 60;
  if (h > 0) return h + "時間" + (m < 10 ? "0" : "") + m + "分" + (s < 10 ? "0" : "") + s + "秒";
  return m + "分" + (s < 10 ? "0" : "") + s + "秒";
}
function hidukeire(d) {
  var st = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365], mo = 1;
  while (mo < 12 && d > st[mo]) mo++;
  return mo + "月" + (d - st[mo - 1]) + "日";
}
// ゲーム内の年（1年目＝2027年度）を実際の西暦に。世界陸上・五輪の開催年を実際のカレンダーに合わせるため（Round 11）
function realYear(y) { return ((typeof G !== "undefined" && G && G.baseYear) || 2027) + y - 1; }
function yearStr(y) { return realYear(y) + "年"; }
function hyokaOf(v) { var x = 7 - Math.floor((v - 231) / 60); if (x < 1) x = 1; if (x > 37) x = 37; return hyoka[x]; }

// ---------------- 駅伝コース（原作 kukajo 形式: [基準秒, スピ係数, スタ係数, 精神係数, 上り, 下り, 相手強さ列, km, 貢献基準]） --
function mkSec(km, up, down, type) {
  var base = Math.round((157 + 0.6 * km) * km);
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  return [base, r2(0.12 + 0.011 * km), r2(0.02 * km), r2(0.021 * km - 0.01), up, down, type, km, Math.round(base * 1.11)];
}
var EKIDEN = {
  chu_ken: { name: "県中学駅伝", prefLevel: true, lvl: 0.06, spread: 0.14, slot: 8, target: 3, qualTop: 1, next: "chu_zen", aceLeg: 0, secs: [mkSec(3, 0, 0, 3), mkSec(3, 1, 0, 7), mkSec(3, 0, 1, 11), mkSec(3, 0, 0, 6), mkSec(3, 1, 1, 12), mkSec(3, 0, 0, 8)] },
  chu_zen: { name: "全国中学駅伝", national: true, lvl: 0.0, spread: 0.04, slot: 12, target: 8, needQual: true, aceLeg: 0, secs: [mkSec(3, 1, 0, 3), mkSec(3, 1, 1, 7), mkSec(3, 1, 1, 11), mkSec(3, 1, 1, 6), mkSec(3, 1, 1, 12), mkSec(3, 1, 1, 8)] },
  kou_ken: { name: "県高校駅伝", prefLevel: true, lvl: 0.04, spread: 0.12, slot: 8, target: 3, qualTop: 1, next: "kou_zen", secs: [mkSec(10, 1, 0, 1), mkSec(3, 0, 0, 5), mkSec(8.1075, 1, 1, 6), mkSec(8.0875, 1, 0, 8), mkSec(3, 0, 1, 12), mkSec(5, 0, 1, 2), mkSec(5, 0, 0, 14)] },
  kou_zen: { name: "全国高校駅伝", national: true, lvl: 0.0, spread: 0.04, slot: 12, target: 8, needQual: true, secs: [mkSec(10, 2, 0, 1), mkSec(3, 0, 0, 5), mkSec(8.1075, 1, 2, 6), mkSec(8.0875, 2, 1, 8), mkSec(3, 0, 1, 12), mkSec(5, 0, 2, 2), mkSec(5, 0, 1, 14)] },
  sha_east: { name: "東日本実業団駅伝", lvl: 0.02, spread: 0.06, slot: 8, target: 8, qualTop: 12, next: "sha_ny", secs: [mkSec(12.2, 1, 0, 1), mkSec(13.6, 0, 1, 4), mkSec(15.6, 2, 1, 6), mkSec(7.6, 0, 0, 5), mkSec(15.8, 1, 2, 9), mkSec(8.4, 0, 0, 12), mkSec(13.0, 1, 1, 14)] },
  sha_ny: { name: "ニューイヤー駅伝", lvl: 0.0, spread: 0.02, slot: 12, target: 8, needQual: true, secs: [mkSec(12.3, 1, 0, 1), mkSec(21.9, 3, 2, 10), mkSec(15.3, 1, 1, 6), mkSec(7.6, 0, 0, 5), mkSec(15.9, 5, 2, 9), mkSec(11.4, 1, 3, 12), mkSec(15.6, 1, 1, 14)] }
};
// 大学編の駅伝は原作 kukamo 1〜16 をそのまま使用
function ekidenSpec(key) {
  if (typeof key === "number") {
    var secs = [];
    for (var s = 1; s <= ekikuka[key]; s++) secs.push(ORIG.kukajo[(key - 1) * 10 + s]);
    return { name: ekinama[key] + "駅伝", lvl: 0, kukamo: key, secs: secs, orig: true };
  }
  return EKIDEN[key];
}

// ---------------- 個人戦（原作インカレ式 / クロカン・ハーフ式） ----------------
// maxEv: 個人種目の出場上限（リレー除く）。中学の地区・県総体・県通信は1人2種目以内、全中は1人1種目、高校の県総体・ブロック・IHは1人3種目以内（README参照）。未指定は1種目（原作式のインカレ等）。
var MEET = {
  // 全中標準記録（2026年男子）：800 1'59''00 / 1500 4'06''50 / 3000 8'55''50
  // 出典: 全国中学校陸上選手権2026年標準記録（陸上競技モバイル / 月刊陸上競技）
  // prefLevel: 相手選手のタイムを選択中の都道府県の実データ（data_pref.js）から作る。heats: 800/1500は予選→決勝
  // 地区総体: 一発決勝。各種目6位以内が県総体へ。24人。県の記録表の約1/5（D=5）の選手が入る地区を再現（rivalBaseTimes）
  chu_chiku: { maxEv: 2, name: "地区中学総体", dists: ["800", "1500", "3000"], prefLevel: true, fieldN: 24, district: { D: 5, step: 2.2, cap: 14 }, lvl: 0.07, qualTop: 6, next: "chu_ken" },
  chu_ken: { maxEv: 2, name: "県中学総体", dists: ["800", "1500", "3000"], prefLevel: true, heats: true, lvl: 0.07, needQual: true, next: "chu_zenchu", qualTime: { "800": 11900, "1500": 24650, "3000": 53550 } },
  chu_tsushin: { maxEv: 2, name: "県通信陸上", dists: ["800", "1500", "3000"], prefLevel: true, heats: true, lvl: 0.07, next: "chu_zenchu", qualTime: { "800": 11900, "1500": 24650, "3000": 53550 } },
  chu_zenchu: { national: true, maxEv: 1, name: "全日本中学校選手権（全中）", dists: ["800", "1500", "3000"], heats: true, lvl: 0.0, needQual: true },
  kou_ken: { maxEv: 3, name: "県高校総体", dists: ["800", "1500", "5000"], prefLevel: true, heats: true, lvl: 0.05, qualTop: 6, next: "kou_chiku" },
  kou_chiku: { national: true, maxEv: 3, name: "地区高校総体", dists: ["800", "1500", "5000"], heats: true, lvl: 0.025, qualTop: 6, next: "kou_ih", needQual: true },
  kou_ih: { national: true, maxEv: 3, name: "インターハイ", dists: ["800", "1500", "5000"], heats: true, lvl: 0.0, needQual: true },
  dai_inkare: { name: "インカレ　１部", dists: ["1500", "5000", "10000", "half"], lvl: 0.0, orig: true },
  // 日本選手権（6月）。社会人編は誰でも出場、高校・大学編は申込資格記録が必要（JNC_STD 参照）。世界陸上・五輪の代表選考の対象
  sha_nihon: { name: "日本選手権", dists: ["800", "1500", "5000", "10000"], heats: true, lvl: -0.01, jnc: true, refOne: true },
  jnc_open: { name: "日本選手権", dists: ["800", "1500", "5000", "10000"], heats: true, lvl: -0.01, jnc: true, entryStd: true, refOne: true },
  // 世界陸上・オリンピック（日本代表に選ばれた種目だけ出場。相手は実際の大会の各ラウンドの記録から。data_world.js）
  wch: { name: "世界陸上", world: true, comp: "wch", dists: ["800", "1500", "5000", "10000"], maxEv: 2, lvl: 0 },
  oly: { name: "オリンピック", world: true, comp: "oly", dists: ["800", "1500", "5000", "10000"], maxEv: 2, lvl: 0 },
  sha_jitsu: { name: "全日本実業団選手権", dists: ["1500", "5000", "10000"], heats: true, lvl: 0.01 }
};
var ROAD = {
  chu_xc: { name: "中学クロカン", type: "xc", km: 3, prefLevel: true, lvl: 0.05 },
  kou_xc: { name: "高校クロカン", type: "xc", km: 8, prefLevel: true, lvl: 0.03 },
  dai_xc: { name: "クロカン", type: "xc", km: 8, lvl: 0, pts: true },
  dai_half: { name: "ハーフ", type: "half", km: 21.0975, lvl: 0, pts: true },
  sha_half: { name: "全日本実業団ハーフ", type: "half", km: 21.0975, lvl: -0.005 }
};

// ---------------- 都道府県レベル（data_pref.js の実データ） ----------------
// 中学: 全中通信2025 男子3年の指定大会記録（県別） / 高校: 全国高校リモート2025 男子（県別・全学年）
function prefTime(ed, dist, rank) { // 県内 rank 位相当の記録[cs]。存在する人数を超える順位は末尾の傾きで外挿
  var p = PREFDATA[G.prefId] || PREFDATA[13];
  var arr = p[ed === "chu" ? "chu" : "hs"][dist], n = arr.length, t;
  if (rank <= n) t = arr[rank - 1];
  else {
    var k0 = Math.max(0, n - 6), slope = n > 1 ? Math.max(1.5, (arr[n - 1] - arr[k0]) / Math.max(1, n - 1 - k0)) : 3;
    t = arr[n - 1] + (rank - n) * slope;
  }
  // 県大会の下位は「指定大会に出た人だけ」の実データだと極端に遅く（または少なく）なるので、8位相当の+7%(800m)/+10%(その他)に漸近して頭打ち
  if (rank > 8) { // 滑らかに頭打ち（同タイムの塊ができないように指数飽和: 8位+超過分 → 上限 t8*cap に漸近）
    var t8 = arr[Math.min(7, n - 1)], maxEx = t8 * (dist === "800" ? 0.07 : 0.10), ex = Math.max(0, t - t8);
    t = t8 + maxEx * (1 - Math.exp(-ex / maxEx));
  }
  return Math.floor(t * 100);
}
function prefIdx(ed) { var p = PREFDATA[G.prefId]; return p ? (ed === "chu" ? p.idxC : p.idxH) : 0; }
function lvlOf(spec) { return (spec.lvl || 0) + (spec.prefLevel ? prefIdx(G.ed) * 0.8 : 0); }
function prefName(id) { return PREFDATA[id] ? PREFDATA[id].n : ""; }
// 高校名は原作に倣い一文字を「虚/偽」に置き換えて架空化
function fuzzSchool(name) {
  if (name.length < 2) return name + "虚";
  var c = (name.charCodeAt(0) + name.charCodeAt(name.length - 1)) % 2 ? "偽" : "虚";
  return name.length >= 3 ? name.charAt(0) + c + name.slice(2) : name.charAt(0) + c;
}

// インカレ式の相手選手タイム（原作 frame140 の式。800m/3000m は同形式で追加）
function rivalMeetTime(dist, i) {
  var a = Math.floor((i - 1) / 3), c = (i - 1) % 3, r = R() < 0.2;
  switch (dist) {
    case "800": return r ? 10400 + a * 25 + c * 300 + Math.floor(R() * 1000) : 10800 + a * 10 + c * 220 + Math.floor(R() * 400);
    case "1500": return r ? 21200 + a * 50 + c * 600 + Math.floor(R() * 2000) : 22000 + a * 20 + c * 450 + Math.floor(R() * 800);
    case "3000": return r ? 46200 + a * 120 + c * 1620 + Math.floor(R() * 4200) : 48000 + a * 60 + c * 900 + Math.floor(R() * 1200);
    case "5000": return r ? 77000 + a * 200 + c * 2700 + Math.floor(R() * 7000) : 80000 + a * 100 + c * 1500 + Math.floor(R() * 2000);
    case "10000": return r ? 161000 + a * 200 + c * 4800 + Math.floor(R() * 10500) : 165000 + a * 200 + c * 1800 + Math.floor(R() * 5000);
    case "half": return r ? 3570 + a * 5 + c * 150 + Math.floor(R() * 200) : 3690 + a * 3 + c * 90 + Math.floor(R() * 120);
  }
}

// ---------------- 名前・部員生成（原作 frame31/73 の生成式を編ごとに能力帯だけ変更） ----------------
var uidSeq = 1;
function randomSei() { return ORIG.kouhoname[Math.floor(R() * 400) + 1]; }
function randomMei() { return ORIG.irename[Math.floor(R() * 200) + 1]; }
function newMemberArray() { var b = []; for (var p = 0; p <= 104; p++) b[p] = 0; return b; }
function genStat(ed, grade) {
  switch (ed) {
    case "chu": return grade == 1 ? Math.floor(R() * 40) : grade == 2 ? 40 + Math.floor(R() * 60) : 80 + Math.floor(R() * 80);
    case "kou": return 90 + 50 * (grade - 1) + Math.floor(R() * 110);
    case "dai": return 130 + 35 * (grade - 1) + Math.floor(R() * 150);
    case "sha": return 170 + 5 * Math.min(grade, 6) + Math.floor(R() * 150);
  }
}
function genCap(ed, s) {
  switch (ed) {
    case "chu": return s + 120 + Math.floor(R() * 150);
    case "kou": return s + 80 + Math.floor(R() * 120);
    case "dai": return s + 30 + Math.floor(R() * 100);
    default: return s + Math.floor(R() * 100);
  }
}
function makeMember(ed, grade, boost) {
  var b = newMemberArray();
  b[0] = uidSeq++;
  b[1] = randomSei(); b[2] = randomMei();
  b[3] = Math.floor(R() * 365) + 1;
  b[6] = ((ed === "chu" || ed === "kou") && G && G.prefId && R() < 0.85) ? G.prefId : Math.floor(R() * 47) + 1;
  b[7] = grade;
  for (var k = 11; k <= 13; k++) { b[k] = Math.max(0, genStat(ed, grade) + (boost ? Math.floor(boost * (0.6 + R() * 0.8)) : 0)); b[k + 3] = genCap(ed, b[k]); }
  initCommon(b);
  if (ed === "chu" || ed === "kou") initGrow(b, ed, grade);
  else { b[4] = Math.floor(R() * 10) + Math.floor(R() * 10) + Math.floor(R() * 10) + 157; b[5] = Math.floor((R() * 3 + 18) * b[4] * b[4] / 10000); }
  return b;
}
function initCommon(b) {
  b[18] = Math.floor(R() * 100) + 20; b[19] = 0; b[20] = 1; b[21] = 0;
  b[22] = Math.floor(R() * 50) - 15; b[23] = 0; b[24] = Math.floor(R() * 5);
  b[26] = Math.floor(R() * 4);
  switch (b[26]) {
    case 0: b[25] = Math.floor(R() * 4) + 1; break;
    case 1: b[25] = Math.floor(R() * 4); break;
    case 2: b[25] = Math.floor(R() * 3); break;
    case 3: b[25] = Math.floor(R() * 2); break;
  }
  b[25] += 0.5; b[26] += 0.5;
  b[28] = 1; b[29] = 1; b[30] = 1; b[31] = 0; b[32] = 0;
  b[33] = 599999; b[34] = 599999; b[35] = 599999; b[36] = 35999; b[61] = 599999; b[63] = 599999;
  for (var p = 41; p < 45; p++) b[p] = 21;
  b[51] = b[52] = b[53] = b[54] = 0; b[57] = 0; b[58] = 0;
}
function makePlayer(sei, mei) {
  var b = newMemberArray();
  b[0] = uidSeq++; b[1] = sei; b[2] = mei;
  b[3] = Math.floor(R() * 365) + 1;
  b[6] = Math.floor(R() * 47) + 1; b[7] = 1;
  for (var k = 11; k <= 13; k++) { b[k] = 20 + Math.floor(R() * 30); b[k + 3] = 340 + Math.floor(R() * 80); }
  initCommon(b);
  b[18] = 20 + Math.floor(R() * 40); b[22] = Math.floor(R() * 30) - 15;
  initGrow(b, "chu", 1);
  return b;
}


// ---------------- 身長・体重の成長（表示のみ。練習・レースの計算式は変えない） ----------------
// 文部科学省「学校保健統計」男子の4月1日満年齢の代表値（令和元年度前後の全国平均に準拠）。
// 令和5年度は健診時期の延長で12歳が154.2cmと高く出るため、中1開始時点としては152.6cmを使う。
// 12→17歳: 152.6, 159.7, 165.4, 168.4, 169.9, 170.8、18〜20歳で約171.4cmで止まる。
var HT_AVG = [152.6, 159.7, 165.4, 168.4, 169.9, 170.8, 171.2, 171.4];
function htAvgAt(t) { // t = 中1の4/1からの経過年
  if (t <= 0) return HT_AVG[0];
  var last = HT_AVG.length - 1;
  if (t >= last) return HT_AVG[last];
  var i = Math.floor(t), f = t - i;
  return HT_AVG[i] + (HT_AVG[i + 1] - HT_AVG[i]) * f;
}
function fNormal(t) {
  var a0 = HT_AVG[0], a1 = HT_AVG[HT_AVG.length - 1];
  return Math.max(0, Math.min(1, (htAvgAt(t) - a0) / (a1 - a0)));
}
function fEarly(t) { return 1 - Math.exp(-Math.max(0, t) / 0.70); } // 中3で約94%、高1でほぼ完了
function fLateTime(t) { return fNormal(Math.max(0, t - 0.6) * 0.78); } // 遅れて高校〜大学前半まで
function statSum(b) { return (b[11] || 0) + (b[12] || 0) + (b[13] || 0); }
function growYears(b) { return (!G || !b[66] || b[73] == null) ? 0 : Math.max(0, (G.year - b[73]) * 365 + dayOrd(G.day)) / 365; }
function seichouName(b) { return SEICHOU[b[65]] || ""; }
function rollAdult(typ) {
  if (typ === 1) return 164 + Math.floor(R() * 15); // 164-178
  if (typ === 2) return 163 + Math.floor(R() * 19); // 163-181
  return 160 + Math.floor(R() * 26); // 160-185
}
function rollStartH(typ, adult) {
  var h;
  if (typ === 1) h = 152.6 + 6 + R() * 2 + (R() - 0.5) * 2; // 中1で平均+6〜8cm
  else if (typ === 2) h = 152.6 + (R() + R() + R() - 1.5) * 4;
  else h = 152.6 - 4 - R() * 3 + (R() - 0.5) * 2; // 中1で短め（おおよそ145〜149）
  var room = typ === 1 ? 3 : typ === 2 ? 8 : 12;
  return Math.round(Math.max(140, Math.min(h, adult - room)) * 10) / 10;
}
function heightNow(b) {
  var typ = b[65], h0 = b[67], ad = b[66], t = growYears(b), f;
  if (typ === 1) f = fEarly(t);
  else if (typ === 2) f = fNormal(t);
  else {
    var fa = Math.max(0, Math.min(1, (statSum(b) - (b[68] || 0)) / 200));
    var fl = fLateTime(t);
    f = Math.max(fl, 0.85 * fa + 0.15 * fl);
  }
  f = Math.max(0, Math.min(1, f));
  return h0 + (ad - h0) * f;
}
function weightNow(b) {
  var f = b[66] === b[67] ? 1 : Math.max(0, Math.min(1, (b[4] - b[67]) / (b[66] - b[67])));
  var bmi = (b[69] || 19) - 1.1 * (1 - f);
  return bmi * b[4] * b[4] / 10000;
}
function applyBody(b) {
  if (!b || !b[66]) return;
  var h = heightNow(b);
  if (!(b[4] > h)) b[4] = h; // 縮まない
  var w = weightNow(b); // 更新後の身長で体重を出す
  if (growYears(b) < 8 || b[4] < b[66] - 0.2) b[5] = w;
  else if (!b[5]) b[5] = w;
}
function initGrow(b, ed, grade, migrate) {
  if (!b || b[66]) { applyBody(b); return; }
  if (ed !== "chu" && ed !== "kou" && !(migrate && b === (G && G.buin && G.buin[G.P]))) return;
  var typ = 1 + Math.floor(R() * 3);
  if (migrate && b[4] >= 150 && b[4] <= 159 && (!G || G.ed === "chu")) typ = b[4] <= 152 ? 3 : b[4] <= 156 ? 2 : 1;
  var adult = rollAdult(typ);
  if (migrate && b[4] > adult) adult = Math.min(185, Math.round(b[4]) + 2);
  var h0 = (migrate && b[4] >= 145 && b[4] <= 162 && (!G || G.ed === "chu" && b[7] === 1)) ? b[4] : rollStartH(typ, adult);
  var yOff = (ed === "kou" ? 3 : ed === "dai" ? 6 : ed === "sha" ? 10 : 0) + Math.max(0, (grade || 1) - 1);
  b[65] = typ; b[66] = adult; b[67] = h0;
  if (!migrate) b[74] = rollCurve(typ);
  b[68] = (grade <= 1 && ed === "chu") ? statSum(b) : Math.max(40, statSum(b) - 35 * yOff);
  b[69] = 18.2 + R() * 2.0;
  b[73] = (G && G.year != null) ? G.year - yOff : 1 - yOff; // 0や負もあり（中2・中3で入部したチームメイト）
  if (migrate) migrateCurve(b);
  applyBody(b);
}
// =====================================================================
//  成長曲線（Round 12）
//   原作の練習式は変えず、練習の伸び（itigun/nigun と上限の伸び rezohantei）に「その時期の倍率」をかける。
//   倍率は選手ごとに、成長タイプ(b[65])から作成時に抽選した曲線 b[74] で決まる。
//     m(t) = k × (f0 + A × exp(-((t-c)/w)²/2)) × 〔停止点 s のあと 残存率 r まで下がる〕     t = 中1の4/1からの経過年（gfAt と同じ時間軸）
//   c=伸びる時期の中心 w=その幅 A=山の高さ f0=ふだんの倍率 s=頭打ちの時期 r=頭打ち後の伸びの残り（0〜1）
//   td/dr=この時期から衰える・衰えの速さ（能力値/年）。k は「中1〜社会人8年目の倍率の合計」がタイプ別の目標値になるよう正規化する。
//   伸びは「累積の倍率」でほぼ決まる（原作の式は目標値との差に比例して伸びが鈍る）ので、タイプが違っても最終的な到達点は近く、時期だけが変わる。
//   表示は従来どおりA〜Gの評価のみ（数値は出さない）。曲線のない部員（大学・社会人のチームメイト）は倍率1のまま。
// =====================================================================
var GROW_T_END = 18; // 中1〜社会人8年目の終わり
var GROW_KAP = { 1: 1.0, 2: 1.0, 3: 1.04 }; // 倍率の合計の目標（÷18）。早熟は早く伸びきる分、わずかに低く、晩成は遅い分わずかに高く（タイプ間の到達点をそろえる調整）
function rnorm() { return (R() + R() + R() - 1.5) * 2; } // 平均0・標準偏差およそ1
function clampN(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
function curveRaw(c, t) {
  var z = (t - c.c) / c.w, m = c.f0 + c.A * Math.exp(-0.5 * z * z);
  if (c.s < 90) { var x = clampN((t - c.s) / 0.8, 0, 1); m *= 1 - (1 - c.r) * x * x * (3 - 2 * x); }
  return m;
}
function curveAt(c, t) { return Math.min(5, c.k * curveRaw(c, t)); }
function curveNormalize(c, kap, t0) {
  var I = 0, from = t0 || 0; c.k = 1;
  for (var t = from; t < GROW_T_END; t += 0.05) I += curveRaw(c, t) * 0.05;
  c.k = clampN(kap * (GROW_T_END - from) / Math.max(0.2, I), 0.3, 3);
}
// typ: 1早熟 2普通 3晩成。pat: 0=そのタイプらしい型  1=例外（早熟なのに伸び続ける／晩成だが控えめにしか花開かない など）
function rollCurve(typ, t0) {
  var c = { typ: typ, pat: 0, k: 1, c: 6, w: 1.5, A: 1.5, f0: 0.6, s: 99, r: 1, td: 17 + R() * 0.8, dr: 4 + R() * 4, h: 0 };
  var u = R(), atyp = R() < 0.10, shape = typ;
  if (atyp) { c.pat = 1; shape = typ === 1 ? 2 : typ === 3 ? 2 : (R() < 0.5 ? 1 : 3); } // 例外：隣のタイプの型
  if (shape === 1) {
    if (u < 0.55) { // 高校で一気に伸びて、そのあと止まる
      c.c = clampN(3.4 + 0.7 * rnorm(), 2.3, 4.9); c.w = 0.7 + R() * 0.6; c.A = 2.0 + R() * 1.4; c.f0 = 0.5 + R() * 0.3;
      c.s = c.c + c.w * (1.2 + R() * 0.8); c.r = 0.0 + R() * 0.07;
    } else if (u < 0.9) { // 中3〜高2が中心で、大学の前半まで伸びて頭打ち
      c.c = clampN(3.8 + 0.7 * rnorm(), 2.6, 5.0); c.w = 1.3 + R() * 0.8; c.A = 1.2 + R() * 0.8; c.f0 = 0.65 + R() * 0.25;
      c.s = 5.5 + R() * 2.5; c.r = 0.03 + R() * 0.12;
    } else { // 早熟だが長く伸びる
      c.c = 4 + R() * 3; c.w = 2 + R(); c.A = 1.0 + R() * 0.6; c.f0 = 0.7 + R() * 0.2; c.s = 12 + R() * 4; c.r = 0.35 + R() * 0.3;
    }
    if (typ === 1 && !atyp && R() < 0.55) { c.td = 13 + R() * 3.2; c.dr = 5 + R() * 6; } // 社会人の途中から、すこし落ちる人もいる
  } else if (shape === 2) {
    c.c = clampN(7.2 + 1.4 * rnorm(), 5.0, 10.0); c.w = 1.4 + R() * 1.0; c.A = 1.4 + R() * 0.9; c.f0 = 0.55 + R() * 0.25;
    if (u < 0.25) { c.s = c.c + c.w * (2 + R() * 1.5); c.r = 0.15 + R() * 0.25; } // 一部は大学後半〜社会人で頭打ち
  } else {
    if (u < 0.55) { // 大学後半〜社会人で一気に開花
      c.c = clampN(11.5 + 1.7 * rnorm(), 8.5, 15.5); c.w = 1.0 + R() * 0.9; c.A = 2.8 + R() * 1.4; c.f0 = 0.25 + R() * 0.15;
    } else if (u < 0.9) { // ゆっくり長く伸びる
      c.c = clampN(10 + 1.5 * rnorm(), 8.0, 13.5); c.w = 2.0 + R() * 1.2; c.A = 1.6 + R() * 0.8; c.f0 = 0.4 + R() * 0.15;
    } else { // 開花は控えめ
      c.c = 9 + R() * 4; c.w = 1.5 + R(); c.A = 0.7 + R() * 0.5; c.f0 = 0.6 + R() * 0.2;
    }
  }
  if (typ === 3 && atyp) { c.A = 0.6 + R() * 0.6; c.f0 = 0.55 + R() * 0.25; } // 晩成だが控えめにしか花開かない
  if (typ === 2) { c.td = 17 + R() * 0.8; c.dr = 4 + R() * 4; }
  curveNormalize(c, GROW_KAP[typ], t0 || 0);
  return c;
}
function assignCurve(b, typ, t0) { b[74] = rollCurve(typ || b[65] || 2, t0); return b[74]; }
function curveGain(b) { // いまの練習の伸びの倍率（曲線のない選手は 1）
  var c = b && b[74]; if (!c) return 1;
  return curveAt(c, growYears(b));
}
function ageDecline(b) { // 年齢による衰え：曲線の衰え開始（td）を過ぎたら、毎日わずかに能力が落ちる
  var c = b[74], t = growYears(b); if (!c || t <= c.td) return;
  var d = c.dr * Math.min(1, (t - c.td) / 1.0) / 365;
  for (var k = 11; k <= 13; k++) if (b[k] > 0) b[k] -= d;
}
// ヒント（数値は出さない）：急成長が始まった／伸び悩み／衰え。選手本人にだけ、1回ずつ
function growthTick() {
  if (!G || !G.buin || !G.P) return;
  var b = G.buin[G.P], c = b[74]; if (!c || G.day % 7 !== 0) return;
  var t = growYears(b), msg = null, m = curveAt(c, t);
  if (!(c.h & 1) && c.A * c.k >= 1.6 && t >= c.c - 0.6 * c.w && t < c.c + c.w && m >= 1.5) { c.h |= 1; msg = "最近、練習の手応えが違う。体がぐんぐん強くなっている気がする！（急成長期）"; }
  else if (!(c.h & 2) && c.s < 90 && c.r < 0.5 && t > c.s + 0.4) { c.h |= 2; msg = "同じ練習をしても、記録がなかなか伸びなくなってきた…（伸び悩み）"; }
  else if (!(c.h & 4) && t > c.td + 0.4) { c.h |= 4; msg = "疲れが抜けにくくなってきた。年齢による衰えが出てくる時期かもしれない。（衰え）"; }
  else if (!(c.h & 8) && c.typ === 3 && c.pat === 0 && t >= 1.5 && t < 4 && m < 0.7) { c.h |= 8; msg = "なかなか結果が出ないが、まだ体は成長の途中。焦らず続けよう。（晩成型）"; }
  if (msg) { G.log.push(msg); G.nyMsg = (G.nyMsg || []).concat([msg]); }
}
// 旧セーブ（ver<5）：成長タイプはあるが曲線がない選手に曲線を割り当てる。これまでの成長は変えず、これからの倍率の合計だけ標準並みにそろえる
function migrateCurve(b) {
  var typ = b[65] || 2, c = rollCurve(typ), t0 = growYears(b);
  if (c.s < t0) c.r = Math.max(c.r, 0.3); // すでに頭打ちの時期をすぎている人も、残りの期間は少しは伸びる
  if (t0 > 0.05 && t0 < GROW_T_END - 0.5) curveNormalize(c, GROW_KAP[typ], t0);
  c.h = 15; // ヒントは出さない
  b[74] = c;
}
function ensureGrowAll() {
  if (!G || !G.buin) return;
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i];
    if (!b) continue;
    if (b[66]) { applyBody(b); if (!b[74] && b[65]) migrateCurve(b); continue; }
    if (i === G.P || G.ed === "chu" || G.ed === "kou") initGrow(b, G.ed, b[7], true);
  }
}
// ---------------- 対戦チーム名 ----------------
var TEAMNAMES = {
  chu: ["桜ヶ丘中", "東山中", "西原中", "北野中", "南台中", "緑ヶ丘中", "若葉中", "青葉中", "旭中", "朝日中", "松風中", "白樺中", "富士見中", "大和中", "明星中", "光陽中", "清水中", "港南中", "浜田中", "山手中", "城北中", "中央中", "高台中", "泉中", "川辺中", "春日中", "稲葉中", "千歳中", "宮前中", "平岡中"],
  kou: ["仙偽育英", "佐虚久長聖", "西偽脇工", "世虚羅", "洛偽南", "倉虚敷", "須偽磨学園", "九虚州学院", "大偽牟田", "学虚法石川", "埼偽玉栄", "八千代松陽", "鳥取城南", "青森山緑", "札幌山の上", "宮崎日太", "鹿児島実虚", "浜松日偽体", "八虚頭", "小虚林", "豊川虚", "智偽辯カレッジ", "九州学虚院", "東農大三", "市立船偽橋", "那須拓虚陽", "出偽水中央", "伊賀白偽鳳", "美濃加虚茂", "高偽知農"],
  sha: ["旭化製", "トヨダ自動車", "富士痛", "ホンタ", "コニカミノルダ", "日清食晶", "住友伝工", "三菱重功", "ヤグルト", "黒崎播麿", "安川伝機", "GNO", "サンベルグス", "SUBARO", "JR亜日本", "カネボー", "中国伝力", "トヨダ紡職", "SGホールディンクス", "日立物留", "愛三工業虚", "九伝工", "ロジスティード虚", "大塚製約", "マツタ", "西鉄虚", "NTT西虚", "ひらまつ病院虚", "埼玉医科大虚", "中電工虚"]
};
// ---------------- 学校名（県大会の相手は、その県の学校だけ） ----------------
// data_school.js: 県ごとの市町村名と、2025県中学駅伝の実際の出場校名。高校名は 市町村名＋高 などで作る（有名校は fuzzSchool で架空化）
var HS_SUFFIX = ["高", "東高", "西高", "南高", "北高", "中央高", "第一高", "工業高", "商業高", "学園高"];
function shuffled(a) { a = a.slice(); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(R() * (k + 1)); var x = a[k]; a[k] = a[j]; a[j] = x; } return a; }
function hsNameCands(pid) {
  var sd = SCHOOLDATA[pid], out = [];
  sd.cities.forEach(function (c) { HS_SUFFIX.forEach(function (s, k) { if (k < 5 || (k + c.length) % 3 === 0) out.push(c + s); }); });
  return out;
}
function localSchoolNames(pid, ed, n) { // その県の学校名 n 校（重複なし）
  var sd = SCHOOLDATA[pid], names = [];
  if (ed === "chu") {
    names = shuffled(sd.chu);
    if (names.length < n) {
      var cs = [];
      sd.cities.forEach(function (c) { ["中", "第一中", "第二中", "東中", "西中", "南中", "北中"].forEach(function (s) { cs.push(c + s); }); });
      shuffled(cs).forEach(function (x) { if (names.indexOf(x) < 0) names.push(x); });
    }
  } else {
    var cands = shuffled(hsNameCands(pid)), famous = PREFDATA[pid] ? fuzzSchool(PREFDATA[pid].ekiHteam) + "高" : null;
    names = famous ? [famous].concat(cands) : cands;
  }
  return names.slice(0, n);
}
function natSchoolNames(ed, n, exceptPref) { // 全国大会・ブロック大会：各都道府県から1校ずつ
  var ps = [];
  for (var q = 1; q <= 47; q++) ps.push(q);
  ps = shuffled(ps);
  var out = [];
  ps.forEach(function (q) {
    if (out.length >= n) return;
    if (q === exceptPref && ps.length > n) return;
    out.push(localSchoolNames(q, ed, 1 + Math.floor(R() * 4)).slice(-1)[0] || "");
  });
  return out;
}
function genTeamPool(ed) {
  var names = (ed === "chu" || ed === "kou") ? localSchoolNames(G.prefId, ed, 32) : TEAMNAMES[ed];
  names = names.filter(function (n) { return n !== G.teamName; }).slice(0, 30);
  var pool = [];
  for (var t = 0; t < names.length; t++) {
    var d = [names[t]];
    for (var c = 1; c <= 15; c++) { d.push(2 + Math.floor(R() * 5)); d.push(1 + Math.floor(R() * 4)); } // 原作 daikijo と同じ値域
    pool.push({ d: d, form: Math.floor(R() * 7) });
  }
  return pool;
}
