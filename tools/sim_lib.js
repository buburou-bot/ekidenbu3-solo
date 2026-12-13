// 新旧のゲームロジックを別々のスコープに読み込んで走らせるための共通ヘルパー（テスト・検証用）
const fs = require('fs'), cp = require('child_process'), path = require('path');
const ROOT = path.join(__dirname, '..');
const FILES = ['data_orig.js', 'data_pref.js', 'data_chu_eki.js', 'data_school.js','data_world.js','logic_core.js', 'logic_game.js', 'logic_flow.js', 'logic_race.js', 'logic_ekiden.js','logic_world.js'];
function srcNew() { return FILES.map(f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8')).join('\n') + '\n' + (process.env.OVR || ''); } // OVR: 検証用に定数を上書き（例 OVR='CURVE_K_EARLY=2;'）
// 旧版（既定は第9ラウンド最終コミット d88fa47）
function srcOld(rev) {
  rev = rev || 'd88fa47';
  return FILES.filter(f => !['data_school.js','data_world.js','logic_world.js'].includes(f)).map(f => cp.execSync('git show ' + rev + ':src/' + f, { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8')).join('\n');
}
// code 内の全関数・変数にアクセスできるスコープで body を実行して戻り値を返す
function run(code, body, arg) { return new Function('__arg', code + '\n;' + body)(arg); }
// 簡易プレイヤー方針（test_headless.js と同じ）：疲労が高ければ休養、そうでなければ最も弱い能力を練習
const POLICY = `
function trainPolicy() {
  var b = G.buin[G.P], menu;
  if (b[21] > 40) menu = { type: 'rest' };
  else { var lo = 11; for (var q = 12; q <= 13; q++) if (b[q] < b[lo]) lo = q; var nw = typeof autoLevel === 'function'; var lvl = nw ? autoLevel(b[lo]) : Math.max(1, Math.min(4, Math.floor((b[lo] + 20) / 100) + 1)); menu = { type: 'menu', reb: (lo - 11) * (nw ? 8 : 4) + lvl }; }
  if (b[18] >= 120) b[30] = 2; else { var lc = 14; for (var q2 = 15; q2 <= 16; q2++) if (b[q2] < b[lc]) lc = q2; b[30] = lc - 11; }
  return menu;
}
function playRace(e) { // 大会を実際に走る（個人戦は得意な2種目まで）
  if (e.kind === 'kiroku') runKirokukai(e);
  else if (e.kind === 'meet') { var m = MEET[e.key], cand = []; m.dists.forEach(function (d) { if (!meetEligible(e, d, G.P)) return; cand.push([trackTime(G.P, d, true, true) / trackBase(d, 500, 500, 500, 0), d]); });
    cand.sort(function (a, c) { return a[0] - c[0]; }); var picks = cand.slice(0, Math.min(meetMaxEv(m), 2)).map(function (x) { return x[1]; }); runMeet(e, picks.length ? picks : m.dists[0]); }
  else if (e.kind === 'road') runRoad(e);
  else if (e.kind === 'ekiden') { ekidenSetup(e); ekidenStart(); while (!EK.done) ekidenStep(); }
}
`;
module.exports = { srcNew, srcOld, run, POLICY, FILES };
