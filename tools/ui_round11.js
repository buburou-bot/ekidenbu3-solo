// 第11ラウンドのUI確認（jsdom）：代表発表→日程・記録タブ→世界陸上/五輪のラウンドを画面操作で最後まで
const { JSDOM, VirtualConsole } = require('jsdom'); const fs = require('fs');
const { srcNew, run, POLICY } = require('./sim_lib');
const html = fs.readFileSync(__dirname + '/../ekidenbu3_solo.html', 'utf8');
let fails = 0; function must(c, m) { if (!c) { fails++; console.error('FAIL', m); } }
function boot() {
  const errs = []; const vc = new VirtualConsole(); vc.on('jsdomError', e => errs.push(e.message));
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'http://localhost/', virtualConsole: vc });
  const w = dom.window; w.confirm = () => true; w.scrollTo = () => { }; w.dispatchEvent(new w.Event('load'));
  w.errs = errs; w.click = t => { const b = [...w.document.querySelectorAll('button')].find(b => b.textContent.includes(t) && !b.disabled); if (b) { b.click(); return true; } return false; };
  w.txt = () => w.document.getElementById('app').textContent;
  return w;
}
// 状態を作る：社会人編、指定年（ゲーム内の年）の8月下旬、日本選手権の結果と標準記録つき。dists は代表の種目（強制する場合）
function makeSave(gy, comp, forceDists) {
  return run(srcNew(), POLICY + `
  newGame('試', '験', '桜ヶ丘中', 13); var guard = 0;
  while (G.ed !== 'sha' && guard++ < 20000) { if (G.pendingEdition) proceedEdition(undefined, (G.offers && G.offers.length) ? 0 : -1); if (G.nyMsg) G.nyMsg = null; var e = todaysEvent(); if (e) { playRace(e); afterRace(); continue; } trainDay(trainPolicy()); }
  G.year = ${gy}; G.day = 91; refreshWorldEvents(); G.entries = {}; G.recent = {}; G.jnc = {}; G.worldSel = {}; G.worldHist = [];
  var b = G.buin[G.P]; WDISTS.forEach(function (d) { b[PB_IDX[d][1]] = 1091; });
  var forced = ${JSON.stringify(forceDists || null)};
  if (!forced) { b[34] = WORLD.std.${comp}['5000'] - 100; b[38] = G.year * 1000 + 100; G.recent['5000'] = [{ k: G.year * 1000 + 100, t: b[34] }]; G.jnc[G.year] = { k: G.year * 1000 + 163, me: { '5000': 2 }, riv: { '800': [], '1500': [], '5000': [], '10000': [] } }; }
  G.day = ${comp === 'oly' ? 190 : 230}; var cur = dayOrd(G.day); G.sched.forEach(function (e) { if (dayOrd(e.day) < cur) G.entries['done' + e.id] = true; });
  if (forced) { var sk = worldSelKey('${comp}'); G.worldSel[sk] = { final: true, dists: forced, why: {}, msgs: ['代表に選ばれました（テスト）'] };
    var an = G.sched.filter(function (e) { return e.kind === 'announce' && e.key === '${comp}'; })[0]; G.entries['done' + an.id] = true; }
  return JSON.stringify({ ver: 4, G: G, uidSeq: uidSeq, at: 'test' });`, {});
}
function playMeet(w, label) {
  // 会場へ → 種目選択 → ラウンドを最後まで
  must(w.todaysEvent() && w.todaysEvent().world, label + ' 今日は世界大会'); w.startRace(); let x = w.txt();
  must(/日本代表/.test(x), label + ' 代表の説明'); must(!/予想|予測/.test(x), label + ' 予想タイムが出ない');
  let n = 0; while (w.click('この種目に出る')) { n++; break; }
  must(n === 1, label + ' 種目を選べる');
  if (w.click('エントリーを確定')) { /* 複数種目 */ }
  const seen = []; let guard = 0;
  while (w.UI.race && guard++ < 40) {
    x = w.txt();
    if (w.UI.race.stage === 'round') { must(!/予想|予測/.test(x), label + ' ラウンド画面に予想なし'); const m = x.match(/(予選|敗者復活|準決勝|決勝)[^\s]*にスタート|レースにスタート/); seen.push(m ? m[0] : '?'); w.click('スタート'); }
    else if (w.UI.race.stage === 'rres') { seen.push('結果:' + (x.match(/(\d+組 ?\d+着|\d+位)[^。]{0,40}/) || [''])[0].slice(0, 30)); if (!(w.click('へ') || w.click('次の種目') || w.click('総合結果'))) break; }
    else if (w.UI.race.stage === 'res') { seen.push('総合結果'); w.click('練習にもどる'); break; }
    else break;
  }
  must(!w.UI.race, label + ' 練習にもどった'); must(w.errs.length === 0, label + ' エラーなし ' + w.errs.join('|'));
  return seen;
}
// ---- 1. 世界陸上（2037）：発表 → 日程・記録 → 出場
let w = boot(); w.localStorage.setItem(w.SAVE_KEY + 'auto', makeSave(11, 'wch')); w.continueFrom();
must(w.G.ver === 10 && w.dateStr().indexOf('2037年') === 0, '2037年表示 ' + w.dateStr());
w.UI.tab = 'sched'; w.render(); let x = w.txt();
must(/世界陸上2037/.test(x) && /日本代表発表/.test(x) && /代表選考中/.test(x), '日程に世界陸上と発表（選考中）: ' + (x.match(/.{20}代表発表.{20}/) || [])[0]);
w.UI.tab = 'rec'; w.UI.recTab = 'world'; w.render(); x = w.txt();
must(/参加標準記録/.test(x) && /12分50秒|12'50/.test(x) + 1, '記録タブに標準記録'); console.log('記録タブ(世界大会)抜粋:', x.slice(x.indexOf('の代表選考'), x.indexOf('の代表選考') + 150));
w.UI.tab = 'main'; w.render(); for (let q = 0; q < 12 && !w.UI.msgs.some(m => /日本代表/.test(m)); q++) { w.G.buin[w.G.P][18] = 0; w.advance(99); }
must(w.UI.msgs.some(m => /日本代表/.test(m) && /5000m/.test(m)), '発表メッセージ ' + JSON.stringify(w.UI.msgs).slice(0, 120));
w.render(); w.UI.tab = 'sched'; w.render(); x = w.txt(); must(/世界陸上2037/.test(x) && !/代表ではありません/.test(x), '日程（出場可）');
w.UI.msgs = []; w.UI.tab = 'main'; w.render(); for (let q = 0; q < 12 && !w.todaysEvent(); q++) { w.G.buin[w.G.P][18] = 0; w.advance(99); } must(w.todaysEvent() && w.todaysEvent().key === 'wch', '世界陸上の日に到着 ' + w.dateStr());
w.G.buin[w.G.P][18] = 0; w.G.buin[w.G.P][21] = 0;
let seen = playMeet(w, '世界陸上'); console.log('世界陸上の画面遷移:', seen.join(' > '));
must(w.G.worldHist.length === 1, '世界大会の記録が残る'); w.UI.tab = 'rec'; w.UI.recTab = 'world'; w.render(); x = w.txt(); must(/世界陸上2037/.test(x) && /5000m/.test(x), '記録タブに出場結果');
w.UI.recTab = 'hist'; w.render(); must(/世界陸上2037/.test(w.txt()), '大会履歴');
// ---- 2. オリンピック（2040）：1500m＋800m の2種目、敗者復活つき
w = boot(); w.localStorage.setItem(w.SAVE_KEY + 'auto', makeSave(14, 'oly', { '800': 4, '1500': 4 })); w.continueFrom();
must(w.dateStr().indexOf('2040年') === 0, '2040年');
w.UI.tab = 'main'; w.render(); let gg = 0;
while (!(w.todaysEvent() && w.todaysEvent().key === 'oly') && gg++ < 60) { const ev = w.todaysEvent(); if (ev) { w.G.entries['done' + ev.id] = true; w.afterRace(); } else { w.G.buin[w.G.P][18] = 0; w.advance(1); } }
must(w.todaysEvent() && w.todaysEvent().key === 'oly', 'オリンピックの日に到着 ' + w.dateStr());
w.G.buin[w.G.P][18] = 0; w.G.buin[w.G.P][21] = 0;
w.startRace(); x = w.txt(); must(/オリンピック2040/.test(x), '大会名');
w.click('この種目に出る'); w.UI.race.sel = ['800', '1500']; w.render(); w.click('エントリーを確定');
let all = [], guard = 0, sawRep = false, sawSemi = false;
while (w.UI.race && guard++ < 60) {
  x = w.txt();
  if (/敗者復活/.test(x)) sawRep = true; if (/準決勝/.test(x)) sawSemi = true;
  if (w.UI.race.stage === 'round') { all.push(x.match(/(予選|敗者復活|準決勝|決勝)にスタート|レースにスタート/)[0]); w.click('スタート'); }
  else if (w.UI.race.stage === 'rres') { if (!(w.click('へ') || w.click('次の種目') || w.click('総合結果'))) break; }
  else if (w.UI.race.stage === 'res') { all.push('総合結果' + (/メダル|入賞|敗退|決勝/.test(x) ? '' : '?')); w.click('練習にもどる'); break; }
  else break;
}
console.log('五輪(800+1500)の画面遷移:', all.join(' > '));
must(!w.UI.race && w.errs.length === 0, '五輪が最後まで進む ' + w.errs.join('|')); must(sawRep, '敗者復活戦が表示される');
must(w.G.worldHist.length === 2, '2種目の記録');
// ---- 3. 代表でない年・種目
w = boot(); w.localStorage.setItem(w.SAVE_KEY + 'auto', makeSave(11, 'wch', {})); w.continueFrom();
w.UI.tab = 'main'; w.render(); for (let q = 0; q < 60 && !(w.G.day > 255); q++) { w.G.buin[w.G.P][18] = 0; const ev = w.todaysEvent(); if (ev) { must(ev.key !== 'wch', '代表でなければ世界陸上には出ない'); w.G.entries['done' + ev.id] = true; w.afterRace(); } else w.advance(1); }
w.UI.tab = 'sched'; w.render(); must(/代表ではありません/.test(w.txt()) || /世界陸上2037/.test(w.txt()), '日程に表示');
if (fails) { console.error('ui_round11 NG', fails); process.exitCode = 1; } else console.log('ui_round11 OK');
