// 中学・高校の大会の「1人複数種目」ルールのテスト
const fs = require('fs');
const code = ['data_orig.js', 'data_pref.js', 'data_chu_eki.js', 'data_school.js','data_world.js','logic_core.js', 'logic_game.js', 'logic_flow.js', 'logic_race.js', 'logic_ekiden.js','logic_world.js']
  .map(f => fs.readFileSync(__dirname + '/../src/' + f, 'utf8')).join('\n');
function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
eval(code + `
// --- 上限の設定 ---
const want = { chu_chiku: 2, chu_ken: 2, chu_tsushin: 2, chu_zenchu: 1, kou_ken: 3, kou_chiku: 3, kou_ih: 3 };
for (const k in want) if (meetMaxEv(MEET[k]) !== want[k]) fail('maxEv ' + k + ' ' + meetMaxEv(MEET[k]));
if (meetMaxEv(MEET.dai_inkare) !== 1) fail('inkare');

newGame("試", "験", "試験中", 13);
const P = G.P, uid = G.buin[P][0];
function setAll(sp, st, se) { for (let i = 1; i <= G.N; i++) { const b = G.buin[i]; b[11] = sp + (i * 7) % 40; b[12] = st + (i * 11) % 40; b[13] = se; b[14] = b[15] = b[16] = 500; b[18] = 30; b[21] = 0; b[22] = 0; b[7] = 3; } }
setAll(150, 150, 150);
function cntBy(ent) { const c = {}; for (const d in ent) ent[d].forEach(i => { c[i] = (c[i] || 0) + 1; }); return c; }

// --- 地区総体: 自分は2種目、3種目目は選べない ---
let e = G.sched.find(x => x.key === 'chu_chiku');
let ent = meetEntries(e, ['800', '1500', '3000']);
let inP = Object.keys(ent).filter(d => ent[d].includes(P));
if (inP.length !== 2) fail('player capped to 2 events: ' + inP);
ent = meetEntries(e, ['1500', '3000']);
inP = Object.keys(ent).filter(d => ent[d].includes(P)).sort();
if (inP.join() !== '1500,3000') fail('player two events ' + inP);
for (const d in ent) if (ent[d].length > 3) fail('max 3 per event ' + d + ' ' + ent[d].length);
const c = cntBy(ent);
for (const i in c) if (c[i] > 2) fail('anyone max 2 events ' + i);
const doubled = Object.keys(c).filter(i => +i !== P && c[i] === 2).length;
console.log('地区: 自分1500+3000、監督が2種目に入れた部員', doubled, '人 / 種目別人数', JSON.stringify(Object.fromEntries(Object.keys(ent).map(d => [d, ent[d].length]))));
if (doubled < 1) fail('coach should double up at least one teammate');
// 兼ねるのは隣の種目（800+3000は組まない）
for (const i in c) if (+i !== P && c[i] === 2) { const ds = Object.keys(ent).filter(d => ent[d].includes(+i)); if (ds.includes('800') && ds.includes('3000')) fail('coach should not pair 800+3000'); }
// 出場権がない種目には入れない（県総体）
e = G.sched.find(x => x.key === 'chu_ken');
G.qual.meet_chu_ken = [{ uid: uid, dist: '1500' }, { uid: uid, dist: '3000' }];
ent = meetEntries(e, ['800', '1500', '3000']);
inP = Object.keys(ent).filter(d => ent[d].includes(P)).sort();
if (inP.join() !== '1500,3000') fail('qualified only per event: ' + inP);
ent = meetEntries(e, ['800']);
if (ent['800'].includes(P)) fail('not qualified for 800 but entered');
// 全中は1人1種目
e = G.sched.find(x => x.key === 'chu_zenchu');
G.qual.meet_chu_zenchu = [{ uid: uid, dist: '1500' }, { uid: uid, dist: '3000' }];
ent = meetEntries(e, ['1500', '3000']);
inP = Object.keys(ent).filter(d => ent[d].includes(P));
if (inP.length !== 1) fail('zenchu one event only ' + inP);
const c2 = cntBy(ent); for (const i in c2) if (c2[i] > 1) fail('zenchu teammates 1 event ' + i);

// --- 2種目を続けて走る: 疲労が持ち越される・順位表が両種目に出る ---
newGame("試", "験", "試験中", 13); setAll(150, 150, 150);
let b = G.buin[G.P]; b[18] = 30; b[21] = 0; b[22] = 0;
e = G.sched.find(x => x.key === 'chu_tsushin');
let M = meetStart(e, ['1500', '3000']);
if (M.playerDists.join() !== '1500,3000') fail('playerDists ' + M.playerDists);
if (M.D['800'].done !== true) fail('non-player event should be auto-run');
if (M.D['1500'].done || M.D['3000'].done) fail('player events must wait for the player');
const f0 = b[21];
while (!M.D[M.playerDist].done) meetPlayerRound(M);
const fAfter1 = b[21];
if (!(fAfter1 > f0)) fail('race should add fatigue ' + f0 + '->' + fAfter1);
if (!meetAdvance(M) || M.playerDist !== '3000') fail('advance to 3000');
const tPred = trackTime(G.P, '3000', true, true);
const hasTired = karihiroOf(b, true) > 0 || b[21] > 20;
while (!M.D[M.playerDist].done) meetPlayerRound(M);
if (meetAdvance(M)) fail('no third event');
let out = meetFinish(M);
const mine = out.events.filter(ev => ev.rows.some(x => x.me)).map(ev => ev.dist).join();
if (mine !== '1500,3000') fail('result events ' + mine);
const hist = G.hist.filter(h => /県通信/.test(h.name)).length; if (hist < 2) fail('hist should have both events ' + hist);
console.log('通信: 1500+3000 完走。疲労', f0, '→1種目後', Math.round(fAfter1), '→2種目後', Math.round(b[21]));

// 疲労の影響: 1種目目の後は同じ能力でも予想タイムが遅くなる（原作式）
newGame("試", "験", "試験中", 13); setAll(200, 200, 200); b = G.buin[G.P]; b[18] = 30;
b[21] = 0; b[22] = 0; const fresh = trackTime(G.P, '3000', true, true);
b[21] = 60; const tired = trackTime(G.P, '3000', true, true);
if (!(tired > fresh)) fail('fatigue must slow the 2nd race');
console.log('疲労60で 3000m 基準', trackire(fresh), '→', trackire(tired));

// --- 予選敗退でも次の種目に進める ---
newGame("試", "験", "試験中", 13);
for (let i = 1; i <= G.N; i++) { const bb = G.buin[i]; bb[11] = bb[12] = bb[13] = 5; bb[14] = bb[15] = bb[16] = 50; bb[18] = 30; }
e = G.sched.find(x => x.key === 'chu_tsushin');
out = runMeet(e, ['800', '1500']);
const ev2 = out.events.filter(ev => ev.rows.some(x => x.me)).map(ev => ev.dist).join();
if (ev2 !== '800,1500') fail('eliminated in heats still runs next event: ' + ev2);

// --- 高校: 3種目まで ---
newGame("試", "験", "試験中", 13); setAll(300, 300, 300);
G.ed = 'kou'; G.sched = buildSchedule('kou'); b = G.buin[G.P];
e = G.sched.find(x => x.key === 'kou_ken');
ent = meetEntries(e, ['800', '1500', '5000']);
inP = Object.keys(ent).filter(d => ent[d].includes(G.P));
if (inP.length !== 3) fail('kou 3 events ' + inP);
const c3 = cntBy(ent); for (const i in c3) if (+i !== G.P && c3[i] > 2) fail('kou coach cap 2');
// 大学・社会人（原作式のインカレ）は従来どおり1種目
e = { key: 'dai_inkare', id: 'x' };
G.ed = 'dai'; const MD = MEET.dai_inkare;
if (meetMaxEv(MD) !== 1) fail('inkare 1');

if (!process.exitCode) console.log('entry_test OK');
`);
