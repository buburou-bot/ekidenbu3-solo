// 中学県駅伝・全中駅伝の相手フィールド（1区・他区・総合）を実測と比較して表示する
// node tools/ekiden_field.js
const fs = require('fs');
const SRC = process.env.SRC || (__dirname + '/../src');
const code = ['data_orig.js', 'data_pref.js', 'data_chu_eki.js', 'data_school.js','data_world.js','logic_core.js', 'logic_game.js', 'logic_flow.js', 'logic_race.js', 'logic_ekiden.js','logic_world.js']
  .map(f => fs.readFileSync(SRC + '/' + f, 'utf8')).join('\n');

function fail(m) { console.error('FAIL', m); process.exitCode = 1; }

function fmt(sec) {
  sec = Math.round(sec);
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  if (h) return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  return m + ':' + String(s).padStart(2, '0');
}
function med(a) { a = a.slice().sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; }

eval(code + `
function runField(prefId, key, N) {
  newGame('試', '験', '試験中', prefId);
  const acc = { tot: [[], [], []], ace: [[], [], []], other: [[], [], []], aceFast: 0, nTeam: 0 };
  const e = G.sched.find(function (x) { return x.kind === 'ekiden' && x.key === key; });
  if (!e) return { err: 'no event ' + key };
  for (var n = 0; n < N; n++) {
    ekidenSetup(e); ekidenStart();
    while (!EK.done) ekidenStep();
    var rows = [];
    for (var s = 1; s <= 16; s++) {
      if (EK.teams[s].ours) continue;
      var legs = EK.times[s].slice();
      var tot = EK.cum[s];
      var ace = legs[0];
      var oth = (tot - ace) / 5;
      var fastest = true;
      for (var k = 1; k < legs.length; k++) if (legs[k] <= ace) fastest = false;
      rows.push({ tot: tot, ace: ace, other: oth, fastest: fastest });
      acc.nTeam++;
      if (fastest) acc.aceFast++;
    }
    rows.sort(function (a, b) { return a.tot - b.tot; });
    [0, 4, 9].forEach(function (i) { acc.tot[i === 0 ? 0 : i === 4 ? 1 : 2].push(rows[i].tot); });
    var byAce = rows.slice().sort(function (a, b) { return a.ace - b.ace; });
    [0, 4, 9].forEach(function (i) {
      acc.ace[i === 0 ? 0 : i === 4 ? 1 : 2].push(byAce[i].ace);
      acc.other[i === 0 ? 0 : i === 4 ? 1 : 2].push(rows[i].other);
    });
  }
  function pack(arrs) { return arrs.map(function (a) { return med(a); }); }
  return { tot: pack(acc.tot), ace: pack(acc.ace), other: pack(acc.other), aceRate: acc.aceFast / acc.nTeam };
}

function tgt(prefId, key) {
  if (key === 'chu_zen') return CHU_ZEN_EKI;
  return CHU_KEN_EKI[prefId];
}

const N = 80;
const specs = [
  [13, '東京', 'chu_ken', { tot: [55 * 60 + 59, 59 * 60 + 1, 60 * 60 + 16], ace: [8 * 60 + 59, 9 * 60 + 10, 9 * 60 + 13], note: '2025都中学駅伝 公式距離換算（1区3.216/他2.992、総合生56:32→55:59、1区生9:38→8:59）' }],
  [28, '兵庫', 'chu_ken', { tot: [56 * 60 + 5, 57 * 60 + 36, 58 * 60 + 29], ace: [8 * 60 + 55, 9 * 60 + 4, 9 * 60 + 12], note: '2025兵庫県中学駅伝 各3.2km 生59:49/9:31 → 18km換算 56:05/8:55' }],
  [46, '鹿児島', 'chu_ken', { tot: [56 * 60 + 27, 57 * 60 + 51, 58 * 60 + 59], ace: [8 * 60 + 50, 9 * 60 + 2, 9 * 60 + 16], note: '2025鹿児島県中学駅伝（ページ表記3km×6、生56:27/8:50）' }],
  [13, '全中(東京シード想定の全国)', 'chu_zen', { tot: [57 * 60 + 1, 57 * 60 + 58, 58 * 60 + 54], ace: [9 * 60 + 13, 9 * 60 + 20, 9 * 60 + 25], note: '第33回全中駅伝2025 公式3.0km×6 57:01/57:58/58:54、1区9:13/9:20/9:25' }],
];

console.log('中学駅伝フィールド（相手のみ、80回の中央値）  各セル: 1位/5位/10位');
specs.forEach(function (sp) {
  const r = runField(sp[0], sp[2], N);
  if (r.err) { fail(r.err); return; }
  const real = sp[3];
  console.log('--- ' + sp[1] + ' ' + sp[2] + ' ---');
  console.log('  実測/目標  総合 ' + real.tot.map(fmt).join('/') + '  1区 ' + real.ace.map(fmt).join('/') + '  ' + real.note);
  console.log('  ゲーム中央  総合 ' + r.tot.map(fmt).join('/') + '  1区 ' + r.ace.map(fmt).join('/') + '  他区平均(総合1/5/10位チーム) ' + r.other.map(fmt).join('/') + '  1区が最速 ' + (r.aceRate * 100).toFixed(0) + '%');
  // 許容: 中央値が目標から総合±25秒、1区±12秒、1区最速率は95%以上
  r.tot.forEach(function (v, i) {
    if (Math.abs(v - real.tot[i]) > 25) fail(sp[1] + ' tot[' + i + '] ' + fmt(v) + ' vs ' + fmt(real.tot[i]));
  });
  r.ace.forEach(function (v, i) {
    if (Math.abs(v - real.ace[i]) > 12) fail(sp[1] + ' ace[' + i + '] ' + fmt(v) + ' vs ' + fmt(real.ace[i]));
  });
  if (r.aceRate < 0.95) fail(sp[1] + ' 1区最速率 ' + r.aceRate);
});

// 監督オーダー: 中学は最良走者を1区へ
newGame('試', '験', '試験中', 13);
(function () {
  var e = G.sched.find(function (x) { return x.key === 'chu_ken'; });
  ekidenSetup(e);
  var spec = EK.spec;
  var times = EK.order.map(function (i, k) { return ekidenSecTime(i, spec.secs[k], true); });
  var best = Math.min.apply(null, times);
  if (times[0] !== best) fail('coachOrder 1区が最速でない ' + times.map(fmt).join('/'));
  else console.log('監督デフォルト: 1区がチーム内最速（予測） ' + times.map(fmt).join('/'));
})();
`);
