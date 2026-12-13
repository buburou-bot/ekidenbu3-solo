// Round 14: 駅伝・クロカンの順位と自分の区間タイムを、学年補正あり（旧 e78f326）と新方式で比べる
const { srcNew, run, POLICY, FILES } = require('./sim_lib');
const cp = require('child_process'), path = require('path');
const N = +(process.argv[2] || 40);
const old = FILES.map(f => cp.execSync('git show e78f326:src/' + f, { cwd: path.join(__dirname, '..'), maxBuffer: 1 << 28 }).toString()).join('\n');
const BODY = POLICY + `
var acc = {};
for (var rep = 0; rep < __arg; rep++) {
  newGame('試', '験', '桜ヶ丘中', 13); var g = 0;
  while (!G.ended && g++ < 20000 && (G.ed === 'chu' || G.ed === 'kou')) {
    if (G.pendingEdition) proceedEdition(undefined, -1);
    if (G.nyMsg) G.nyMsg = null;
    var e = todaysEvent();
    if (e) { playRace(e);
      if (e.kind === 'ekiden' && EK && EK.finalPos) { var k = e.key + '|' + G.buin[G.P][7]; var a = acc[k] = acc[k] || { pos: [], pace: [], mate: [] };
        a.pos.push(EK.finalPos);
        for (var q = 0; q < EK.order.length; q++) { var pc = EK.times[EK.ourSlot][q] / EK.spec.secs[q][7]; (EK.order[q] === G.P ? a.pace : a.mate).push(pc); } }
      afterRace(); continue; }
    trainDay(trainPolicy());
  }
}
return acc;`;
function med(a) { a = a.slice().sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; }
function f(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const A = run(old, BODY, N), B = run(srcNew(), BODY, N);
Object.keys(B).sort().forEach(k => { const a = A[k] || { pos: [0], pace: [0], mate: [0] }, b = B[k];
  console.log(k.padEnd(12), '順位中央値 旧', med(a.pos), '新', med(b.pos), '| 自分の1kmペース 旧', f(med(a.pace)), '新', f(med(b.pace)), '| 他の部員 旧', f(med(a.mate)), '新', f(med(b.mate)), ' n=' + b.pos.length); });
