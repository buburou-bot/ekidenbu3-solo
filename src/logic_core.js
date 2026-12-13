// =====================================================================
//  駅伝部ゲーム3 ひとり編  ―  ロジック（原作 ver1.00 の計算式を忠実に移植）
//  原作 ActionScript の関数名・配列番号をそのまま残しています。
//    buin[i][11..13] = スピード / スタミナ / 精神力   buin[i][14..16] = 各上限
//    buin[i][18] 故障度(A..F)  [19] ケガ残り日数  [21] 疲労  [22] 調子(低いほど良)
//    [23] ケガ補正  [24] 性格  [25] 上り適正 [26] 下り適正  [28] 練習する(1) / 休み(0)  ※1軍/2軍区分は廃止
//    [30] 個人練習  [31] 指示  [33..36] 1500/5000/10000/ハーフ自己ベスト [37..40] 日付
//    [51..54] 駅伝出場/走行距離/貢献度/区間賞  [57][58] 練習連続管理
//    （追加）[61][62] 800m ベスト/日付  [63][64] 3000m ベスト/日付  [7] 学年
//    （追加）[65] 成長タイプ 1早熟/2普通/3晩成  [66] 成人身長  [67] 中1開始身長  [68] 開始時能力合計  [69] 成人BMI  [73] 中1の年度
// =====================================================================
var R = Math.random;              // テストでシード付き乱数に差し替え可
var G = null;                     // ゲーム状態（セーブ対象）
var mahiro = 0, berut = 0, pass = undefined;   // 原作のタイムライン変数（グローバル）

function KH(i) { // その部員に適用される「各種設定」(原作 kihon[14..22])
  return (i === G.P) ? G.kihon : G.coachKihon;
}

// 隠し補正：進学先の環境（強豪／少人数）と、本人の性格・成長タイプの相性で、自分の練習の伸びが数％変わる（growthMult は logic_ekiden.js）
function growMultOf(i) { return ((i === G.P && G.growMult) ? G.growMult : 1) * curveGain(G.buin[i]); }
// 成長曲線（Round 12）: 本人ごとの「伸びる時期」。curveGain は練習の伸びにかける倍率（logic_game.js の growthCurve 参照。曲線のない部員は 1）

// ---------------- 練習（原作 frame15 itigun / nigun） ----------------
// Round 17: 強度は各種目 1〜8（reb = 種目×8 + 強度、1〜24。種目 0スピード 1スタミナ 2精神力）。
//   これまでの強度 1〜4 は、そのまま 5〜8 になった（式も値も原作のまま）。1〜4 は新しい軽い強度で、同じ式の形のまま目標値と基礎疲労を下げて延長した。
//   伸び ∝ 目標値との差 /5（0〜60）、疲労 ∝ 基礎疲労 − 0.6 + 差/10 …（原作どおり）
//                     強度:   1      2      3      4     |  5     6     7     8   ← 原作の 1〜4
var TRAIN_T    = [-430, -330, -200,    0,   280,  380,  480,  580]; // 目標値（原作 itigun: 280/380/480/580）
var TRAIN_FAT  = [   0, 0.25,  0.5, 0.75,    1,    2,    3,    3];   // 基礎疲労（原作 matahue: 1/2/3/3）
var TRAIN_FAT2 = [   0,    0,    0,    0,    0,    1,    2,    3];   // 2軍（原作 matahue2: 0/1/2/3）。いまは使わない
function rebType(r) { return Math.floor((r - 1) / 8); }
function rebLv(r) { return (r - 1) % 8 + 1; }
function oldRebToNew(r) { return r >= 1 && r <= 12 ? Math.floor((r - 1) / 4) * 8 + (r - 1) % 4 + 5 : r; } // 旧セーブ：旧の強度 k → 新しい k+4
function itigun(i, rebanda) {
  var b = G.buin[i];
  var st = rebType(rebanda) + 11, L = rebLv(rebanda) - 1;
  berut = Math.floor((TRAIN_T[L] - b[st]) / 5);
  var berut2 = berut < 0 ? 0 : (berut > 60 ? 60 : berut);
  if (b[57] == 0) berut2 = Math.floor(berut2 / 3);
  b[st] = b[st] + berut2 * growMultOf(i) / 100;
  if (b[18] < 60) {
    if (R() < 0.05) {
      if (b[st] < 400) b[st] = b[st] + berut2 * 6 * curveGain(b) / 100;
      else b[st] = b[st] + berut2 * 2 * curveGain(b) / 100;
      b[18] += 10;
    }
  }
  for (var k = 11; k <= 13; k++) {
    if (b[k] < TRAIN_T[L] - 130) { // 原作: (強度-1)×100 + 150
      if (b[k] < b[st] - 50) b[k] += Math.floor(berut2 / 5) / 100 * catchUpMult(b);
    }
  }
  mahiro = TRAIN_FAT[L] - 0.6 + berut / 10;
  if (mahiro > 5) mahiro = Math.ceil(mahiro * 3 - 10); else mahiro = Math.ceil(mahiro);
  b[21] += mahiro;
}
function nigun(i, rebanda) {
  var b = G.buin[i];
  var st = rebType(rebanda) + 11, L = rebLv(rebanda) - 1;
  berut = Math.floor((TRAIN_T[L] - 100 - b[st]) / 5);
  var berut2 = berut < 0 ? 0 : (berut > 60 ? 60 : berut);
  if (b[57] == 0) berut2 = Math.floor(berut2 / 3);
  b[st] = b[st] + berut2 * growMultOf(i) / 100;
  if (b[18] < 60) {
    if (R() < 0.05) { b[st] = b[st] + berut2 * 2 * curveGain(b) / 100; b[18] += 5; }
  }
  for (var k = 11; k <= 13; k++) {
    if (b[k] < TRAIN_T[L] - 230) {
      if (b[k] < b[st] - 50) b[k] += Math.floor(berut2 / 5) / 100 * catchUpMult(b);
    }
  }
  mahiro = TRAIN_FAT2[L] - 0.6 + berut / 10;
  if (mahiro > 5) mahiro = Math.ceil(mahiro * 3 - 10); else mahiro = Math.ceil(mahiro);
  b[21] += mahiro;
}
// 原作ボタン(スタ2〜4, 精神1〜4)を直接押した時だけ加算される追加疲労  [1軍の定数, 2軍の定数]。旧の強度 → 新の強度（+4）に対応させてある。新しい強度 1〜4 には追加疲労はない
var EXTRA_FATIGUE = {};
(function () { var o = { 6: [2, 1], 7: [3, 2], 8: [3, 3], 9: [1, 0], 10: [2, 1], 11: [3, 2], 12: [3, 3] }; for (var r in o) EXTRA_FATIGUE[oldRebToNew(+r)] = o[r]; })();
function extraFatigue(i, rebanda, gun) {
  var e = EXTRA_FATIGUE[rebanda]; if (!e) return;
  mahiro = Math.ceil(e[gun - 1] + berut / 10);
  if (mahiro > 5) mahiro = mahiro * 3 - 10;
  G.buin[i][21] += mahiro;
}
// コーチが部員に付ける強度（1〜8）：目標値との差が 300 以内（＝伸びが上限の 60 以内）でいちばん高い強度。能力 −20 以上では原作の「floor((能力+20)/100)+1」の 4 を足したものと同じ
function autoLevel(stat) { var lv = 1; for (var L = 0; L < 8; L++) if (TRAIN_T[L] - stat <= 300) lv = L + 1; return lv; }

// ---------------- 原作 frame16 rezohantei ----------------
function rezohantei(i, rebanda) {
  var b = G.buin[i];
  if (b[57] != rebanda) {
    b[57] = rebanda;
    b[58]++;
    if (b[58] > 4) {
      var aert = R() / Math.max(b[74] ? 0.005 : 0.05, Math.min(2, curveGain(b))); // 曲線のある選手は、頭打ちのあと（倍率ほぼ0）は上限もほぼ伸びない // 能力の上限が伸びる（5%）・上限まで一気に伸びる（5%）確率も、伸びる時期かどうかで変わる
      if (mahiro > 5) {
        if (aert < 0.05) {
          if (rebType(b[57]) === 0) { if (b[14] < 400) b[14] += 5; else b[14] += 2; }
          else if (rebType(b[57]) === 1) { if (b[15] < 400) b[15] += 5; else b[15] += 2; }
          else if (b[16] < 400) b[16] += 5; else b[16] += 2;
        } else if (aert < 0.1) {
          var karita;
          if (rebType(b[57]) === 0) { karita = Math.floor(b[14] - b[11] - matOff(b)); b[11] += karita / 100; }
          else if (rebType(b[57]) === 1) { karita = Math.floor(b[15] - b[12] - matOff(b)); b[12] += karita / 100; }
          else { karita = Math.floor(b[16] - b[13] - matOff(b)); b[11] += karita / 100; } // 原作どおり(精神→スピに加算)。Round 14: 差は「大人基準の能力」（未成熟の差し引き分を戻した値）と上限の差
        }
      }
    }
  }
}

// ---------------- 原作 frame19 kegahantei ----------------
function setInjury(i, v18, v19) {
  var b = G.buin[i], K = KH(i);
  b[18] = v18; b[19] = v19; b[29] = b[30];
  if (K[17] == 1) b[30] = 2;
  if (K[18] == 1) b[28] = 0;
}
function kegahantei(i) {
  var b = G.buin[i];
  var meru = R();
  if (b[18] > 179) {
    if (meru < b[21] / 2500) b[19] += 10;
  } else if (b[18] > 149) {
    if (meru < b[21] / 2500) b[19] += 10;
    else if (meru < b[21] / 1000) b[19] += 5;
    if (b[19] > 60) b[18] = 190;
  } else if (b[18] > 119) {
    if (meru < b[21] / 10000) b[19] += 20;
    else if (meru < b[21] / 1000) b[19] += 5;
    if (b[19] > 35) b[18] = 160;
  } else if (b[18] > 59) {
    if (meru < b[21] / 250000) setInjury(i, 180, 120);
    else if (meru < b[21] / 100000) setInjury(i, 180, 60);
    else if (meru < b[21] / 50000) setInjury(i, 160, 30);
    else if (meru < b[21] / 20000) setInjury(i, 130, 14);
    else if (mahiro < 5) {
      if (b[21] < 30) { if (meru < 0.2) b[18] -= 5; }
    } else if (meru < 0.01) {
      if (b[18] < 100) b[18] += 10; else b[18] = 110;
    }
  }
}

// ---------------- 原作 frame19 kojiren（個人練習） ----------------
function kojiren(i) {
  var b = G.buin[i], K = KH(i);
  var res = Math.floor(R() * 100);
  switch (b[30]) {
    case 1:
      if (res < 10) {
        if (b[18] > 119) { b[19]--; if (b[19] < 1) b[18] = 110; }
        else b[18] -= 2;
      } else if (res < 20) { if (b[14] < 300) b[14]++; }
      else if (res < 30) { if (b[15] < 300) b[15]++; }
      else if (res < 40) { if (b[16] < 300) b[16]++; }
      else if (res < 50) b[22] -= 2;
      else if (res < 70) b[21] -= 2;
      mahiro = 9; kegahantei(i); break;
    case 2:
      if (b[18] > 119) {
        if (res < 2) b[19] -= 5; else b[19]--;
        if (b[18] > 180) { if (b[19] < 50) { if (R() < 0.1) b[18] = 170; } }
        else if (b[18] > 150) { if (b[19] < 25) { if (R() < 0.1) b[18] = 140; } }
        if (b[19] < 1) {
          b[18] = 110;
          if (K[15] == 1) b[28] = 1;
          if (K[16] == 1) b[30] = b[29];
        }
      } else if (b[18] > 89) { if (res < 10) b[18] -= 5; }
      else if (res < 5) b[18] -= 5;
      break;
    case 3: case 4: case 5:
      var s = b[30] + 8, c = b[30] + 11; // 3→11/14, 4→12/15, 5→13/16
      if (res < 2) b[s] += 5 * catchUpMult(b);
      else if (res < 3) { var cg = catchUpMult(b); if (b[c] < 300) b[c] += 50 * cg; else if (b[c] < 400) b[c] += 35 * cg; else b[c] += 20 * cg; }
      mahiro = 9; kegahantei(i); break;
    case 6: if (res < 5) b[25] += 0.2; mahiro = 9; kegahantei(i); break;
    case 7: if (res < 5) b[26] += 0.2; mahiro = 9; kegahantei(i); break;
  }
}

// ---------------- 原作 frame19 yasumiire（区分「休」の部員） ----------------
function yasumiire(i) {
  var b = G.buin[i];
  b[21] -= 24;
  var res = Math.floor(R() * 100);
  if (b[18] <= 119) {
    if (b[18] > 89) { if (res < 10) b[18] -= 5; }
    else if (res < 5) b[18] -= 5;
  }
  if (b[57] == 0) { if (b[30] != 2) { if (pass > 79) b[22] += 5; } }
  if (b[22] > 30) b[22] -= 5; else if (b[22] < -30) b[22] += 5;
  b[57] = 0; b[58] = 0;
}

// ---------------- 原作 「休養日」ボタン ----------------
function kyuyobi(i) {
  var b = G.buin[i], K = KH(i);
  b[21] -= 30;
  var res;
  if (b[18] > 119) {
    b[19]--;
    if (b[18] > 180) { if (b[19] < 50) { if (R() < 0.1) b[18] = 170; } }
    else if (b[18] > 150) { if (b[19] < 25) { if (R() < 0.1) b[18] = 140; } }
    if (b[19] < 1) { b[18] = 110; if (K[15] == 1) b[28] = 1; if (K[16] == 1) b[30] = b[29]; }
  } else if (b[18] > 89) { res = Math.floor(R() * 100); if (res < 20) b[18] -= 5; }
  else { res = Math.floor(R() * 100); if (res < 5) b[18] -= 5; }
  pass = Math.floor(R() * 100);
  if (b[22] > 50) { if (pass < 10) b[22] -= 20; else if (pass < 40) b[22] -= 5; }
  else if (b[22] > 15) { if (pass < 10) b[22] -= 10; else if (pass < 20) b[22] += 3; else if (pass < 50) b[22] -= 3; }
  else if (b[22] > -15) { if (pass < 20) b[22] += 5; else if (pass < 40) b[22] -= 5; }
  else if (b[22] > -50) { if (pass < 10) b[22] += 10; else if (pass < 20) b[22] -= 3; else if (pass < 50) b[22] += 3; }
  else if (pass < 10) b[22] += 20; else if (pass < 40) b[22] += 5;
  if (b[57] == 0) { if (b[30] != 2) { if (pass > 79) b[22] += 5; } }
  b[57] = 0; b[58] = 0;
}

// ---------------- 原作 frame16 jikohantei（事故・誕生日・適正減衰） ----------------
function jikohantei() {
  var N = G.N, katre = 0, i;
  for (i = 1; i <= N; i++) if (G.buin[i][18] > 119) katre++;
  if (katre < 5) {
    var moz = 5 - katre;
    var k = Math.floor(R() * N) + 1;
    var b = G.buin[k];
    // 原作は24人部で1日1人を抽選。人数が少ない編でも1人あたりの事故率が原作と同じになるよう N/24 を掛ける
    var nf = N < 24 ? N / 24 : 1;
    if (b[18] > 59 && b[18] < 120 && R() < nf) {
      if (R() < moz * 0.002) { setInjury(k, 180, 60); G.log.push(nameOf(k) + "が事故でケガ(重)"); }
      else if (R() < moz * 0.02) { setInjury(k, 130, 14); G.log.push(nameOf(k) + "が事故でケガ(軽)"); }
    }
  }
  for (i = 1; i <= N; i++) {
    var c = G.buin[i];
    if (c[3] == G.day + 1) c[22] -= 10;
    if (c[25] > 3) { if (R() < 0.025) c[25] -= (c[25] - 3) / 20; }
    if (c[26] > 3) { if (R() < 0.025) c[26] -= (c[26] - 3) / 20; }
  }
}

// ---------------- 原作 frame16 tyouseiire（毎日の調整） ----------------
function tyouseiire() {
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i], K = KH(i);
    if (b[74]) { matTick(b); ageDecline(b); } // 年齢による衰え（社会人・曲線のある選手のみ）
    if (b[14] > 500) b[14] = 500; if (b[15] > 500) b[15] = 500; if (b[16] > 500) b[16] = 500;
    if (b[11] > b[14]) b[11] = b[14]; if (b[12] > b[15]) b[12] = b[15]; if (b[13] > b[16]) b[13] = b[16];
    if (b[21] > 200) b[21] = 200; else if (b[21] < 0) b[21] = 0;
    if (b[18] < 0) b[18] = 0;
    if (b[18] > 179) b[23] = 100; else if (b[18] > 149) b[23] = 50; else if (b[18] > 119) b[23] = 20; else b[23] = 0;
    if (b[25] > 9.9) b[25] = 9.9; if (b[26] > 9.9) b[26] = 9.9;
    if (b[28] > 0) b[20] = b[28];
    if (K[20] > 0) {
      if ((100 - b[21] - b[23]) / 2 - b[22] + 5 < K[20] * 12 - 73) b[28] = 0;
      else if (b[18] < 120) { if (b[20] > 0) b[28] = b[20]; }
      else if (K[18] == 1) b[28] = 0;
      else if (b[20] > 0) b[28] = b[20];
    }
    if (b[18] > K[22] * 30 - 1) b[28] = 0;
    applyBody(b); // 身長・体重（表示のみ。レース計算には使わない）
  }
}
// ---------------- 原作 herasiire（大会翌日処理） ----------------
function herasiire() {
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i], K = KH(i);
    if (b[18] > 119) {
      if (b[30] == 2) b[19]--;
      if (b[19] < 1) { b[18] = 110; if (K[15] == 1) b[28] = 1; if (K[16] == 1) b[30] = b[29]; }
    }
    b[57] = 99; // 大会翌日：どの練習メニューとも違う印（Round 17 で 21 から変更。新しい強度の番号と重ならないように）
  }
}

// ---------------- 原作 frame17 sijiire（レース時の指示・好不調・疲労・故障） ----------------
function sijiire(kariben, berus2, imaakyo) {
  var b = G.buin[kariben];
  var majis = Math.floor(R() * 5), imasiba;
  if (b[18] > 179) imasiba = majis < 2 ? 15 : 16;
  else {
    var pf = Math.floor((b[18] - 30) / 30); if (pf < 1) pf = 1;
    if (b[24] == 0) imasiba = ORIG.sijikaz[1][pf][majis];
    else imasiba = ORIG.sijikaz[b[24] * 4 - 2 + b[32]][pf][majis];
  }
  var berus3 = Math.floor(berus2 * sittai[imasiba] + berus2 * R() * 0.005);
  var kamoga = Math.floor(R() * 100), marutu;
  if (imasiba == 1) {
    if (kamoga < 40) b[22] -= 5;
    else if (kamoga < 60) { marutu = Math.floor(imaakyo / 8) + 11; b[marutu] += 3; b[marutu + 3] += 3; }
    b[22] -= 5;
  } else if (imasiba == 2) {
    if (kamoga < 20) b[22] -= 5;
    else if (kamoga < 40) { marutu = Math.floor(imaakyo / 8) + 11; b[marutu] += 3; b[marutu + 3] += 3; }
  } else if (kamoga < 20) { marutu = Math.floor(imaakyo / 8) + 11; b[marutu] += 2; b[marutu + 3] += 2; }
  if (hiron[imasiba] == 1) { b[21] += Math.floor(8 + imaakyo / 2); b[22] += Math.floor(R() * 11) - 5; }
  else if (hiron[imasiba] == 2) { b[21] += Math.floor(16 + imaakyo); b[22] += Math.floor(R() * 11) - 5; }
  else if (hiron[imasiba] == 3) { b[21] += Math.floor(24 + imaakyo * 2.5); b[22] += 10; }
  var meru = R();
  switch (kegan[imasiba]) {
    case 1:
      if (b[18] < 60) { if (b[21] < 50) { if (meru < (50 - b[21]) / 200) b[18] -= 20; } }
      else if (b[18] < 90) { if (b[21] < 20) { if (meru < (20 - b[21]) / 200) b[18] -= 20; } }
      else if (b[18] < 120) { if (b[21] < 10) { if (meru < (10 - b[21]) / 200) b[18] -= 20; } }
      else if (b[18] < 150) { if (b[21] > 60) { if (meru < (b[21] - 60) / 200) b[19] += 7; } }
      else if (b[18] < 180) { if (b[21] > 60) { if (meru < (b[21] - 60) / 200) b[19] += 14; } }
      break;
    case 2:
      if (b[18] < 60) {
        if (b[21] < 20) { if (meru < (20 - b[21]) / 500) b[18] -= 20; }
        else if (b[21] > 60) { if (meru < (b[21] - 60) / 400) b[18] += 20; }
      } else if (b[18] < 90) {
        if (b[21] < 20) { if (meru < (20 - b[21]) / 500) b[18] -= 20; }
        else if (b[21] > 60) { if (meru < (b[21] - 60) / 200) b[18] += 20; }
      } else if (b[18] < 120) {
        if (b[21] < 20) { if (meru < (20 - b[21]) / 500) b[18] -= 20; }
        else if (b[21] > 60) { if (meru < (b[21] - 60) / 400) setInjury(kariben, 140, 14); }
      } else if (b[18] < 150) { if (b[21] > 60) { if (meru < (b[21] - 60) / 200) b[19] += 7; } }
      else if (b[18] < 180) { if (b[21] > 60) { if (meru < (b[21] - 60) / 200) b[19] += 14; } }
      break;
    case 3:
      if (b[18] < 60) { if (meru < b[21] / 80) b[18] = 70; }
      else if (b[18] < 90) { if (meru < b[21] / 80) b[18] = 100; }
      else if (b[18] < 120) {
        if (meru < b[21] / 2000) setInjury(kariben, 160, 30);
        else if (meru < b[21] / 200) setInjury(kariben, 130, 14);
      } else if (b[18] < 150) {
        if (meru < b[21] / 1000) { b[18] = 160; if (b[19] > 20) b[19] += 15; else b[19] = 30; }
        else if (meru < b[21] / 200) b[19] += 7;
      } else if (b[18] < 180) {
        if (meru < b[21] / 1800) { b[18] = 190; if (b[19] > 40) b[19] += 20; else b[19] = 60; }
        else if (meru < b[21] / 60) b[19] += 14;
      } else b[19] += 20;
      break;
    case 4:
      if (b[18] < 180) { b[18] = 190; if (b[19] < 50) b[19] = 60; else b[19] += 30; }
      else if (b[19] < 80) b[19] = 120;
      else b[19] += 50;
      break;
  }
  return berus3;
}
