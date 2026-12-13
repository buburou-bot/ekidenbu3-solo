// 身長・体重の成長タイプ別サンプルと回帰テスト
const fs = require('fs');
const code = ['data_orig.js', 'data_pref.js', 'data_chu_eki.js', 'data_school.js','data_world.js','logic_core.js', 'logic_game.js', 'logic_flow.js', 'logic_race.js', 'logic_ekiden.js','logic_world.js']
  .map(f => fs.readFileSync(__dirname + '/../src/' + f, 'utf8')).join('\n');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
eval(code + `
function setGrow(b, typ, adult, h0, bmi) {
  if (b[74]) b[74].mo = 0; // Round 14: 身長テストでは未成熟の差し引きを外して、能力の伸びだけを見る
  b[65] = typ; b[66] = adult; b[67] = h0; b[68] = statSum(b); b[69] = bmi || 19.0; b[73] = 1; b[4] = 0; b[5] = 0;
  applyBody(b);
}
function jumpTo(year, day, ed, grade) {
  G.year = year; G.day = day; G.ed = ed || G.ed;
  if (grade) G.buin[G.P][7] = grade;
  applyBody(G.buin[G.P]);
}
function fmt(b) { return Math.round(b[4] * 10) / 10 + 'cm / ' + Math.round(b[5] * 10) / 10 + 'kg'; }

newGame("試", "験", "試験中", 13);
var b = G.buin[G.P];
if (!b[65] || !b[66] || !b[67] || !b[69] || !b[73]) fail('player missing grow fields ' + [b[65], b[66], b[67], b[69], b[73]]);
if (!(b[4] >= 140 && b[4] <= 170)) fail('中1 height out of range ' + b[4]);
if (SEICHOU[b[65]] !== seichouName(b)) fail('name');
var t0 = trackTime(G.P, "1500", true, true);
b[4] += 20; b[5] += 10;
var t1 = trackTime(G.P, "1500", true, true);
if (Math.abs(t0 - t1) > 1e-9) fail('height must not affect race time');
b[4] -= 20; b[5] -= 10;

// チームメイトは学年相応
var byG = { 1: [], 2: [], 3: [] };
for (var i = 1; i <= G.N; i++) {
  var m = G.buin[i];
  if (i !== G.P && !m[66]) fail('teammate missing grow ' + i);
  byG[m[7]].push(Math.round(m[4]));
}
console.log('中学チームメイト身長 中1', byG[1].join(','), ' 中2', byG[2].join(','), ' 中3', byG[3].join(','));
var avg = function (a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; };
if (avg(byG[3]) <= avg(byG[1])) fail('中3 should be taller than 中1 on average');

// 大学部員は成長タイプなし（従来の成人体格）
var uni = makeMember("dai", 2);
if (uni[66]) fail('uni teammate should not get grow type');
if (!(uni[4] >= 157 && uni[4] <= 187)) fail('uni height ' + uni[4]);

// 旧セーブ移行
var old = newMemberArray();
old[0] = 99; old[1] = "旧"; old[2] = "セーブ"; old[4] = 155; old[5] = 42;
old[7] = 1; old[11] = 40; old[12] = 40; old[13] = 40;
G.ed = "chu"; G.year = 1; G.day = 91; G.buin[G.N + 1] = old; G.N += 1;
ensureGrowAll();
if (!old[65] || !old[66]) fail('migrate failed');
if (old[65] !== 2) fail('155cm 中1 should infer 普通, got ' + old[65]);
console.log('migrate 155cm 中1 →', seichouName(old), fmt(old), '成人', old[66]);

// タイプ別サンプル（成人171cm 固定、晩成は能力もログ）
console.log('\\n=== 成長サンプル（成人目標 171cm, BMI 19） ===');
var points = [
  [1, 91, "chu", 1, "中1 4月"],
  [2, 91, "chu", 2, "中2 4月"],
  [3, 91, "chu", 3, "中3 4月"],
  [4, 91, "kou", 1, "高1 4月"],
  [6, 91, "kou", 3, "高3 4月"],
  [7, 91, "dai", 1, "大1 4月"],
  [10, 91, "dai", 4, "大4 4月"]
];
var starts = { 1: 159.0, 2: 152.6, 3: 146.0 };
for (var typ = 1; typ <= 3; typ++) {
  newGame("試", "験", "試験中", 13);
  b = G.buin[G.P];
  var h0 = starts[typ];
  setGrow(b, typ, 171, h0, 19);
  var row = [SEICHOU[typ] + '  開始' + h0 + 'cm'];
  // 晩成は能力も段階的に伸ばす（訓練を模す）
  var statsAt = { 1: 0, 2: 30, 3: 50, 4: 90, 6: 130, 7: 170, 10: 210 };
  points.forEach(function (p) {
    if (typ === 3) {
      var add = statsAt[p[0]] || 0;
      b[11] = 30 + add / 3; b[12] = 30 + add / 3; b[13] = 30 + add / 3;
      b[68] = 90; // 中1開始時の合計に固定
    }
    jumpTo(p[0], p[1], p[2], p[3]);
    row.push(p[4] + ' ' + Math.round(b[4] * 10) / 10 + 'cm ' + Math.round(b[5]) + 'kg');
  });
  console.log(row.join(' | '));
}

// 晩成は能力アップで伸びる
newGame("試", "験", "試験中", 13);
b = G.buin[G.P];
setGrow(b, 3, 175, 146, 19);
b[68] = statSum(b);
applyBody(b);
var hA = b[4];
b[11] += 80; b[12] += 80; b[13] += 80;
applyBody(b);
var hB = b[4];
console.log('晩成 能力アップ前', (Math.round(hA * 10) / 10) + 'cm', '後', (Math.round(hB * 10) / 10) + 'cm');
if (!(hB > hA + 3)) fail('晩成 should grow with ability ' + hA + ' -> ' + hB);

// 早熟は中3時点でほぼ伸び切る
newGame("試", "験", "試験中", 13);
b = G.buin[G.P];
setGrow(b, 1, 171, 159, 19);
jumpTo(3, 91, "chu", 3);
if (b[4] < 169) fail('早熟 中3 should be nearly done, got ' + b[4]);
var hChu3 = b[4];
jumpTo(6, 91, "kou", 3);
if (b[4] - hChu3 > 2) fail('早熟 should barely grow after 中3: ' + hChu3 + ' -> ' + b[4]);
console.log('早熟 中3', (Math.round(hChu3 * 10) / 10), '高3', (Math.round(b[4] * 10) / 10));

if (!process.exitCode) console.log('grow_test OK');
`);
