// =====================================================================
//  ゲーム進行（編・日程・大会）
// =====================================================================
var ED = {
  chu: { name: "中学生編", short: "中学", years: 3, teammates: 10, ref: 1.10, gradeLabel: function (g) { return "中" + g; } },
  kou: { name: "高校生編", short: "高校", years: 3, teammates: 10, ref: 1.025, gradeLabel: function (g) { return "高" + g; } },
  dai: { name: "大学編", short: "大学", years: 4, teammates: 23, ref: 1.0, gradeLabel: function (g) { return g + "年"; } },
  sha: { name: "社会人編", short: "社会人", years: 8, teammates: 23, ref: 1.0, gradeLabel: function (g) { return g + "年目"; } }
};
var ED_ORDER = ["chu", "kou", "dai", "sha"];
var DIST_LABEL = { "800": "800m", "1500": "1500m", "3000": "3000m", "5000": "5000m", "10000": "10000m", "half": "ハーフ", "1500_1": "1年1500m", "1500_2": "2年1500m", "3000_3": "3年3000m" };
// Round 18: 学年別の種目（1年1500m・2年1500m・3年3000m）は「種目_学年」で表す。タイム・自己ベスト・県の記録表などは元の距離（dBase）で扱う
function dBase(d) { var k = String(d).indexOf("_"); return k < 0 ? d : String(d).slice(0, k); }
function dGrade(d) { var k = String(d).indexOf("_"); return k < 0 ? 0 : +String(d).slice(k + 1); }
// 学年別種目の県の相手の強さ：県の記録表（全中通信の3年）に対する倍率（1年は3年より遅い。実際の県通信・JOの1年・2年の記録から）
var DIST_GF = { "1500_1": 1.06, "1500_2": 1.03, "3000_3": 1 };
var PB_IDX = { "1500": [33, 37], "5000": [34, 38], "10000": [35, 39], "half": [36, 40], "800": [61, 62], "3000": [63, 64], "1500_1": [33, 37], "1500_2": [33, 37], "3000_3": [63, 64] };
var IMAAKYO = { "800": 0.8, "1500": 1.5, "3000": 3, "5000": 5, "10000": 10, "half": 21.1 };
var SEIKAKU = ["ふつう", "せっかち", "マイペース", "気分屋", "勝負師"]; // 原作は数値のみ表示（名称は推測で付与）
var SEICHOU = [null, "早熟", "普通", "晩成"]; // 1早熟 2普通 3晩成（原作にはない。表示用。計算式には使わない）

// Round 14: 学年補正（タイムに倍率をかける方式）は廃止。中学・高校の選手は能力そのものが「大人の基準」より低い（マイナスもあり）ところから始まり、
// タイムはすべて原作と同じ式で出す。体の成熟による能力の上がり方は「成長曲線」の matTick（logic_game.js 後半）を参照。
var ED_T0 = { chu: 0, kou: 3, dai: 6, sha: 10 };
// 編ごとの種目（記録会・自己ベスト表・歴代記録）。中学は800/1500/3000、高校は800/1500/5000（10000m・ハーフは出ない）
var ED_DISTS = { chu: ["800", "1500", "3000"], kou: ["800", "1500", "3000", "5000"], dai: ["800", "1500", "3000", "5000", "10000", "half"], sha: ["800", "1500", "3000", "5000", "10000", "half"] }; // Round 19: 高校・大学・社会人も年1回の記録会で3000m
function nameOf(i) { var b = G.buin[i]; return b[1] + " " + b[2]; }

// ---------------- 記録会・トラック種目のタイム（原作 frame100 の式 + 800m/3000m を同形式で追加） --------
function trackBase(dist, sp, st, se, rawSp) {
  var v; dist = dBase(dist);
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
  dist = dBase(dist);
  var b = G.buin[i], kh = karihiroOf(b, withCond);
  var berus2 = trackBase(dist, b[11] - kh, b[12] - kh, b[13] - kh, b[11]);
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
// Round 14: G未満（能力がマイナス）は評価なし（""）。0以上でG、あとは原作どおり
function hyokaOf(v) { if (v < 0) return ""; var x = 7 - Math.floor((v - 231) / 60); if (x < 1) x = 1; if (x > 37) x = 37; return hyoka[x]; }

// ---------------- 駅伝コース（原作 kukajo 形式: [基準秒, スピ係数, スタ係数, 精神係数, 上り, 下り, 相手強さ列, km, 貢献基準]） --
function mkSec(km, up, down, type) {
  var base = Math.round((157 + 0.6 * km) * km);
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  return [base, r2(0.12 + 0.011 * km), r2(0.02 * km), r2(0.021 * km - 0.01), up, down, type, km, Math.round(base * 1.11)];
}
// Round 14: 中学・高校の短い区間（10km 未満）は、スピ係数を距離に比例させる（0.023×km。10km でこれまでの式と一致）。
// 能力がマイナスから始まる中高生では、従来の係数（0.12＋0.011×km）だと 3km 区間がトラックの 3000m より 1分以上遅くなるため。式の形（原作 kukajo 形式）は同じ
function mkSecJ(km, up, down, type) { var s = mkSec(km, up, down, type); if (km < 10) s[1] = Math.round(0.023 * km * 100) / 100; return s; }
// Round 15: 中学駅伝（3km×6）の区間の式は、トラック3000mの式（基準 468秒、スピ0.084・スタ0.042・精神0.036 /能力1あたり秒）と同じ形・同じ値に。
// 区間タイム ≒ その選手のトラック3000m（同じ疲労・調子のとき）。上り下りの項（sec[4],sec[5]）は従来どおり。sec[8]（貢献の基準）は従来の値のまま
function mkSecC(km, up, down, type) { var s = mkSec(km, up, down, type), k = km / 3; s[0] = Math.round(156 * km); s[1] = Math.round(0.084 * k * 1000) / 1000; s[2] = Math.round(0.042 * k * 1000) / 1000; s[3] = Math.round(0.036 * k * 1000) / 1000; return s; }
var EKIDEN = {
  chu_ken: { name: "県中学駅伝", prefLevel: true, lvl: 0.06, spread: 0.14, slot: 8, target: 3, qualTop: 1, next: "chu_zen", aceLeg: 0, secs: [mkSecC(3, 0, 0, 3), mkSecC(3, 1, 0, 7), mkSecC(3, 0, 1, 11), mkSecC(3, 0, 0, 6), mkSecC(3, 1, 1, 12), mkSecC(3, 0, 0, 8)] },
  chu_zen: { name: "全国中学駅伝", national: true, lvl: 0.0, spread: 0.04, slot: 12, target: 8, needQual: true, aceLeg: 0, secs: [mkSecC(3, 1, 0, 3), mkSecC(3, 1, 1, 7), mkSecC(3, 1, 1, 11), mkSecC(3, 1, 1, 6), mkSecC(3, 1, 1, 12), mkSecC(3, 1, 1, 8)] },
  kou_ken: { name: "県高校駅伝", prefLevel: true, lvl: 0.04, spread: 0.12, slot: 8, target: 3, qualTop: 1, next: "kou_zen", secs: [mkSecJ(10, 1, 0, 1), mkSecJ(3, 0, 0, 5), mkSecJ(8.1075, 1, 1, 6), mkSecJ(8.0875, 1, 0, 8), mkSecJ(3, 0, 1, 12), mkSecJ(5, 0, 1, 2), mkSecJ(5, 0, 0, 14)] },
  kou_zen: { name: "全国高校駅伝", national: true, lvl: 0.0, spread: 0.04, slot: 12, target: 8, needQual: true, secs: [mkSecJ(10, 2, 0, 1), mkSecJ(3, 0, 0, 5), mkSecJ(8.1075, 1, 2, 6), mkSecJ(8.0875, 2, 1, 8), mkSecJ(3, 0, 1, 12), mkSecJ(5, 0, 2, 2), mkSecJ(5, 0, 1, 14)] },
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
  chu_ken: { maxEv: 2, name: "県中学総体", dists: ["800", "1500", "3000"], prefLevel: true, heats: true, tr: ["1500"], trSize: 16, lvl: 0.07, needQual: true, next: "chu_zenchu", qualTime: { "800": 11900, "1500": 24650, "3000": 53550 } },
  chu_tsushin: { maxEv: 2, name: "県通信陸上", dists: ["800", "1500", "3000", "1500_1"], prefLevel: true, heats: true, tr: ["1500", "1500_1"], trSize: 16, lvl: 0.07, next: "chu_zenchu", qualTime: { "800": 11900, "1500": 24650, "3000": 53550 } },
  // Round 18: ジュニアオリンピック（10月）。1年1500m・2年1500m・3年3000m（実際の A/B/C は学年別）。各都道府県の代表が出る全国大会。全種目タイムレース決勝（予選・準決勝なし）
  //   県代表の選考：その年の4月1日から前日までの最高記録が、県内の同学年の3位相当（県の記録表×学年の倍率）以内
  chu_jo: { maxEv: 1, name: "ジュニアオリンピック", dists: ["1500_1", "1500_2", "3000_3"], nat: "jo", sel: "jo", tr: ["1500_1", "1500_2", "3000_3"], trSize: 18, lvl: 0, teamMax: 2 },
  // 国民スポーツ大会（国体）5000m（10月上旬）。県代表に選ばれたとき、出場するかどうかを選べる。タイムレース（一発）決勝
  kou_kokutai: { maxEv: 1, name: "国民スポーツ大会（少年A）", dists: ["5000"], nat: "kokutai", sel: "kokutaiA", minGrade: 2, lvl: 0, teamMax: 2 },
  dai_kokutai: { maxEv: 1, name: "国民スポーツ大会（成年）", dists: ["5000"], nat: "kokutai", sel: "kokutaiN", lvl: 0, teamMax: 2 },
  sha_kokutai: { maxEv: 1, name: "国民スポーツ大会（成年）", dists: ["5000"], nat: "kokutai", sel: "kokutaiN", lvl: 0, teamMax: 2, retired: true }, // Round 19: 社会人編からは外した（旧セーブの済みの記録のため定義だけ残す）
  // 国体 少年B 3000m（中学3年＋高校1年）。県予選（8月下旬〜9月）で優勝すると県代表。国体はタイムレース決勝
  chu_kokutaiB: { maxEv: 1, name: "国民スポーツ大会（少年B）", dists: ["3000"], nat: "kokutai", sel: "kokutaiB", tr: ["3000"], trSize: 24, grade: 3, lvl: 0, teamMax: 1 },
  kou_kokutaiB: { maxEv: 1, name: "国民スポーツ大会（少年B）", dists: ["3000"], nat: "kokutai", sel: "kokutaiB", tr: ["3000"], trSize: 24, grade: 1, lvl: 0, teamMax: 1 },
  chu_kyosenB: { maxEv: 1, name: "国体県予選（少年B 3000m）", dists: ["3000"], kyosen: true, tr: ["3000"], trSize: 30, grade: 3, lvl: 0 },
  kou_kyosenB: { maxEv: 1, name: "国体県予選（少年B 3000m）", dists: ["3000"], kyosen: true, tr: ["3000"], trSize: 30, grade: 1, lvl: 0 },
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
  kou_xc: { name: "高校クロカン", type: "xc", km: 10, prefLevel: true, lvl: 0.03 },
  dai_xc: { name: "クロカン（ハーフ）", type: "half", km: 21.0975, lvl: 0, pts: true },
  dai_half: { name: "ハーフ", type: "half", km: 21.0975, lvl: 0, pts: true },
  sha_half: { name: "全日本実業団ハーフ", type: "half", km: 21.0975, lvl: -0.005 }
};

// ---------------- 都道府県レベル（data_pref.js の実データ） ----------------
// 中学: 全中通信2025 男子3年の指定大会記録（県別） / 高校: 全国高校リモート2025 男子（県別・全学年）
function prefTime(ed, dist, rank, pid) { // 県内 rank 位相当の記録[cs]。存在する人数を超える順位は末尾の傾きで外挿（pid: 他の県を引くとき）
  dist = dBase(dist);
  var p = PREFDATA[pid || G.prefId] || PREFDATA[13];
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
  for (var k = 11; k <= 13; k++) { b[k] = genStat(ed, grade) + (boost ? Math.floor(boost * (0.6 + R() * 0.8)) : 0); // Round 16: 0 で止めない（boost がマイナスの弱い学校。Round 14 の未成熟の差し引きの前なので、もともと0以上だった）
    b[k + 3] = genCap(ed, b[k]); }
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
// 成長曲線用の時間軸（年度単位。1〜3月は前の年度のつづき。growYears は1〜3月に1年ぶん飛ぶので曲線には使わない）
function curveYears(b) { return (!G || !b[66] || b[73] == null) ? 0 : Math.max(0, ((G.day >= 91 ? G.year : G.year - 1) - b[73]) * 365 + dayOrd(G.day)) / 365; }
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
    var fa = Math.max(0, Math.min(1, (statSum(b) + 3 * matOff(b) - (b[68] || 0)) / 200)); // 成熟前の差し引き分は除いて「練習で伸びた分」で見る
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
  ensureMaturity(b, migrate && G && G.ed !== "chu" && G.ed !== "kou"); // Round 14: 未成熟の分だけ能力を下げて始める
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
function rnorm() { return (R() + R() + R() - 1.5) * 2; } // 平均0・標準偏差およそ1
function clampN(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
function curveRaw(c, t) {
  var z = (t - c.c) / c.w, m = c.f0 + c.A * Math.exp(-0.5 * z * z);
  if (c.s < 90) { var x = clampN((t - c.s) / 0.8, 0, 1); m *= 1 - (1 - c.r) * x * x * (3 - 2 * x); }
  return m;
}
function curveAt(c, t) { return Math.min(6, c.k * curveRaw(c, t)); }
// typ: 1早熟 2普通 3晩成。pat: 0=そのタイプらしい型  1=例外
// Round 13: 倍率の合計をそろえる正規化はやめた。選手ごとに「ピークの時期 P」（＝伸びの山の中心 c と、衰え始め dp のもと）をタイプ別の広い分布から抽選する。
//   タイプは傾向であって決まりではない：早熟でも大学・社会人でピークの人がいて、晩成でも大学でピークの人がいる。分布は重なる。
//   P のあと（dp）から能力は少しずつ落ちるので、生涯ベストはピークのころの記録になる。
var PEAK_MIX = { // [確率, 中心, ばらつき, 下限, 上限]  P は中1の4/1からの年数（高1=3, 大1=6, 社1=10）
  1: [[0.60, 4.3, 0.6, 3.0, 5.2], [0.23, 7.2, 1.0, 6.0, 9.0], [0.17, 12.0, 1.8, 9.5, 16.0]],
  2: [[0.14, 4.9, 0.5, 3.8, 5.6], [0.42, 7.8, 1.1, 6.0, 9.6], [0.44, 12.5, 1.8, 9.8, 16.5]],
  3: [[0.05, 5.0, 0.4, 4.2, 5.6], [0.25, 8.3, 0.9, 6.5, 9.8], [0.70, 13.0, 1.8, 10.0, 17.0]]
};
var CURVE_K_EARLY = 1.25; // ピークが高校までの選手の伸びの倍率（Round 20: 2.3→1.25。高校でピークの選手が大人と同じ実力になって高校記録を大きく超えないように。生涯ベストはやや遅く=13分40秒台）
var CURVE_KSCALE = 0.85; // Round 17: 練習の強度が増え、中学でも疲れずに練習できるようになった分の伸びすぎを抑える（全体の倍率）
var PEAK_K = { 1: 1.0, 2: 1.0, 3: 1.04 }; // タイプ別の伸びの大きさの補正（晩成はわずかに大きく：晩成が単に損にならないように）
var TAL_D = 260, TAL_K = 0.0; // Round 19: 素質 1 あたり 未成熟の差し引き -TAL_D、伸びの倍率 +TAL_K
function rollTalent() { var t = rnorm(); if (R() < 0.02) t += 1.0 + 1.5 * R(); return t; } // まれに飛び抜けた才能（数百人に1人）
function rollPeak(typ) {
  var mix = PEAK_MIX[typ], u = R(), acc = 0;
  for (var i = 0; i < mix.length; i++) { acc += mix[i][0]; if (u < acc || i === mix.length - 1) { var m = mix[i]; return clampN(m[1] + m[2] * rnorm(), m[3], m[4]); } }
}
function rollCurve(typ, t0) {
  var c = { typ: typ, pat: 0, k: PEAK_K[typ], c: 6, w: 1.5, A: 1.5, f0: 0.6, s: 99, r: 1, td: 17, dr: 4, dp: 0, P: 0, h: 0, v: 2 };
  var P = rollPeak(typ);
  c.tal = rollTalent(); // Round 19: 素質（体の早い仕上がり・伸びの大きさに効く。平均0）
  if (R() < 0.10) { // 例外：ピークの時期が本来の傾向から外れる
    c.pat = 1;
    if (typ === 1) P = clampN(9 + 3 * R() + rnorm(), 7.5, 16);
    else if (typ === 3) P = clampN(6.5 + 3 * R(), 5.5, 10);
    else P = R() < 0.5 ? clampN(4.2 + R(), 3.5, 5.4) : clampN(13 + 3 * R(), 12, 16.5);
  }
  c.P = P;
  // 伸びの山：ピークの少し前が中心。ピークが早いほど短い期間に集中して伸びる
  c.c = Math.max(1.5, P - 1.3);
  c.w = 0.7 + 0.09 * P + R() * 0.3;
  c.A = P < 6 ? 2.4 + R() * 1.2 : (P < 10 ? 1.6 + R() * 0.9 : 2.2 + R() * 1.4);
  c.f0 = P < 6 ? 0.35 + R() * 0.2 : (P < 10 ? 0.55 + R() * 0.25 : 0.25 + R() * 0.15);
  c.k = CURVE_KSCALE * PEAK_K[typ] * (P < 6 ? CURVE_K_EARLY : (P < 10 ? 1.35 : 1.25)) * Math.max(0.5, 1 + TAL_K * c.tal); // ピークが早いほど短い期間で伸びきるので、倍率を大きく
  c.s = P - 0.2; c.r = 0.0 + R() * 0.05; // ピークのころに伸びが止まる
  c.dp = Math.max(P + 0.5, 5.3) + R() * 0.3; c.td = c.dp; // 高校でピークの人は、高校のあいだは落とさず大学から落とす
  c.dr = 38 + R() * 10; // 衰えの速さ（能力値/年・各種目）。旧の80〜100より遅く、ピーク直後はさらに控えめに始める
  return c;
}
function assignCurve(b, typ, t0) { // 曲線を引き直す（未成熟の差し引きも新しい曲線で付け直す）
  var mo = matOff(b), had = b[74] && b[74].mo != null;
  for (var k = 11; k <= 13; k++) b[k] += mo;
  b[74] = rollCurve(typ || b[65] || 2, t0);
  if (had) ensureMaturity(b);
  return b[74];
}
function curveGain(b) { // いまの練習の伸びの倍率（曲線のない選手は 1）
  var c = b && b[74]; if (!c) return 1;
  return curveAt(c, curveYears(b));
}
// 頭打ちになったあとも伸びてしまう「曲線を通らない伸び」（練習の底上げ・個人練習の能力/上限アップ）を、曲線のある選手は曲線の倍率に合わせる（Round 13）
function catchUpMult(b) {
  var c = b && b[74]; if (!c) return 1;
  return Math.min(1.5, curveGain(b));
}
function declineRateOf(c) { // 旧セーブの dr=80〜100 も、新しいゆるやかな速さ（最大36）に読み替える
  var dr = (c && c.dr) || 30;
  return dr > 55 ? 34 + (dr - 80) * 0.30 : dr;
}
function ageDecline(b) { // ピークのあと（dp）から少しずつ落ちる。30歳前後（t≈17.5）からはさらに年齢による衰えが加わる
  var c = b[74], t = curveYears(b); if (!c) return;
  var d = 0, dr = declineRateOf(c);
  if (c.dp && t > c.dp) { // ピーク直後は控えめに落ち始め、約1.5年かけて本来の速さへ。そのあとゆるやかに落とす
    var x = t - c.dp, pace;
    if (x <= 1.5) pace = dr * (0.32 + 0.68 * (x / 1.5));
    else pace = Math.max(dr * 0.34, dr * Math.max(0.55, 1 - (x - 1.5) / 6));
    d += pace;
  }
  if (t > 17.5) d += 3 * Math.min(1, (t - 17.5) / 2.0);
  if (d <= 0) return;
  d /= 365;
  var mo = matOff(b);
  for (var k = 11; k <= 13; k++) if (b[k] + mo > 0) b[k] -= d; // 大人基準で0を下回るほどは落とさない（従来の b[k]>0 と同じ意味）
}
// ---------------- Round 14: 体の成熟（学年補正の代わり） ----------------
// 中学・高校で作った選手（成長曲線あり）は、作成時に「未成熟の分」D(t) = D0 × R(t/σ) だけ能力（スピ・スタ・精神）を下げる。
// D(t) は年とともに 0 に向かって減り、減った分を毎日そのまま能力に足す（matTick）。タイムの式は原作のまま。
//   D0 = 700 前後（中1の4/1時点。能力35前後の中1が 1500m 5分前後になる値。個人差 ±45）。R は旧・学年補正と同じ減り方（中1:1 → 中3:約0.4 → 高3:約0.06 → 0）。
//   σ はピークの時期 P が早いほど小さい（早熟傾向の選手ほど早く体ができあがる）。上限（b[14..16]）は大人基準のまま。
var MAT_D0 = 700, MAT_DMIN = 0; // Round 20: 素質が飛び抜けた選手は中1の時点で未成熟の差し引きがほぼ0（中1歴代級）
// Round 20: 体ができあがるのを、実際の成長に合わせてゆっくりに（高3でもまだ伸びしろが残り、大学〜22歳ごろに大人の体になる）。
//   旧 [[0,1],[1,.80],[2,.52],[3,.31],[4,.18],[5,.09],[6,.035],[7,0]] では、早熟の高校生が大人と同じ実力になり、高校記録を超える選手が多すぎた。
var MAT_R = [[0, 1], [1, 0.87], [2, 0.72], [3, 0.6], [4, 0.5], [5, 0.42], [6, 0.34], [7, 0.26], [8, 0.18], [9, 0.11], [10, 0.05], [11, 0]];
var MAT_TAL_S = 0.85; // Round 20: 素質による「体の早い仕上がり」の差は、ふつうの未成熟より早く（σ×0.85で）なくなる（中学では大きな差、高校では小さく）
function matR(x) {
  var A = MAT_R, n = A.length;
  if (x <= 0) return 1;
  if (x >= A[n - 1][0]) return 0;
  for (var k = 0; k < n - 1; k++) if (x <= A[k + 1][0]) return A[k][1] + (A[k + 1][1] - A[k][1]) * (x - A[k][0]) / (A[k + 1][0] - A[k][0]);
  return 0;
}
var MAT_SA = 0, MAT_SB = 1 / 9, MAT_SL = 0.45, MAT_SH = 1.3; // σ = P/9：体ができあがるのはピークの時期 P のころ
function matSigma(P) { return clampN(MAT_SA + MAT_SB * (P || 7), MAT_SL, MAT_SH); } // Round 20: 0.45+0.08P（0.8〜1.45）→ P/9（0.45〜1.3） // Round 19: 体ができあがるのを少し遅く（0.35+0.085P → 0.45+0.08P。中3の上位が速くなりすぎない）
function matRemain(b) { var c = b && b[74]; if (!c || c.D0 == null) return 0; var t = curveYears(b); return Math.max(0, c.D0 * matR(t / c.ms) + (c.Dt || 0) * matR(t / (c.ms * MAT_TAL_S))); }
function matOff(b) { var c = b && b[74]; return (c && c.mo) || 0; } // いま能力から差し引かれている未成熟の分
function ensureMaturity(b, noOffset) {
  var c = b && b[74]; if (!c || c.mo != null) return;
  if (c.D0 == null) { c.D0 = noOffset ? MAT_D0 : clampN(MAT_D0 + 45 * rnorm(), 100, 820); c.Dt = noOffset ? 0 : clampN(c.D0 - TAL_D * (c.tal || 0), MAT_DMIN, 900) - c.D0; c.ms = matSigma(c.P); } // 中1の時点の体のでき方には個人差（1500m で ±15秒ほど）
  var off = noOffset ? 0 : matRemain(b);
  for (var k = 11; k <= 13; k++) b[k] -= off;
  c.mo = off;
}
function matTick(b) {
  var c = b && b[74]; if (!c || c.mo == null || c.mo <= 0) return;
  var off = Math.min(c.mo, matRemain(b)), d = c.mo - off;
  if (d <= 0) return;
  for (var k = 11; k <= 13; k++) b[k] += d;
  c.mo = off;
}
// ヒント（数値は出さない）：急成長が始まった／伸び悩み／衰え。選手本人にだけ、1回ずつ
function growthTick() {
  if (!G || !G.buin || !G.P) return;
  var b = G.buin[G.P], c = b[74]; if (!c || G.day % 7 !== 0) return;
  var t = curveYears(b), msg = null, m = curveAt(c, t);
  if (!(c.h & 1) && c.A * c.k >= 1.6 && t >= c.c - 0.6 * c.w && t < c.c + c.w && m >= 1.5) { c.h |= 1; msg = "最近、練習の手応えが違う。体がぐんぐん強くなっている気がする！（急成長期）"; }
  else if (!(c.h & 2) && c.s < 90 && c.r < 0.5 && t > c.s + 0.4) { c.h |= 2; msg = "同じ練習をしても、記録がなかなか伸びなくなってきた…（伸び悩み）"; }
  else if (!(c.h & 4) && t > c.td + 0.4) { c.h |= 4; msg = "疲れが抜けにくくなってきた。年齢による衰えが出てくる時期かもしれない。（衰え）"; }
  else if (!(c.h & 8) && c.typ === 3 && c.pat === 0 && t >= 1.5 && t < 4 && m < 0.7) { c.h |= 8; msg = "なかなか結果が出ないが、まだ体は成長の途中。焦らず続けよう。（晩成型）"; }
  if (msg) { G.log.push(msg); G.nyMsg = (G.nyMsg || []).concat([msg]); }
}
// 旧セーブ：成長タイプはあるが曲線がない選手、または Round 12 の曲線（v なし）の選手に、Round 13 の曲線を割り当てる。これまでの能力は変えない
function migrateCurve(b) {
  var c = rollCurve(b[65] || 2);
  c.h = 15; // ヒントは出さない
  b[74] = c;
}
function ensureGrowAll() {
  if (!G || !G.buin) return;
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i];
    if (!b) continue;
    if (b[66]) { applyBody(b); if (b[65] && (!b[74] || b[74].v !== 2)) migrateCurve(b); ensureMaturity(b, G.ed !== "chu" && G.ed !== "kou"); continue; }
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

// ---------------- Round 18: 全国大会（ジュニアオリンピック・国体）の選考と相手 ----------------
// 国体 少年A 5000m の実際の決勝（2024佐賀 / 2025滋賀、上位21人）[cs]
var KOKUTAI_A = [
  [82065, 82472, 82543, 83205, 83288, 83499, 83716, 83907, 85112, 85205, 85258, 85420, 86432, 86633, 86692, 87127, 87690, 89135, 90465, 91061, 92552],
  [81533, 81585, 82474, 82784, 82883, 82950, 83088, 83172, 83340, 83596, 83614, 83615, 83952, 85083, 85386, 85398, 85437, 86004, 86167, 87788, 91326]
];
// 成年5000m（実際の男子成年には5000mがないので、各県の代表（大学・実業団）の想定。13分半〜15分）[cs]
var KOKUTAI_N = [80800, 81400, 81800, 82100, 82400, 82700, 83000, 83300, 83600, 83900, 84200, 84500, 84800, 85200, 85600, 86000, 86500, 87000, 87600, 88200, 89000, 90000, 91500];
// 国体 少年B 3000m 決勝（2025滋賀、15人）[cs] ＋ 予選で落ちた人たちの想定（8:30〜9:15）。2024佐賀は中3の稲垣翔馴（8:07.29）が優勝
var KOKUTAI_B = [49175, 49395, 49768, 49846, 49897, 50074, 50114, 50292, 50341, 50367, 50610, 50919, 51538, 51971, 52745];
for (var kb = 1; kb <= 32; kb++) KOKUTAI_B.push(Math.floor(52900 + (55900 - 52900) * Math.pow(kb / 32, 1.15))); // 16位以降（予選落ち）は 8:49〜9:19 の想定
function natThreshold(m, dist) { // 県代表に選ばれる記録[cs]
  if (m.sel === "jo") return Math.floor(prefTime("chu", dist, 3) * (DIST_GF[dist] || 1)); // 県内3位相当（各県の代表は1〜2人＋標準記録）
  if (m.sel === "kokutaiA") return prefTime("kou", dist, 1); // 県内の高校生1位相当（県高校総体の5000mで優勝しても選ばれる）。Round 19: 2位→3位相当、Round 20: 「県内で1位なら選ばれる」→ 1位相当
  return 84500; // 成年：14分05秒00
}
// 県大会の優勝者（国体の選考）。key: "A"=県高校総体の5000m 優勝（少年A）、"B"=国体県予選（少年B 3000m）優勝。年ごとに uid を覚える
function natWon(key, i) { var w = G.natWin && G.natWin[key + G.year]; return !!(w && w.indexOf(G.buin[i][0]) >= 0); }
function natWinSet(key, i) { G.natWin = G.natWin || {}; var k = key + G.year; (G.natWin[k] = G.natWin[k] || []).push(G.buin[i][0]); }
function natSeasonBest(e, i, dist) { // 今季（4月1日〜前日）の最高記録。自分は実際の記録、部員は今の力
  var db = dBase(dist);
  if (i === G.P) return windowBest(db, G.year * 1000 + 91, G.year * 1000 + e.day - 1);
  return trackTime(i, db, false, true);
}
function natSelected(e, dist, i) {
  var m = MEET[e.key], b = G.buin[i];
  if (m.minGrade && b[7] < m.minGrade) return false;
  if (m.grade && b[7] !== m.grade) return false;
  if (m.sel === "kokutaiB") return natWon("B", i); // 少年B：国体県予選で優勝
  if (m.sel === "kokutaiA" && natWon("A", i)) return true; // 少年A：県高校総体の5000mで優勝
  return natSeasonBest(e, i, dist) <= natThreshold(m, dist);
}
// 相手：ジュニアオリンピックは各都道府県の代表（県の記録表の1〜2位×学年の倍率）、国体は実際の決勝のタイムの並び
function natField(e, d) {
  var m = MEET[e.key], out = [], pids = [];
  for (var q = 1; q <= 47; q++) pids.push(q);
  pids = shuffled(pids);
  if (m.nat === "jo") {
    pids.forEach(function (p) {
      var reps = 1 + (R() < 0.15 ? 1 : 0);
      for (var k = 1; k <= reps; k++) {
        var t = Math.floor(prefTime("chu", d, k, p) * (DIST_GF[d] || 1) * (1 + (R() - 0.5) * 0.016));
        out.push({ team: localSchoolNames(p, "chu", 1 + Math.floor(R() * 4)).slice(-1)[0] || prefName(p), base: t });
      }
    });
    return out;
  }
  var tpl = m.sel === "kokutaiA" ? KOKUTAI_A[Math.floor(R() * KOKUTAI_A.length)] : m.sel === "kokutaiB" ? KOKUTAI_B : KOKUTAI_N;
  var yr = m.sel === "kokutaiB" ? 1 + (R() - 0.5) * 0.02 : 1; // 少年B：年ごとに全体が1%ほど上下（優勝は 8:07〜8:16 くらい）
  tpl.forEach(function (t, k) {
    var p = pids[k % pids.length];
    if (p === G.prefId) p = pids[(k + 24) % pids.length];
    out.push({ team: prefName(p), base: Math.floor(t * yr * (1 + (R() - 0.5) * 0.012)) });
  });
  return out;
}
// 国体県予選（少年B 3000m）：その県の中学3年と高校1年が一緒に走る。中3は県の中学の記録表（3年）、高1は県の高校の記録表（5000m の記録表から 3000m に換算。高1は全学年の順位の約1.8倍の順位・+2%）
function kyosenField(e, d) {
  var cands = [], names = [];
  var chuN = localSchoolNames(G.prefId, "chu", 24), kouN = localSchoolNames(G.prefId, "kou", 24);
  for (var k = 1; k <= 24; k++) {
    cands.push({ base: Math.floor(prefTime("chu", "3000", k) * (1 + (R() - 0.5) * 0.012)), team: chuN[(k - 1) % chuN.length] });
    cands.push({ base: Math.floor(prefTime("kou", "5000", Math.ceil(1.8 * k)) * 0.6 * 1.02 * (1 + (R() - 0.5) * 0.012)), team: kouN[(k - 1) % kouN.length] });
  }
  cands.sort(function (a, b) { return a.base - b.base; });
  var out = cands.filter(function (c) { return c.team !== G.teamName; }).slice(0, 24);
  // 全体の高さは、実際の国体 少年B 3000m の各県の代表の記録（強い県ほど速い）に合わせる。県内の並び方（形）は県の記録表のまま
  var target = KOKUTAI_B[natPrefRank(G.prefId)] * (1 + (R() - 0.5) * 0.02), sc = target / out[0].base;
  out.forEach(function (c) { c.base = Math.floor(c.base * sc); });
  return out;
}
function natPrefRank(pid) { // 県の強さの順位（0＝最強）。中学3年の3000m 上位3人の記録の平均で比べる
  var mine = null, rank = 0;
  for (var q = 1; q <= 47; q++) { var a = PREFDATA[q] && PREFDATA[q].chu["3000"]; if (!a) continue; var v = (a[0] + a[1] + a[2]) / 3; if (q === pid) mine = v; }
  for (var q2 = 1; q2 <= 47; q2++) { var a2 = PREFDATA[q2] && PREFDATA[q2].chu["3000"]; if (!a2) continue; if ((a2[0] + a2[1] + a2[2]) / 3 < mine) rank++; }
  return Math.min(46, rank);
}
