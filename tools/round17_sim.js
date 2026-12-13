// Round 17: 中1の選手が、毎日同じ強度で練習したときの疲労・伸び・ケガ（通常の休養つき）
// 使い方: node tools/round17_sim.js [試行数=30]
const { srcNew, run, POLICY } = require('./sim_lib');
const N = +(process.argv[2] || 30);
const r = run(srcNew(), POLICY + `
var res = [];
for (var lv = 0; lv <= 8; lv++) {                 // lv 0 = コーチ任せ(autoLevel)
  var acc = { fat: 0, fmax: 0, over: 0, inj: 0, injDays: 0, days: 0, gain: 0, rest: 0 };
  for (var rep = 0; rep < __arg; rep++) {
    newGame('試', '験', '桜ヶ丘中', 13); var b = G.buin[G.P]; b[65] = 2; assignCurve(b, 2); var g = 0, wasInj = false, n = 0, s0 = b[11] + b[12] + b[13] + 3 * matOff(b), fm = 0;
    while (!G.ended && g++ < 4000 && n < 270) {
      if (G.pendingEdition) proceedEdition(undefined, -1);
      if (G.nyMsg) G.nyMsg = null;
      var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; }
      var menu;
      if (b[21] > 40 || b[19] > 0 || G.day % 7 === 0) { menu = { type: 'rest' }; acc.rest++; }   // 疲労が高い・ケガ・週1回の休み
      else { var lo = 11; for (var q = 12; q <= 13; q++) if (b[q] < b[lo]) lo = q; menu = { type: 'menu', reb: (lo - 11) * 8 + (lv ? lv : autoLevel(b[lo])) }; }
      b[30] = 1;
      trainDay(menu); n++;
      acc.fat += b[21]; fm = Math.max(fm, b[21]); if (b[21] > 40) acc.over++;
      if (b[19] > 0 && !wasInj) acc.inj++; wasInj = b[19] > 0; if (b[19] > 0) acc.injDays++;
      acc.days++;
    }
    acc.fmax += fm; acc.gain += (b[11] + b[12] + b[13] + 3 * matOff(b) - s0) / 3;   // 3 能力の平均の変化（未成熟で下げた分は戻して数える＝練習と成長曲線による伸びだけ）
  }
  res.push({ lv: lv, fatAvg: acc.fat / acc.days, fmax: acc.fmax / __arg, overPct: acc.over / acc.days * 100, restPct: acc.rest / acc.days * 100, inj: acc.inj / __arg, injDays: acc.injDays / __arg, gain: acc.gain / __arg, days: acc.days / __arg });
}
return res;`, N);
console.log('中1・早熟でない(普通)・約270日 毎日同じ強度（週1休み＋疲労40超で休み）  試行 ' + N);
console.log('強度  平均疲労 最大疲労 疲労40超の日% 休みの日% ケガ回数 ケガ日数 練習による伸び(3能力平均)');
r.forEach(x => console.log((x.lv ? '  ' + x.lv : '自動') + '   ' + x.fatAvg.toFixed(1).padStart(6) + '  ' + x.fmax.toFixed(0).padStart(8) + '  ' + x.overPct.toFixed(1).padStart(10) + '  ' + x.restPct.toFixed(0).padStart(8) + '  ' + x.inj.toFixed(2).padStart(6) + '  ' + x.injDays.toFixed(1).padStart(6) + '  ' + x.gain.toFixed(0).padStart(8)));
