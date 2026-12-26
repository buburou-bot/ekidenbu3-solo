// 中学・高校の大会の「1人複数種目」ルールのテスト（種目ごとに日が分かれたあと）
const fs = require('fs');
const code = ['data_orig.js', 'data_pref.js', 'data_chu_eki.js', 'data_school.js','data_world.js','logic_core.js', 'logic_game.js', 'logic_flow.js', 'logic_race.js', 'logic_ekiden.js','logic_world.js']
  .map(f => fs.readFileSync(__dirname + '/../src/' + f, 'utf8')).join('\n');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
eval(code + `
const want = { chu_chiku: 2, chu_ken: 2, chu_tsushin: 2, chu_zenchu: 1, kou_ken: 3, kou_chiku: 3, kou_ih: 3 };
for (const k in want) if (meetMaxEv(MEET[k]) !== want[k]) fail('maxEv ' + k + ' ' + meetMaxEv(MEET[k]));
if (meetMaxEv(MEET.dai_inkare) !== 1) fail('inkare');

newGame("試", "験", "試験中", 13);
const P = G.P, uid = G.buin[P][0];
function setAll(sp, st, se) { for (let i = 1; i <= G.N; i++) { const b = G.buin[i]; b[11] = sp + (i * 7) % 40; b[12] = st + (i * 11) % 40; b[13] = se; b[14] = b[15] = b[16] = 500; b[18] = 30; b[21] = 0; b[22] = 0; b[7] = 3; } }
setAll(150, 150, 150);
function dayOf(key, dist) { return G.sched.find(x => x.key === key && x.dist === dist); }

// 地区総体は種目ごとに日が分かれる。自分は大会全体で2種目まで
let days = G.sched.filter(x => x.key === 'chu_chiku');
if (days.length !== 3) fail('chiku split ' + days.length);
if (days.map(x => x.dist).join() !== '800,1500,3000') fail('chiku order ' + days.map(x => x.dist));
let e = dayOf('chu_chiku', '1500');
let ent = meetEntries(e, ['1500']);
if (!ent['1500'].includes(P)) fail('player 1500');
if (ent['1500'].length > 3) fail('max 3 per event ' + ent['1500'].length);
runMeet(e, ['1500']);
e = dayOf('chu_chiku', '3000');
if (!meetPlayerCanEnter(e, '3000')) fail('second event still open');
runMeet(e, ['3000']);
e = dayOf('chu_chiku', '800');
if (meetPlayerCanEnter(e, '800')) fail('third event should be blocked by maxEv');
console.log('地区: 1500+3000 のあと 800 は上限で出られない');

// 出場権がない種目には入れない（県総体）
newGame("試", "験", "試験中", 13); setAll(150, 150, 150);
G.qual.meet_chu_ken = [{ uid: G.buin[G.P][0], dist: '1500' }, { uid: G.buin[G.P][0], dist: '3000' }];
if (meetPlayerCanEnter(dayOf('chu_ken', '800'), '800')) fail('not qualified for 800 but entered');
if (!meetPlayerCanEnter(dayOf('chu_ken', '1500'), '1500')) fail('qualified 1500');

// 全中は1人1種目
G.qual.meet_chu_zenchu = [{ uid: G.buin[G.P][0], dist: '1500' }, { uid: G.buin[G.P][0], dist: '3000' }];
runMeet(dayOf('chu_zenchu', '1500'), ['1500']);
if (meetPlayerCanEnter(dayOf('chu_zenchu', '3000'), '3000')) fail('zenchu one event only');

// 2種目を別日に走る: 疲労が持ち越される
newGame("試", "験", "試験中", 13); setAll(150, 150, 150);
let b = G.buin[G.P]; b[18] = 30; b[21] = 0; b[22] = 0;
e = dayOf('chu_tsushin', '1500');
let M = meetStart(e, ['1500']);
if (M.playerDists.join() !== '1500') fail('playerDists ' + M.playerDists);
const f0 = b[21];
while (!M.D[M.playerDist].done) meetPlayerRound(M);
const fAfter1 = b[21];
if (!(fAfter1 > f0)) fail('race should add fatigue ' + f0 + '->' + fAfter1);
let out = meetFinish(M);
if (!out.events.some(ev => ev.dist === '1500' && ev.rows.some(x => x.me))) fail('1500 result');
e = dayOf('chu_tsushin', '3000');
M = meetStart(e, ['3000']);
if (M.playerDists.join() !== '3000') fail('next day 3000 ' + M.playerDists);
while (!M.D[M.playerDist].done) meetPlayerRound(M);
out = meetFinish(M);
const hist = G.hist.filter(h => /県通信/.test(h.name)).length; if (hist < 2) fail('hist should have both events ' + hist);
console.log('通信: 1500 と翌日の 3000。疲労', f0, '→1種目後', Math.round(fAfter1), '→2種目後', Math.round(b[21]));

newGame("試", "験", "試験中", 13); setAll(200, 200, 200); b = G.buin[G.P]; b[18] = 30;
b[21] = 0; b[22] = 0; const fresh = trackTime(G.P, '3000', true, true);
b[21] = 60; const tired = trackTime(G.P, '3000', true, true);
if (!(tired > fresh)) fail('fatigue must slow the 2nd race');
console.log('疲労60で 3000m 基準', trackire(fresh), '→', trackire(tired));

// 予選敗退でも翌日の種目に進める
newGame("試", "験", "試験中", 13);
for (let i = 1; i <= G.N; i++) { const bb = G.buin[i]; bb[11] = bb[12] = bb[13] = 5; bb[14] = bb[15] = bb[16] = 50; bb[18] = 30; bb[7] = 3; }
runMeet(dayOf('chu_tsushin', '800'), ['800']);
out = runMeet(dayOf('chu_tsushin', '1500'), ['1500']);
if (!out.events.some(ev => ev.rows.some(x => x.me))) fail('eliminated in heats still runs next event');

// 高校: 大会全体で3種目まで
newGame("試", "験", "試験中", 13); setAll(300, 300, 300);
G.ed = 'kou'; G.sched = buildSchedule('kou'); G.meetUsed = {}; G.reki.kou = G.reki.kou || {};
runMeet(dayOf('kou_ken', '800'), ['800']);
runMeet(dayOf('kou_ken', '1500'), ['1500']);
runMeet(dayOf('kou_ken', '5000'), ['5000']);
if ((G.meetUsed[G.year + ':kou_ken'][G.buin[G.P][0]] || []).length !== 3) fail('kou 3 events');
if (meetMaxEv(MEET.dai_inkare) !== 1) fail('inkare 1');

if (!process.exitCode) console.log('entry_test OK');
`);
