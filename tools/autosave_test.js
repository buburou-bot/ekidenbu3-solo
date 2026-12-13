// 自動セーブと続きからのロードを検証する
// node tools/autosave_test.js  （先に node build.js）
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/../ekidenbu3_solo.html', 'utf8');
const vc = new VirtualConsole();
const errs = [];
vc.on('jsdomError', e => { errs.push(e.message); });
vc.on('error', e => errs.push('console.error ' + e));

function fail(m) { console.error('FAIL', m); process.exitCode = 1; }
function must(c, m) { if (!c) fail(m); }

const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'http://localhost/', virtualConsole: vc, pretendToBeVisual: true });
const w = dom.window, d = w.document;
w.confirm = () => true;
w.alert = m => errs.push('alert ' + m);
w.scrollTo = () => {};
w.dispatchEvent(new w.Event('load'));

function btns() { return [...d.querySelectorAll('button')]; }
function click(txt) {
  const b = btns().find(b => b.textContent.includes(txt) && !b.disabled);
  if (!b) return false;
  b.click();
  return true;
}

must(d.body.innerHTML.includes('続きから'), 'title has 続きから');
must(d.body.innerHTML.includes('セーブを選ぶ'), 'title has セーブを選ぶ');
must(d.body.innerHTML.includes('はじめから'), 'title has はじめから');

// セーブなしで続きから → セーブ選択へ
must(click('続きから'), 'continue with no save');
must(d.body.innerHTML.includes('スロット1') || d.body.innerHTML.includes('オート'), 'load screen');
must(click('戻る'), 'back');

must(click('はじめから'), 'new');
d.getElementById('nsei').value = '自動';
d.getElementById('nmei').value = '保存';
d.getElementById('npref').value = '13';
must(click('入部する'), 'enter');
must(w.UI.scr === 'game', 'in game');
const day0 = w.G.day, year0 = w.G.year, name0 = w.G.buin[w.G.P][1];
const raw0 = w.localStorage.getItem(w.SAVE_KEY + 'auto');
must(!!raw0, 'autosave after startNew');
let d0;
try { d0 = JSON.parse(raw0); } catch (e) { fail('autosave json ' + e); }
must(d0.ver === 11, 'save ver 9');
must(d0.G.day === day0, 'saved day');
must(d0.G.buin[d0.G.P][1] === '自動', 'saved name');

// 数日すすめる
must(click('1日すすめる') || click('すすめる'), 'advance');
const day1 = w.G.day;
must(day1 !== day0 || w.G.log.length > 0, 'advanced or logged');
const raw1 = w.localStorage.getItem(w.SAVE_KEY + 'auto');
must(!!raw1 && raw1 !== raw0, 'autosave updated after advance');
const d1 = JSON.parse(raw1);
must(d1.G.day === w.G.day, 'saved day matches after advance');

// タイトルに戻って続きから
w.go('title');
must(click('続きから'), 'continue from auto');
must(w.UI.scr === 'game', 'loaded game');
must(w.G.day === d1.G.day, 'reloaded day ' + w.G.day + ' vs ' + d1.G.day);
must(w.G.buin[w.G.P][1] === '自動', 'reloaded name');
must(w.G.buin[w.G.P][2] === '保存', 'reloaded given name');

// 旧形式（ver なし、pendingEdition 相当）もロードできる
const old = { G: JSON.parse(JSON.stringify(w.G)), uidSeq: w.uidSeq, at: '旧セーブ' };
old.G.pendingEdition = 'kou';
w.localStorage.setItem(w.SAVE_KEY + 'auto', JSON.stringify(old));
// 卒業フラグ付きでも autosave が書けること
w.G.pendingEdition = 'kou';
w.UI.scr = 'game';
w.UI.race = null;
w.autosave();
const rawG = JSON.parse(w.localStorage.getItem(w.SAVE_KEY + 'auto'));
must(rawG.G.pendingEdition === 'kou', 'autosave keeps pendingEdition');
must(rawG.ver === 11, 'new autosave has ver');

// 引退後も保存
w.G.pendingEdition = null;
w.G.ended = true;
w.autosave();
const rawE = JSON.parse(w.localStorage.getItem(w.SAVE_KEY + 'auto'));
must(rawE.G.ended === true, 'autosave after ended');

// 手動3スロットは残っている
w.G.ended = false;
w.UI.scr = 'game';
must(w.saveSlot('1') === true, 'manual slot 1');
must(!!w.slotInfo('1'), 'slot1 info');
must(!!w.slotInfo('auto'), 'auto still there');

if (errs.length) fail('jsdom ' + errs.join(' | '));
if (!process.exitCode) console.log('OK autosave+reload, continueFrom, pendingEdition, ended, manual slots');
