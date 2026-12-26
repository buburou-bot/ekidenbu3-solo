// 第10ラウンドのUI確認（jsdom）：種目表示・記録会2種目日・進路選択画面・旧セーブ読込
const { JSDOM, VirtualConsole } = require('jsdom'); const fs = require('fs');
const { srcOld, run } = require('./sim_lib');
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
// 1. 中学・高校の画面に 10000m / ハーフ / (中学は5000m) が出ない
let w = boot(); w.click('はじめから'); w.document.getElementById('npref').value = '13'; w.click('入部する');
function scanTabs(w, re, label) { ['main', 'team', 'sched', 'rec', 'set', 'save'].forEach(t => { w.UI.tab = t; w.render(); const x = w.txt(); must(!re.test(x), label + ' 「' + t + '」画面に不要な種目: ' + (x.match(re) || [])[0]); }); }
scanTabs(w, /10000|ハーフ|5000/, '中学');
// 2. 記録会 2種目日
const kE = w.G.sched.find(e => e.kind === 'kiroku' && (e.dists || []).length === 2);
w.G.day = kE.day; w.G.buin[w.G.P][18] = 30; w.UI.tab = 'main'; w.render();
must(w.todaysEvent() && w.todaysEvent().id === kE.id, '2種目日に到達');
w.startRace(); let x = w.txt();
must(/800m＋1500m/.test(x), '記録会の見出しに2種目: ' + x.slice(0, 80));
const cbs = [...w.document.querySelectorAll('input[type=checkbox]')];
must(cbs.length === 2 && cbs.every(c => c.checked), '2種目のチェック（初期は両方）');
must(/疲労が2種目目に残ります/.test(x) || /疲労/.test(x), '疲労の案内');
w.click('出場する'); x = w.txt();
must(w.UI.race.res.events.length === 2, '結果は2種目'); must((x.match(/結果/g) || []).length >= 2, '結果表が2つ');
const fatAfter = w.G.buin[w.G.P][21]; w.click('練習にもどる');
// 1種目だけ選ぶ
const kE2 = w.G.sched.filter(e => e.kind === 'kiroku' && (e.dists || []).length === 2 && !w.G.entries['done' + e.id])[0];
w.G.day = kE2.day; w.render(); w.startRace(); w.toggleKd(w.kirokuDists(kE2)[0]);
must([...w.document.querySelectorAll('input[type=checkbox]')].filter(c => c.checked).length === 1, 'チェックを外せる');
w.click('出場する'); const me = w.UI.race.res.events.map(ev => ev.rows.find(r => r.me).t < 599999);
must(me[0] === false && me[1] === true, '1種目だけ出場'); w.click('練習にもどる');
// 3. 高校：10000/ハーフなし
w.G.scoutPts = 20; w.G.buin[w.G.P][63] = 50000; w.G.buin[w.G.P][24] = 4; w.G.buin[w.G.P][65] = 1;
w.G.buin[w.G.P][7] = 3; w.G.edYear = 3; w.newFiscalYear(); w.render();
x = w.txt();
must(/スカウトが届きました/.test(x) && /スカウト/.test(x) && /自分で選ぶ/.test(x), '進路選択画面にスカウトと自分で選ぶ道');
must(w.document.querySelectorAll('input[type=radio][name=offer]').length === w.G.offers.length, '選択肢のラジオ');
must(!/予想|予測/.test(x), '予想タイム表示なし');
const nOff = w.G.offers.length; console.log('卒業画面（中→高）:\n' + x.slice(x.indexOf('次は'), x.indexOf('次は') + 700));
// ラジオ選択 → 進学
const radios = [...w.document.querySelectorAll('input[type=radio][name=offer]')];
radios[1].checked = true; radios[1].dispatchEvent(new w.Event('change'));
const pick = w.G.offers[1]; must(w.UI.offerSel === 1, '選択が反映');
w.click('高校生編へ'); must(w.G.ed === 'kou' && w.G.teamName === pick.school && w.G.prefId === pick.pref, '選んだ学校へ: ' + w.G.teamName + ' / ' + pick.school);
['main', 'team', 'sched', 'rec', 'set', 'save'].forEach(t => { w.UI.tab = t; w.render(); const x = w.txt().replace(/10000m/g, ''); must(!/10000|ハーフ/.test(x), '高校 「' + t + '」画面に不要な種目: ' + (x.match(/10000|ハーフ/) || [])[0]); });
// 4. 大学：駅伝のない道
w.G.scoutPts = 12; w.G.buin[w.G.P][7] = 3; w.G.edYear = 3; w.newFiscalYear(); w.render();
const ni = w.G.offers.findIndex(o => o.noEkiden && o.tier !== 'club'); must(ni >= 0, '駅伝のない大学');
w.UI.offerSel = ni; w.render(); w.click('大学編へ');
must(w.G.ed === 'dai' && w.G.noEkiden, '駅伝のない大学へ'); w.UI.tab = 'sched'; w.render();
must(!/駅伝/.test(w.txt().replace(/駅伝には出ません/g, '')), '日程に駅伝がない: ' + (w.txt().match(/.{12}駅伝.{8}/) || [])[0]); must(/記録会/.test(w.txt()) && /インカレ|学生/.test(w.txt()), '記録会と個人戦は残る');
console.log('駅伝のない大学の日程（抜粋）:', w.txt().slice(w.txt().indexOf('今年度の日程'), w.txt().indexOf('今年度の日程') + 160));
must(w.errs.length === 0, 'エラーなし ' + w.errs.join('|'));
// 5. 旧セーブの読込
const old = run(srcOld(), `newGame('旧','版','桜ヶ丘中',13); var g=0; while(g++<2500){ var e=todaysEvent(); if(e){G.entries['done'+e.id]=true; afterRace(); continue;} trainDay({type:'rote'}); } return JSON.stringify({ver:2,G:G,uidSeq:uidSeq,at:'旧'});`, {});
w = boot(); w.localStorage.setItem(w.SAVE_KEY + 'auto', old); w.continueFrom();
must(w.G && w.G.ver === 12, '旧セーブが移行された'); w.UI.tab = 'sched'; w.render(); must(!/10000|ハーフ/.test(w.txt()) && /＋/.test(w.txt()), '旧セーブの日程が新仕様');
for (let i = 0; i < 40; i++) { w.UI.tab = 'main'; w.render(); w.click('次の大会まで'); if (w.UI.race) { w.click('出場する') || w.click('練習にもどる'); } }
must(w.errs.length === 0, '旧セーブ続行でエラーなし ' + w.errs.join('|'));
console.log(fails ? 'ui_round10 NG' : 'ui_round10 OK');
if (fails) process.exitCode = 1;
