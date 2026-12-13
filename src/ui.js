// =====================================================================
//  画面（UI）
// =====================================================================
var UI = { scr: "title", tab: "main", race: null, sub: null, msgs: [], ekView: null, recTab: "pb", memSel: 0, kiroSort: 1, meetTab: 0, offerSel: -1 };
var PREF = [null,"北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知","三重","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"];
var SAVE_KEY = "ekidenbu3_solo_slot";
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function gradeSpan(v) { var g = hyokaOf(v); if (!g) return '<span class="gr g-none">－</span>'; return '<span class="gr g-' + g + '">' + g + "</span>"; }
function bar(v, cap, max) { max = max || 500; return '<span class="bar"><i class="cap" style="width:' + Math.min(100, cap / max * 100) + '%"></i><i style="width:' + Math.max(0, Math.min(100, v / max * 100)) + '%"></i></span>'; }
function condVal(b) { return (100 - b[21] - b[23]) / 2 - b[22] + 5; }
function condBar(b) { var v = Math.max(0, Math.min(100, condVal(b))); var col = v > 60 ? "#2e8b57" : v > 35 ? "#d4a017" : "#c0392b"; return '<span class="bar"><i style="width:' + v + "%;background:" + col + '"></i></span> ' + Math.round(v); }
function kegaSpan(b) { var k = kegaaru[Math.max(0, Math.min(7, Math.floor(b[18] / 30)))]; return '<span style="font-weight:bold;color:#' + ("000000" + kegairo[Math.max(0, Math.min(7, Math.floor(b[18] / 30)))].toString(16)).slice(-6) + '">' + k + "</span>"; }
function dateStr() { return yearStr(G.year) + hidukeire(G.day); }
function pbStr(b, d) { var ix = PB_IDX[d]; var t = b[ix[0]]; if (d === "half") return t >= 35999 ? "--" : roadire(t); return t >= 599999 ? "--" : trackire(t); }
function edDists() { return { chu: ["800", "1500", "3000"], kou: ["800", "1500", "3000", "5000"], dai: ["800", "1500", "3000", "5000", "10000", "half"], sha: ["800", "1500", "3000", "5000", "10000", "half"] }[G.ed]; }
function allDists() { // 中学・高校は10000m・ハーフを表示しない（出場しない種目）
  return G.ed === "chu" ? ["800", "1500", "3000"] : G.ed === "kou" ? ["800", "1500", "3000", "5000"] : ["800", "1500", "3000", "5000", "10000", "half"];
}
function me() { return G.buin[G.P]; }
function rebName(r) { return menurot[r]; }

// ---------------- 保存 ----------------
function packSave() { return { ver: 11, G: G, uidSeq: uidSeq, at: new Date().toLocaleString("ja-JP") }; }
function saveSlot(n) {
  if (UI.scr !== "game") return false;
  try { localStorage.setItem(SAVE_KEY + n, JSON.stringify(packSave())); return true; } catch (e) { alert("保存できませんでした：" + e); return false; }
}
function slotInfo(n) {
  try { var s = localStorage.getItem(SAVE_KEY + n); if (!s) return null; var d = JSON.parse(s); var b = d.G.buin[d.G.P]; return d.at + "　" + ED[d.G.ed].name + " " + ED[d.G.ed].gradeLabel(b[7]) + "　" + b[1] + " " + b[2] + "（" + d.G.teamName + "）"; } catch (e) { return null; }
}
function loadSlot(n) {
  var s = null;
  try { s = localStorage.getItem(SAVE_KEY + n); } catch (e) { return; }
  if (!s) return;
  try {
    var d = JSON.parse(s); G = d.G; uidSeq = d.uidSeq || 1000; EK = null;
    if (G.ver == null || G.ver < 11) migrateSave(G); else refreshWorldEvents();
    ensureGrowAll();
    UI.scr = "game"; UI.tab = "main"; UI.race = null; UI.msgs = ["ロードしました（" + d.at + "）"]; render();
  } catch (e) { alert("ロードできませんでした：" + e); }
}
function autosave() {
  // レース中は会場へ入る直前（大会の朝）のデータを残す。卒業確認・引退後も保存する。
  if (UI.scr !== "game" || UI.race) return;
  try { localStorage.setItem(SAVE_KEY + "auto", JSON.stringify(packSave())); } catch (e) { }
}
function hasSlot(n) { return !!slotInfo(n); }
function continueFrom() {
  if (hasSlot("auto")) loadSlot("auto");
  else go("load");
}

// ---------------- 描画のメイン ----------------
function render() {
  var h = "";
  if (UI.scr === "title") h = viewTitle();
  else if (UI.scr === "new") h = viewNew();
  else if (UI.scr === "load") h = viewLoad();
  else if (UI.scr === "game") h = viewGame();
  $("app").innerHTML = h;
  window.scrollTo && UI.scrollTop && window.scrollTo(0, 0); UI.scrollTop = false;
}
function go(scr) { UI.scr = scr; UI.scrollTop = true; render(); }
function viewTitle() {
  return '<header><span class="ttl">駅伝部ゲーム3　ひとり立ち編</span><span class="sub">中学生編 → 高校生編 → 大学編 → 社会人編</span></header><div class="wrap">' +
    '<div class="card center"><p class="big">駅伝部ゲーム3　ひとり立ち編</p><p>原作「駅伝部ゲーム3 ver.1.00」の練習・レース計算式をそのまま使い、<br>自分ひとりの選手として 中学 → 高校 → 大学 → 社会人 の陸上人生を走るゲームです。</p>' +
    '<p><button class="b" onclick="continueFrom()">続きから</button> <button class="b" onclick="go(\'new\')">はじめから</button> <button class="b sec" onclick="go(\'load\')">セーブを選ぶ</button></p></div>' +
    '<div class="card"><h3>あそびかた</h3><ul class="small" style="line-height:1.7">' +
    '<li>毎日の練習メニュー（ローテ／スピ・スタ・精神 1〜4／休養日）を選んで「1日すすめる」。自分以外の部員は、監督が各自の能力に合った強度の練習をつけます。</li>' +
    '<li>1〜4 の数字が大きいほど練習の目標値が高く、能力が高い人ほど伸びます（原作と同じ）。疲労がたまると調子が落ち、ケガもしやすくなります。</li>' +
    '<li>記録会（800m〜ハーフ）、個人戦（中学は地区総体→県総体・県通信・全中、高校は県総体・地区・IH など）、クロカン・ハーフ、駅伝に出場します。駅伝のオーダーは監督が決めますが、選ばれたら自分の区間を変えられます。</li>' +
    '<li>中学生編・高校生編はチームメイト10人、大学編・社会人編は原作と同じ24人体制です。</li>' +
    '<li>進行（練習・大会後・編の移行）のたびにブラウザへ自動セーブされます。タイトルの「続きから」で最新のオートセーブを再開できます。手動セーブは3スロットあります。</li></ul></div></div>';
}
function viewNew() {
  return '<header><span class="ttl">はじめから</span></header><div class="wrap"><div class="card">' +
    '<p>姓 <input type="text" id="nsei" value="走井" size="8"> 名 <input type="text" id="nmei" value="一人" size="8"></p>' +
    '<p>中学校名 <input type="text" id="nschool" value="桜ヶ丘中" size="12"></p>' +
    '<p>都道府県 <select id="npref">' + PREFDATA.slice(1).map(function (p, k) { return '<option value="' + (k + 1) + '"' + (k + 1 === 13 ? " selected" : "") + ">" + p.n + "</option>"; }).join("") + "</select></p>" +
    '<p class="small">県総体・県通信・県駅伝などで対戦する選手は、選んだ都道府県の実際のレベル（2025年の記録）に合わせたタイムで走ります。中学は6月上旬の地区総体（800m・1500mは一発決勝）で各種目6位以内になると県総体に進めます。強い県ほど予選を突破するのも大変です。チームメイトの名前・能力はランダムです。</p>' +
    '<button class="b" onclick="startNew()">入部する</button> <button class="b sec" onclick="go(\'title\')">戻る</button></div></div>';
}
function startNew() {
  var sei = $("nsei").value.trim() || "走井", mei = $("nmei").value.trim() || "一人", sc = $("nschool").value.trim() || "桜ヶ丘中";
  var pid = +$("npref").value || 13;
  newGame(sei, mei, sc, pid);
  UI.scr = "game"; UI.tab = "main"; UI.race = null;
  UI.msgs = [prefName(pid) + "の " + sc + " 陸上部（駅伝部）に入部しました！　中学生編スタート", "入学した中学は「" + chuTierBlurb(G.chuTier) + "」です。"];
  autosave();
  render();
}
function viewLoad() {
  var h = '<header><span class="ttl">セーブを選ぶ</span></header><div class="wrap"><div class="card">';
  ["1", "2", "3", "auto"].forEach(function (n) {
    var i = slotInfo(n);
    h += "<p>" + (n === "auto" ? "オート" : "スロット" + n) + "：" + (i ? esc(i) + ' <button class="b" onclick="loadSlot(\'' + n + '\')">ロード</button>' : '<span class="small">（なし）</span>') + "</p>";
  });
  return h + '<button class="b sec" onclick="go(\'title\')">戻る</button></div></div>';
}

// ---------------- ゲーム画面 ----------------
function headerHtml() {
  var b = me(), nx = nextEvent();
  return '<header><span class="ttl">' + esc(G.teamName) + "</span><span>" + prefName(G.prefId) + "　" + ED[G.ed].name + "　" + ED[G.ed].gradeLabel(b[7]) + "</span><span>" + dateStr() + "</span>" +
    (nx ? '<span class="sub">次：' + esc(eventLabel(nx.ev)) + "（" + (nx.daysTo === 0 ? "今日" : "あと" + nx.daysTo + "日") + "）</span>" : "") + "</header>";
}
function viewGame() {
  if (G.ended) return viewEnding();
  if (G.pendingEdition) return headerHtml() + viewGraduate();
  if (UI.race) return headerHtml() + viewRace();
  var tabs = [["main", "練習"], ["team", "部員"], ["sched", "スケジュール"], ["rec", "記録"], ["set", "設定"], ["save", "セーブ"]];
  if (G.ed === "dai") tabs.splice(4, 0, ["pts", "pt一覧"]);
  var nav = "<nav>" + tabs.map(function (t) { return '<button class="' + (UI.tab === t[0] ? "on" : "") + '" onclick="UI.tab=\'' + t[0] + '\';render()">' + t[1] + "</button>"; }).join("") + "</nav>";
  var body = "";
  switch (UI.tab) {
    case "main": body = viewMain(); break;
    case "team": body = viewTeam(); break;
    case "sched": body = viewSched(); break;
    case "rec": body = viewRec(); break;
    case "pts": body = viewPts(); break;
    case "set": body = viewSet(); break;
    case "save": body = viewSave(); break;
  }
  return headerHtml() + nav + '<div class="wrap">' + msgHtml() + body + "</div>";
}
function msgHtml() {
  if (!UI.msgs.length) return "";
  var h = '<div class="msg">' + UI.msgs.map(esc).join("<br>") + ' <button class="b sec" style="float:right" onclick="UI.msgs=[];render()">OK</button><div style="clear:both"></div></div>';
  return h;
}
function playerCard(i) {
  var b = G.buin[i];
  var sc = seichouName(b);
  var h = '<div class="big">' + esc(b[1] + " " + b[2]) + ' <span class="small">' + ED[G.ed].gradeLabel(Math.min(b[7], ED[G.ed].years)) + "　" + Math.round(b[4]) + "cm " + Math.round(b[5]) + "kg　" + PREF[b[6]] + "出身　性格：" + SEIKAKU[b[24]] + (sc ? "　体の成長：" + sc : "") + "</span></div>";
  h += "<table>";
  [["スピード", 11], ["スタミナ", 12], ["精神力", 13]].forEach(function (x) {
    h += "<tr><td>" + x[0] + "</td><td>" + gradeSpan(b[x[1]]) + "</td></tr>";
  });
  h += "</table>";
  h += '<div style="margin-top:6px">調子 ' + condBar(b) + "　疲労 " + Math.round(b[21]) + "　故障度 " + kegaSpan(b) + (b[18] > 119 ? '　<span class="ev">ケガ中（あと約' + b[19] + "日）</span>" : "") +
    "　上り " + Math.floor(b[25]) + "・下り " + Math.floor(b[26]) + "</div>";
  return h;
}
function viewMain() {
  var b = me(), ev = todaysEvent();
  var h = '<div class="row"><div class="col"><div class="card"><h3>自分</h3>' + playerCard(G.P);
  h += '<div style="margin-top:8px">自主練 <select onchange="me()[30]=+this.value;me()[29]=+this.value;render()">' + [1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<option value="' + k + '"' + (b[30] == k ? " selected" : "") + ">" + koremoji[k] + "</option>"; }).join("") + "</select>" +
    '　レース指示 <select onchange="me()[31]=+this.value">' + [0, 1, 2, 3].map(function (k) { return '<option value="' + k + '"' + (b[31] == k ? " selected" : "") + ">" + sijimoji[k] + "</option>"; }).join("") + "</select></div>";
  h += '<div class="small" style="margin-top:4px">ケガ中は「リハ」で回復が早まります。チームメイトは監督が、各自の能力に合った強度の練習をつけます。</div>';
  h += '<div style="margin-top:6px" class="small">自己ベスト：' + edDists().map(function (d) { return DIST_LABEL[d] + " " + pbStr(b, d); }).join("　") + "</div>";
  h += "</div></div>";
  // 練習
  h += '<div class="col"><div class="card"><h3>' + (ev ? "今日は大会" : "今日の練習") + "</h3>";
  if (ev) {
    h += '<p class="ev big">' + esc(eventLabel(ev)) + "</p>";
    h += '<button class="b" onclick="startRace()">会場へ</button>';
  } else {
    var sel = UI.menu || { type: "rote" };
    var nextRote = G.kihon[G.kihon[25] + 25];
    h += "<div>";
    h += '<button class="b ' + (sel.type === "rote" ? "sel" : "") + '" onclick="UI.menu={type:\'rote\'};render()">ローテ（次：' + rebName(nextRote) + "）</button>";
    h += '<button class="b warn ' + (sel.type === "rest" ? "sel" : "") + '" onclick="UI.menu={type:\'rest\'};render()">休養日</button></div>';
    for (var s = 0; s < 3; s++) {
      h += "<div>";
      for (var l = 1; l <= 8; l++) { var r = s * 8 + l; h += '<button class="b m ' + (sel.type === "menu" && sel.reb === r ? "sel" : "") + '" onclick="UI.menu={type:\'menu\',reb:' + r + '};render()">' + rebName(r) + "</button>"; }
      h += "</div>";
    }
    h += '<div class="small">選択中：' + (sel.type === "rote" ? "ローテ（設定のローテ順に自動）" : sel.type === "rest" ? "休養日（疲労回復・ケガ回復）" : rebName(sel.reb) + (EXTRA_FATIGUE[sel.reb] ? "（追加の疲労あり）" : "")) + "</div>";
    h += '<div style="margin-top:8px"><button class="b" onclick="advance(1)">1日すすめる</button><button class="b" onclick="advance(7)">7日すすめる</button><button class="b sec" onclick="advance(99)">次の大会まで</button></div>';
  }
  h += "</div>";
  h += '<div class="card"><h3>これからの予定</h3><table>' + upcoming(6).map(function (u) {
    return "<tr><td>" + (u.ev.kind === "ny" ? "4月1日" : hidukeire(u.ev.day)) + "</td><td>" + (u.ev.kind === "ny" ? "新年度" : esc(eventLabel(u.ev)) + (u.ev.kind === "kiroku" || u.ev.kind === "road" ? (isEntered(u.ev) ? "" : "（欠場）") : "")) + '</td><td class="n">' + (u.daysTo === 0 ? "今日" : "あと" + u.daysTo + "日") + "</td></tr>";
  }).join("") + "</table></div>";
  h += '<div class="card"><h3>部の出来事</h3><div class="log">' + (G.log.length ? G.log.slice(-30).reverse().map(esc).join("<br>") : "（特になし）") + "</div></div>";
  h += "</div></div>";
  return h;
}
function advance(n) {
  var sel = UI.menu || { type: "rote" }, done = 0, log0 = G.log.length;
  var startInj = me()[18] > 119;
  while (done < n) {
    if (todaysEvent() || G.pendingEdition || G.ended) break;
    trainDay(sel.type === "rote" ? { type: "rote" } : { type: sel.type, reb: sel.reb });
    done++;
    if (G.nyMsg) { UI.msgs = UI.msgs.concat(G.nyMsg); G.nyMsg = null; break; }
    if (!startInj && me()[18] > 119) { UI.msgs.push("ケガをしてしまった…（故障度 " + kegaaru[Math.min(7, Math.floor(me()[18] / 30))] + "、あと約" + me()[19] + "日）"); break; }
  }
  if (G.log.length > 200) G.log = G.log.slice(-100);
  autosave();
  render();
}

// ---------------- 部員 ----------------
function viewTeam() {
  var h = '<div class="card"><h3>部員一覧（' + G.N + "人）</h3><div class=\"scroll\"><table><tr><th>名前</th><th>学年</th><th>スピ</th><th>スタ</th><th>精神</th><th>調子</th><th>故障</th>";
  var ds = edDists(); ds.forEach(function (d) { h += "<th>" + DIST_LABEL[d] + "</th>"; });
  h += "<th>駅伝</th></tr>";
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i];
    h += '<tr class="' + (i === G.P ? "me" : "") + '" style="cursor:pointer" onclick="UI.memSel=' + i + ';render()"><td>' + esc(b[1] + " " + b[2]) + "</td><td>" + ED[G.ed].gradeLabel(b[7]) + "</td>" +
      [11, 12, 13].map(function (k) { return "<td>" + gradeSpan(b[k]) + "</td>"; }).join("") +
      '<td class="n">' + Math.round(condVal(b)) + "</td><td>" + kegaSpan(b) + (b[18] > 119 ? "(" + b[19] + ")" : "") + "</td>" +
      ds.map(function (d) { return "<td>" + pbStr(b, d) + "</td>"; }).join("") + '<td class="n">' + b[51] + "回</td></tr>";
  }
  h += "</table></div></div>";
  if (UI.memSel && G.buin[UI.memSel]) {
    var b2 = G.buin[UI.memSel];
    h += '<div class="card"><h3>部員データ</h3>' + playerCard(UI.memSel) +
      '<p class="small">駅伝出場 ' + b2[51] + "回（計 " + b2[52] + "km）　区間賞 " + b2[54] + "回　貢献度 " + b2[53] + "</p>" +
      '<p class="small">自己ベスト：' + allDists().map(function (d) { return DIST_LABEL[d] + " " + pbStr(b2, d); }).join("　") + "</p></div>";
  }
  return h;
}
// ---------------- スケジュール ----------------
function viewSched() {
  var h = '<div class="card"><h3>' + ED[G.ed].name + "　今年度の日程</h3><p class=\"small\">記録会・クロカン" + (G.ed === "chu" || G.ed === "kou" ? "" : "/ハーフ") + "は出場する／しないを選べます（自分のみ）。予選会のある大会は出場権が必要です。</p><table><tr><th>日付</th><th>大会</th><th>状態</th></tr>";
  var cur = dayOrd(G.day);
  G.sched.forEach(function (e) {
    if (e.world && !e.active) return; // 開催年でない世界陸上・五輪は出さない
    var past = dayOrd(e.day) < cur || G.entries["done" + e.id];
    var st = past ? (G.entries["done" + e.id] ? "済" : "-") : (!eventAvailable(e) ? (e.world && e.kind === "meet" && !worldAnnounced(e.key) ? "代表選考中" : e.world ? "代表ではありません" : e.entryStd ? "申込資格記録に届きません" : MEET[e.key] && MEET[e.key].grade && me()[7] !== MEET[e.key].grade ? "対象外（" + (MEET[e.key].grade === 3 ? "中3" : "高1") + "のみ）" : MEET[e.key] && MEET[e.key].sel ? "県代表に選ばれていません" : "出場権なし") : "");
    if (e.world && e.kind === "meet" && past && !G.entries["done" + e.id]) st = worldDistsOf(e.key).length ? "-" : "代表ではありません";
    var tog = "";
    if (!past && (e.kind === "kiroku" || e.kind === "road")) tog = '<button class="b ' + (isEntered(e) ? "" : "sec") + '" onclick="toggleEnt(' + e.id + ')">' + (isEntered(e) ? "出場" : "欠場") + "</button>";
    h += '<tr style="' + (past ? "color:#999" : "") + '"><td>' + hidukeire(e.day) + "</td><td>" + esc(eventLabel(e)) + "</td><td>" + st + tog + "</td></tr>";
  });
  return h + "</table></div>" + natRulesCard();
}
// 全国大会（ジュニアオリンピック・国体）の選考ルールの説明（日程画面）
function natRulesCard() {
  var L = [];
  if (G.ed === "chu") {
    L.push("<b>ジュニアオリンピック（10/24）</b>：その年の4月1日からの最高記録が、県内の同学年3位相当以内で県代表（1年1500m・2年1500m・3年3000m）。");
    L.push("<b>国体 少年B 3000m（10/3）</b>：中3だけ。<b>9/9の国体県予選（少年B 3000m）で優勝</b>すると県代表。県予選は県内の中3と高1が一緒に走るタイムレース決勝。");
  } else if (G.ed === "kou") {
    L.push("<b>国体 少年B 3000m（10/4）</b>：高1だけ。<b>9/9の国体県予選（少年B 3000m）で優勝</b>すると県代表（県内の中3と高1が一緒に走ります）。");
    L.push("<b>国体 少年A 5000m（10/3）</b>：高2・高3。<b>県高校総体の5000mで優勝</b>するか、その年の4月1日からの5000m最高記録が県内の高校生で1位相当（県内トップの記録）なら県代表。");
  } else if (G.ed === "dai") L.push("<b>国体 成年 5000m（10/3）</b>：その年の4月1日からの5000m最高記録が14分05秒00以内で県代表。");
  if (!L.length) return "";
  return '<div class="card"><h3>全国大会の選考</h3><p class="small">' + L.join("<br>") + "<br>県代表に選ばれたら、出場するかどうかは大会の日に選べます。</p></div>";
}
function toggleEnt(id) { var k = "ent" + id; G.entries[k] = G.entries[k] === false ? true : false; render(); }

// ---------------- 記録 ----------------
function viewRec() {
  var tabs = [["pb", "自己記録"], ["hist", "大会履歴"], ["reki", "歴代記録"], ["kukan", "区間記録"], ["world", "世界大会"], ["career", "経歴"]];
  var h = '<div class="tabs2">' + tabs.map(function (t) { return '<button class="b ' + (UI.recTab === t[0] ? "" : "sec") + '" onclick="UI.recTab=\'' + t[0] + '\';render()">' + t[1] + "</button>"; }).join("") + "</div>";
  var b = me();
  if (UI.recTab === "pb") {
    h += '<div class="card"><h3>自己記録</h3><table>' + allDists().map(function (d) {
      var ix = PB_IDX[d], dt = b[ix[1]];
      return "<tr><td>" + DIST_LABEL[d] + "</td><td>" + pbStr(b, d) + '</td><td class="small">' + (dt ? yearStr(Math.floor(dt / 1000)) + hidukeire(dt % 1000) : "") + "</td></tr>";
    }).join("") + "</table><p class=\"small\">駅伝出場 " + b[51] + "回（計 " + b[52] + "km）　区間賞 " + b[54] + "回</p></div>";
  } else if (UI.recTab === "hist") {
    h += '<div class="card"><h3>大会履歴（新しい順）</h3><div class="scroll"><table><tr><th>日付</th><th>学年</th><th>大会</th><th>記録</th><th></th></tr>' + G.hist.map(function (x) {
      return "<tr><td>" + yearStr(x.y) + hidukeire(x.d) + "</td><td>" + x.gr + "</td><td>" + esc(x.name) + "</td><td>" + x.t + "</td><td>" + esc(x.note) + "</td></tr>";
    }).join("") + "</table></div></div>";
  } else if (UI.recTab === "reki") {
    var eds = ED_ORDER.filter(function (e) { return G.reki[e]; });
    h += '<div class="card"><h3>部の歴代記録（各編・各種目トップ20）</h3>';
    eds.forEach(function (e) {
      var R0 = G.reki[e];
      allDists().forEach(function (d) {
        if (!R0[d] || !R0[d].length) return;
        h += "<p><b>" + ED[e].name + "　" + DIST_LABEL[d] + "</b></p><table>" + R0[d].map(function (x, k) {
          return '<tr class="' + (x.me ? "me" : "") + '"><td class="n">' + (k + 1) + "</td><td>" + esc(x.name) + "</td><td>" + fmtTime(d, x.t) + '</td><td class="small">' + yearStr(x.y) + hidukeire(x.d) + "</td></tr>";
        }).join("") + "</table>";
      });
    });
    h += "</div>";
  } else if (UI.recTab === "kukan") {
    h += '<div class="card"><h3>駅伝の区間記録（自チーム）</h3><table><tr><th>駅伝</th><th>区間</th><th>記録</th><th>選手</th><th>年</th></tr>';
    Object.keys(G.kukanRec).sort().forEach(function (k) {
      var x = G.kukanRec[k], p = k.split("_");
      if (p[0] === "team") { var key = k.slice(5); key = isNaN(+key) ? key : +key; h += "<tr><td>" + esc(ekidenSpec(key).name) + "</td><td>総合</td><td>" + ekidenire(x.t) + "</td><td>" + esc(x.team) + "</td><td>" + yearStr(x.y) + "</td></tr>"; }
      else { var sec = +p[p.length - 1]; var key2 = p.slice(0, p.length - 1).join("_"); key2 = isNaN(+key2) ? key2 : +key2; var sp = ekidenSpec(key2); h += "<tr><td>" + esc(sp.name) + "</td><td>" + (sec + 1) + "区（" + sp.secs[sec][7] + "km）</td><td>" + ekidenire(x.t) + "</td><td>" + esc(x.name) + "</td><td>" + yearStr(x.y) + "</td></tr>"; }
    });
    h += "</table></div>";
  } else if (UI.recTab === "world") {
    h += viewWorldRec();
  } else if (UI.recTab === "career") {
    h += '<div class="card"><h3>経歴</h3><table>' + G.career.map(function (c) { return "<tr><td>" + yearStr(c.year) + "</td><td>" + ED[c.ed].name + "</td><td>" + esc(c.team) + (c.ed === "chu" && G.chuTier ? "（" + chuTierBlurb(G.chuTier) + "）" : "") + "</td></tr>"; }).join("") + "</table>" +
      (G.daiHistory ? "<p>大学編 年間総合順位：" + G.daiHistory.map(function (x) { return yearStr(x.y) + " " + x.rank + "位"; }).join("、") + "</p>" : "") + "</div>";
  }
  return h;
}
function viewWorldRec() { // 世界陸上・五輪の代表選考の状況と、出場の記録
  var h = "", Y = realYear(G.year), act = worldActiveKey(Y);
  if (G.ed === "chu") return '<div class="card"><h3>世界陸上・オリンピック</h3><p class="small">高校生以上で日本選手権（6月）から代表選考の対象になります。実際の日程：世界陸上は奇数年の9月、オリンピックは2028年ロサンゼルスから4年ごとの7〜8月です。</p></div>';
  if (act) {
    var info = worldInfo(act, G.year), w = WORLD_WIN[act];
    h += '<div class="card"><h3>' + esc(info.name) + "（" + hidukeire(info.day) + "〜）の代表選考</h3>";
    h += '<p class="small">日本選手権（6月12日）の成績と参加標準記録で決まります。種目ごとに代表は最大3人。発表：' + hidukeire(WORLD_ANN[act]) + "。</p>";
    h += "<table><tr><th>種目</th><th>参加標準記録</th><th>有効期間内の自己最高</th></tr>" + WDISTS.map(function (d) {
      var wd = worldWindow(act, d, G.year), tb = windowBest(d, wd[0], wd[1]);
      return "<tr><td>" + DIST_LABEL[d] + "</td><td>" + fmtTime(d, worldStd(act, d)) + "</td><td>" + (tb < 599999 ? fmtTime(d, tb) : "--") + (tb <= worldStd(act, d) ? ' <span class="ev">突破</span>' : "") + "</td></tr>";
    }).join("") + "</table>";
    var sel = G.worldSel && G.worldSel[worldSelKey(act)];
    if (sel && sel.final) h += '<p class="ev">' + esc((sel.msgs || []).join("")) + "</p>";
    else h += '<p class="small">代表の条件（簡略）：日本選手権3位以内＋標準記録（内定）／日本選手権8位以内＋標準記録／日本選手権24位以内＋世界ランキング枠（標準記録＋' + Math.round(WORLD.tol["5000"] * 1000) / 10 + "%前後）／標準記録を突破。</p>";
    h += "</div>";
  } else h += '<div class="card"><h3>' + Y + '年</h3><p class="small">今年は世界陸上もオリンピックもありません。次は ' + (function () { for (var y = Y + 1; y < Y + 5; y++) { var k = worldActiveKey(y); if (k) return worldName(k, y); } return ""; })() + " です。</p></div>";
  var H = worldPlayerSummary();
  h += '<div class="card"><h3>世界大会の記録</h3>' + (H.length ? "<table><tr><th>大会</th><th>種目</th><th>結果</th><th>記録</th></tr>" + H.map(function (x) { return "<tr><td>" + esc(x.name) + "</td><td>" + DIST_LABEL[x.dist] + "</td><td>" + (x.final ? "決勝 " + x.rank + "位" + (x.rank <= 3 ? "（メダル）" : x.rank <= 8 ? "（入賞）" : "") : esc(x.round) + "敗退") + "</td><td>" + fmtTime(x.dist, x.t) + "</td></tr>"; }).join("") + "</table>" : '<p class="small">まだ出場していません。</p>') + "</div>";
  return h;
}
function viewPts() {
  var L = G.dai, sl = []; for (var s = 1; s <= 16; s++) sl.push(L.order[s]);
  sl.sort(function (a, b) { return L.pts[b] - L.pts[a]; });
  return '<div class="card"><h3>今年度の総合ポイント（1部16校）</h3><table>' + sl.map(function (t, k) {
    return '<tr class="' + (t === 36 ? "me" : "") + '"><td class="n">' + (k + 1) + "</td><td>" + esc(teamName36(t)) + '</td><td class="n">' + L.pts[t] + "pt</td></tr>";
  }).join("") + '</table><p class="small">原作どおり、駅伝の順位・区間賞・インカレ・クロカン・HAGONE往路復路・GPシリーズでポイントが入ります。</p></div>';
}
// ---------------- 設定（原作 設定画面 kihon[14..30] のうち自分に関係するもの） ----------------
function viewSet() {
  var K = G.kihon;
  function chk(i, label) { return '<p><label><input type="checkbox" ' + (K[i] == 1 ? "checked" : "") + ' onchange="G.kihon[' + i + ']=this.checked?1:0"> ' + label + "</label></p>"; }
  var h = '<div class="card"><h3>自動設定</h3>' +
    chk(14, "ケガ中は記録会を自動で欠場する") + chk(17, "ケガをしたら自主練を自動で「リハ」にする") + chk(18, "ケガ中は自動で休む") +
    chk(15, "ケガが治ったら自動で練習に戻す") + chk(16, "ケガが治ったら自主練を元に戻す") +
    '<p>調子バーが低い日は自動で休む：<select onchange="G.kihon[20]=+this.value">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (v) { return '<option value="' + v + '"' + (K[20] == v ? " selected" : "") + ">" + (v === 0 ? "しない" : "調子 " + (v * 12 - 73) + " 未満") + "</option>"; }).join("") + "</select></p>" +
    '<p>故障度がこれ以上なら強制的に休み：<select onchange="G.kihon[22]=+this.value">' + [3, 4, 5, 6, 7].map(function (v) { return '<option value="' + v + '"' + (K[22] == v ? " selected" : "") + ">" + kegaaru[v] + "（" + v * 30 + "〜）</option>"; }).join("") + "</select></p></div>";
  h += '<div class="card"><h3>ローテ（1〜5番目のメニュー）</h3>';
  for (var k = 26; k <= 30; k++) h += (k - 25) + '番 <select onchange="G.kihon[' + k + ']=+this.value">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(function (v) { return '<option value="' + v + '"' + (K[k] == v ? " selected" : "") + ">" + menurot[v] + "</option>"; }).join("") + "</select>　";
  h += '<p class="small">ローテは原作と同じく、追加疲労なしでメニューを順に回します。次は ' + (K[25]) + " 番目。</p></div>";
  return h;
}
function viewSave() {
  var h = '<div class="card"><h3>セーブ／ロード</h3>';
  ["1", "2", "3"].forEach(function (n) {
    var i = slotInfo(n);
    h += "<p>スロット" + n + "：" + (i ? esc(i) : '<span class="small">（なし）</span>') + ' <button class="b" onclick="if(saveSlot(\'' + n + '\')){UI.msgs=[\'スロット' + n + 'にセーブしました\'];render()}">セーブ</button>' + (i ? ' <button class="b sec" onclick="if(confirm(\'ロードしますか？\'))loadSlot(\'' + n + '\')">ロード</button>' : "") + "</p>";
  });
  var ia = slotInfo("auto");
  h += '<p class="small">オートセーブ（毎日自動）：' + (ia ? esc(ia) : "なし") + "</p>";
  h += '<p><button class="b warn" onclick="if(confirm(\'タイトルに戻りますか？（セーブしていない進行は失われます）\'))go(\'title\')">タイトルへ</button></p></div>';
  return h;
}

// =====================================================================
//  大会
// =====================================================================
function startRace() {
  var e = todaysEvent(); if (!e) return;
  UI.scrollTop = true;
  if (e.kind === "kiroku") UI.race = { e: e, stage: "pre" };
  else if (e.kind === "meet") UI.race = { e: e, stage: "pre" };
  else if (e.kind === "road") UI.race = { e: e, stage: "pre" };
  else if (e.kind === "ekiden") { ekidenSetup(e); UI.race = { e: e, stage: "order" }; UI.ekView = null; }
  render();
}
function finishRace() {
  UI.race = null; EK = null;
  afterRace();
  if (G.nyMsg) { UI.msgs = UI.msgs.concat(G.nyMsg); G.nyMsg = null; }
  autosave();
  UI.scrollTop = true; render();
}
function viewRace() {
  var r = UI.race, e = r.e;
  var h = '<div class="wrap">';
  if (e.kind === "kiroku") h += raceKiroku(r);
  else if (e.kind === "meet") h += raceMeet(r);
  else if (e.kind === "road") h += raceRoad(r);
  else if (e.kind === "ekiden") h += raceEkiden(r);
  return h + "</div>";
}
function shijiSel() {
  return 'レース指示 <select onchange="me()[31]=+this.value">' + [0, 1, 2, 3].map(function (k) { return '<option value="' + k + '"' + (me()[31] == k ? " selected" : "") + ">" + sijimoji[k] + "</option>"; }).join("") + "</select>";
}
// 記録会（1日に1〜2種目。2種目に出る場合、1種目目の疲労が2種目目に残る）
function kdPick(r) { // 今日の自分の出場種目（初期値は全種目）
  if (!r.pick) r.pick = kirokuDists(r.e).slice();
  return r.pick;
}
function toggleKd(d) {
  var p = kdPick(UI.race), k = p.indexOf(d);
  if (k >= 0) p.splice(k, 1); else p.push(d);
  render();
}
function kirokuGo(enter) {
  var r = UI.race, pick = enter ? kdPick(r).slice() : [];
  G.entries["ent" + r.e.id] = enter && pick.length > 0;
  if (enter && pick.length) G.entries["kd" + r.e.id] = pick;
  r.res = runKirokukai(r.e, pick); r.stage = "res"; render();
}
function raceKiroku(r) {
  var e = r.e, b = me(), dl = kirokuDists(e);
  if (r.stage === "pre") {
    var pick = kdPick(r);
    var h = '<div class="card"><h3>記録会　' + dl.map(function (d) { return DIST_LABEL[d]; }).join("＋") + "</h3>" + playerCard(G.P);
    if (dl.length > 1) {
      h += "<p>この日は2種目あります。出場する種目を選べます。</p>";
      dl.forEach(function (d) { h += '<p><label><input type="checkbox" ' + (pick.indexOf(d) >= 0 ? "checked " : "") + 'onchange="toggleKd(\'' + d + '\')"> ' + DIST_LABEL[d] + '　<span class="small">自己ベスト ' + pbStr(b, d) + "</span></label></p>"; });
      if (pick.length > 1) h += '<p class="small">両方に出ると、1種目目の疲労が2種目目に残ります。</p>';
    } else h += "<p>自己ベスト：" + pbStr(b, dl[0]) + "</p>";
    h += "<p>" + shijiSel() + "</p>" + (b[18] > 119 ? '<p class="ev">ケガ中です。無理をするとケガが悪化することがあります。</p>' : "") +
      '<button class="b" onclick="kirokuGo(true)">出場する</button>' +
      '<button class="b sec" onclick="kirokuGo(false)">見学（欠場）</button></div>';
    return h;
  }
  var res = r.res, evs = res.events || [res], h2 = "";
  evs.forEach(function (ev, k) {
    var rows = UI.kiroSort ? ev.sorted : ev.rows;
    h2 += '<div class="card"><h3>' + esc(ev.title || res.title) + ' 結果</h3>' + (k === 0 ? '<button class="b sec" onclick="UI.kiroSort=1-UI.kiroSort;render()">' + (UI.kiroSort ? "部員順にする" : "記録順にする") + "</button>" : "") + "<table><tr><th>順</th><th>名前</th><th>学年</th><th>記録</th><th></th></tr>";
    rows.forEach(function (x) { h2 += '<tr class="' + (x.me ? "me" : "") + '"><td class="n">' + x.rank + "</td><td>" + esc(x.name) + "</td><td>" + x.gr + "</td><td>" + x.s + "</td><td>" + (x.pb ? '<span class="ev">自己新</span>' : "") + "</td></tr>"; });
    h2 += "</table>" + (k === evs.length - 1 ? '<p><button class="b" onclick="finishRace()">練習にもどる</button></p>' : "") + "</div>";
  });
  return h2;
}
// 個人戦（800/1500など予選のある種目は 予選 → 決勝 を1ラウンドずつ、レース指示を選んで走る）
function meetEnter(d) { // d: 種目 または 種目の配列（最大 maxEv）
  var r = UI.race; r.M = meetStart(r.e, d); r.stage = "round"; UI.meetTab = 0; UI.meetOther = 0;
  meetPrepRound(r.M.D[r.M.playerDist]); render();
}
function meetToggle(d) { // 2種目まで出られる大会で、出る種目を選ぶ／外す
  var r = UI.race, mx = meetMaxEv(MEET[r.e.key]); r.sel = r.sel || [];
  var k = r.sel.indexOf(d);
  if (k >= 0) r.sel.splice(k, 1); else { r.sel = r.sel.filter(function (x) { return dBase(x) !== dBase(d); }); if (r.sel.length < mx) r.sel.push(d); } // 1500m と1年1500mは同時に選べない
  render();
}
function meetEnterSel() { var r = UI.race; if (r.sel && r.sel.length) meetEnter(r.sel.slice()); }
function meetSkip() { var r = UI.race; r.M = meetStart(r.e, null); r.res = meetFinish(r.M); r.stage = "res"; UI.meetTab = 0; render(); }
function meetPlayerContinues(D) { return !D.done && D.alive.some(function (en) { return en.me; }); }
// 日本選手権・世界陸上・五輪の「大会前」の説明（予想タイムは出さない）
function jncPreText(e) {
  var m = MEET[e.key], h = '<p class="small">6月の日本選手権は、世界陸上・オリンピックの代表選考会を兼ねています。' + (m.entryStd ? "出場には申込資格記録（2026年 第110回の男子）が必要です：" + m.dists.map(function (d) { return DIST_LABEL[d] + " " + fmtTime(d, JNC_STD[d]); }).join("　") + "。" : "") + "</p>";
  return h;
}
function worldPreText(e) {
  var sel = worldSelOf(e.key);
  return '<p>日本代表として出場します。相手は、実際の世界陸上2025東京・パリ五輪2024の各ラウンドの記録をもとにした世界のトップ選手です。</p>' +
    '<p class="small">' + esc((sel.msgs || []).join("")) + "</p>";
}
function meetGo() {
  var r = UI.race, D = r.M.D[r.M.playerDist];
  r.rres = meetPlayerRound(r.M); r.rname = r.rres.name; r.stage = "rres"; render();
}
function meetShowResult() {
  var r = UI.race; r.res = meetFinish(r.M); r.stage = "res";
  UI.meetTab = 0; r.res.events.forEach(function (ev, k) { if (UI.meetTab === 0 && ev.rows.some(function (x) { return x.me; })) UI.meetTab = k; });
}
function meetAfter() {
  var r = UI.race, D = r.M.D[r.M.playerDist];
  var evDone = !meetPlayerContinues(D);
  if (!evDone) { meetPrepRound(D); r.stage = "round"; }
  else if (meetAdvance(r.M)) r.stage = "round"; // 次の種目へ（疲労は持ち越し）
  else meetShowResult();
  UI.scrollTop = true; render();
}
function meetSetShiji(v) { me()[31] = +v; setShiji(); render(); }
function meetShijiSel() {
  return 'レース指示 <select onchange="meetSetShiji(this.value)">' + [0, 1, 2, 3].map(function (k) { return '<option value="' + k + '"' + (me()[31] == k ? " selected" : "") + ">" + sijimoji[k] + "</option>"; }).join("") + "</select>";
}
function heatTable(hd, dist, showSeed) {
  var h = "<table><tr><th>" + (showSeed ? "" : "着") + "</th><th>チーム</th><th>選手</th>" + (showSeed ? "" : "<th>記録</th>") + (showSeed ? "" : "<th></th>") + "</tr>";
  hd.forEach(function (x, k) {
    h += '<tr class="' + (x.me ? "me" : x.i ? "ours" : "") + '"><td class="n">' + (showSeed ? "" : x.rank) + "</td><td>" + esc(x.team) + "</td><td>" + esc(x.who || "") + "</td>" + (showSeed ? "" : "<td>" + x.s + "</td>") +
      (showSeed ? "" : "<td>" + (x.adv === "auto" ? '<span class="ev">Q</span>' : x.adv === "q" ? '<span class="ev">q</span>' : x.adv === "rep" ? '<span class="small">R</span>' : "") + "</td>") + "</tr>";
  });
  return h + "</table>";
}
function roundsHtml(rounds, dist) {
  var h = "";
  rounds.forEach(function (rd) {
    h += "<details" + (rd.heat ? "" : "") + '><summary><b>' + rd.name + (rd.heat ? "（各組 上位着順 Q ＋ 全体タイム順 q で" + (rd.nextName || "決勝") + "へ" + (rd.repName ? "。それ以外は" + rd.repName : "") + "）" : "") + "</b></summary>";
    rd.heats.forEach(function (hd) { h += (rd.heat || rd.tr ? "<p class=\"small\">第" + hd.no + "組</p>" : "") + heatTable(hd.rows, dist, false); });
    h += "</details>";
  });
  return h;
}
function raceMeet(r) {
  var e = r.e, m = MEET[e.key], b = me();
  if (r.stage === "pre") {
    var mx = meetMaxEv(m); r.sel = (r.sel || []).filter(function (d) { return meetPlayerCanEnter(e, d); });
    var h = '<div class="card"><h3>' + esc(m.name) + "</h3>" + (m.world ? worldPreText(e) : m.jnc ? jncPreText(e) : "") + (m.world ? "<p>出場する種目を選んでください（日本代表に選ばれた種目。個人種目は<b>1人" + mx + "種目まで</b>）。実際の方式で、予選→" + (e.key === "oly" ? "（敗者復活戦）→" : "") + "準決勝→決勝（種目により一部のラウンドなし）と進み、ラウンドごとにレース指示を決められます。</p>" : (m.nat ? "<p>出場する種目を選んでください（各都道府県の代表が出る全国大会。個人種目は1人1種目）。部員は各種目2人まで、監督が選びます。</p>" : "<p>出場する種目を選んでください（各校1種目3人まで。" + (mx > 1 ? "個人種目は<b>1人" + mx + "種目まで</b>（リレーを除く）。" : "個人種目は1人1種目。") + "残りの枠は監督が決めます）。" + (m.heats ? (m.tr ? "800mは予選 → 決勝で、ラウンドごとにレース指示を決められます。" : "800m・1500mは予選 → 決勝で、ラウンドごとにレース指示を決められます。") : (!m.orig && (m.dists.indexOf("800") >= 0 || m.dists.indexOf("1500") >= 0) ? "800m・1500mは一発決勝で、スタート前にレース指示を決められます。" : "")) + "</p>"));
    if (mx > 1) h += '<p class="small">' + (m.world ? "2種目に出る場合は短い種目から順に走ります。種目の間は2日あきますが、疲労の一部は残ります。" : "2種目に出る場合は短い種目から順に走ります。1種目目の疲労・調子はそのまま2種目目に残ります（休みなし）。") + "</p>";
    if (m.prefLevel) h += '<p class="small">対戦相手は ' + esc(prefName(G.prefId)) + (m.district ? " の地区大会の想定タイムです（県の上位選手のうち、この地区に入る人たち）。" : " の実際のレベルに合わせたタイムです。") + "</p>";
    if (m.qualTop && m.next) h += '<p class="small">各種目 ' + m.qualTop + "位以内で " + esc(MEET[m.next].name) + " の出場権を得ます（種目ごと）。</p>";
    if (m.needQual && m === MEET.chu_ken) h += '<p class="small">地区総体で出場権を得た種目のみ出走できます。出場できなくても、7月の県通信陸上は全員が出場できます。</p>';
    if (m.dists.some(function (d) { return dGrade(d) && !m.sel; })) h += '<p class="small">1年1500m は1年生だけの種目で、全中の出場権には関係しません（全中に1年1500mはありません）。1500m と1年1500m の両方には出られません。</p>';
    if (m.tr) h += '<p class="small">' + m.tr.filter(function (d) { return !(dGrade(d) && G.ed === "chu" && dGrade(d) !== b[7]); }).map(function (d) { return DIST_LABEL[d]; }).join("・") + "は<b>タイムレース決勝</b>（予選なし。何組かに分けて走り、全体のタイム順で順位が決まります。指示は1回）。</p>";
    if (m.sel === "jo") h += '<p class="small">各都道府県の代表が集まる全国大会です。県代表は、その年の4月1日からの最高記録が、県内の同学年3位相当以内の選手が選ばれます。自分の学年の種目だけ出られます。</p>';
    if (m.sel === "kokutaiA") h += '<p class="small">県代表に選ばれました（県高校総体の5000mで優勝、または、その年の4月1日からの5000m最高記録が県内の高校生で1位相当。高校2年生以上）。出場するかどうかは選べます。</p>';
    if (m.sel === "kokutaiB") h += '<p class="small">国体県予選（少年B 3000m）で優勝して県代表に選ばれました。全国の中3・高1の代表が走ります。出場するかどうかは選べます。</p>';
    if (m.kyosen) h += '<p class="small">国民スポーツ大会 少年B 3000m の県予選です。県内の中学3年と高校1年が一緒に走り、<b>優勝すると県代表</b>になって国体（10月）に出られます（出場するかどうかは国体の日に選べます）。対戦相手は ' + esc(prefName(G.prefId)) + ' の中3・高1の実際のレベルに合わせたタイムです。</p>';
    if (m.sel === "kokutaiN") h += '<p class="small">県代表に選ばれました（その年の4月1日からの5000m最高記録が14分05秒00以内）。出場するかどうかは選べます。</p>';
    if (m.qualTime) {
      h += '<p class="small">全中標準記録（2026年男子）：' + m.dists.filter(function (d) { return m.qualTime[d]; }).map(function (d) { return DIST_LABEL[d] + " " + fmtTime(d, m.qualTime[d]); }).join("　") + "　（この記録以内で全中出場。全中は1人1種目）</p>";
    }
    var any = false;
    m.dists.forEach(function (d) {
      if (dGrade(d) && G.ed === "chu" && dGrade(d) !== b[7]) return; // 自分の学年の種目だけ見せる
      var ok = meetPlayerCanEnter(e, d);
      if (ok) any = true;
      var on = r.sel.indexOf(d) >= 0, full = !on && r.sel.length >= mx;
      var btn;
      if (!ok) btn = '<span class="small">（' + (m.world ? "代表ではありません" : m.entryStd ? "申込資格記録に届きません" : m.needQual ? "出場権なし" : "出場不可") + "）</span>";
      else if (mx <= 1) btn = '<button class="b" onclick="meetEnter(\'' + d + '\')">この種目に出る</button>';
      else if (on) btn = '<button class="b sec" onclick="meetToggle(\'' + d + '\')">✓選択中（取消）</button>';
      else btn = '<button class="b sec"' + (full ? " disabled" : "") + " onclick=\"meetToggle('" + d + '\')">この種目に出る</button>';
      h += "<p>" + DIST_LABEL[d] + "　自己ベスト " + pbStr(b, d) + " " + btn + "</p>";
    });
    if (!any) h += '<p class="small">今回は出場できません。応援にまわります。</p>';
    if (mx > 1 && any) h += '<p><button class="b"' + (r.sel.length ? "" : " disabled") + ' onclick="meetEnterSel()">エントリーを確定して出場（' + (r.sel.length ? r.sel.map(function (d) { return DIST_LABEL[d]; }).join("＋") : "種目を選んでください") + "）</button></p>";
    return h + '<button class="b sec" onclick="meetSkip()">出場しない（応援）</button></div>';
  }
  if (r.stage === "round") {
    var D = r.M.D[r.M.playerDist], hs = D.prep.heats, mine = null, hn = 0;
    hs.forEach(function (hd, k) { if (hd.some(function (en) { return en.me; })) { mine = hd; hn = k + 1; } });
    setShiji();
    var heat = isHeatRound(D), rn = roundName(D);
    var evNo = r.M.playerDists.indexOf(D.dist) + 1, evTot = r.M.playerDists.length;
    var h3 = '<div class="card"><h3>' + esc(m.name) + "　" + DIST_LABEL[D.dist] + (D.cfg ? "　" + rn : "") + (evTot > 1 ? "　（" + evNo + "種目目／全" + evTot + "種目）" : "") + "</h3>" + playerCard(G.P);
    var spec = roundSpec(D);
    if (heat) h3 += '<p class="small">' + esc(rn) + " " + hs.length + "組（" + (spec.toRep ? "各組" + spec.auto + "着が" + D.plan[D.stage + 2].name + "へ。それ以外は" + D.plan[D.stage + 1].name + "戦へ" : "各組" + spec.auto + "着＋タイム上位で計" + spec.total + "人が" + D.plan[D.stage + 1].name + "へ") + "）。あなたは 第" + hn + "組。</p>";
    else if (spec.tr) h3 += '<p class="small">タイムレース決勝（' + D.alive.length + "人・" + hs.length + "組）。順位は全組のタイム順で決まります。あなたは 第" + hn + "組。</p>";
    else if (D.cfg) h3 += '<p class="small">決勝（' + D.alive.length + "人）。</p>";
    h3 += "<p>自己ベスト：" + pbStr(b, D.dist) + "</p>";
    h3 += (heat || D.cfg || spec.tr ? '<p class="small">' + (heat || spec.tr ? "第" + hn + "組" : "決勝") + " の出走者" + (m.world ? "（国名）" : "") + "</p>" : '<p class="small">出走者</p>');
    h3 += heatTable(mine.slice().sort(function (a, c) { return (a.seed || a.base || 0) - (c.seed || c.base || 0); }).map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, s: fmtTime(D.dist, en.seed || en.base || trackTime(G.P, D.dist, true, true)) }; }), D.dist, true);
    h3 += "<p>" + meetShijiSel() + (D.cfg ? '<span class="small">　（' + rn + "の指示。ラウンドごとに変えられます）</span>" : "") + "</p>";
    if (b[18] > 119) h3 += '<p class="ev">ケガ中です。無理をするとケガが悪化することがあります。</p>';
    return h3 + '<button class="b" onclick="meetGo()">' + (D.cfg ? rn : "レース") + "にスタート</button></div>";
  }
  if (r.stage === "rres") {
    var D2 = r.M.D[r.M.playerDist], rr = r.rres, mineH = null;
    rr.heats.forEach(function (hd) { if (hd.rows.some(function (x) { return x.me; })) mineH = hd; });
    var h4 = '<div class="card"><h3>' + esc(m.name) + "　" + DIST_LABEL[D2.dist] + (D2.cfg ? "　" + rr.name : "") + " 結果</h3>";
    var mr = mineH.rows.filter(function (x) { return x.me; })[0];
    if (rr.heat) {
      h4 += "<p>第" + mineH.no + "組 " + mr.rank + "着　" + fmtTime(D2.dist, D2.field.filter(function (x) { return x.me; })[0].t) + "　" + (mr.adv === "rep" ? '<span class="ev">' + esc(rr.repName) + "へ</span>" : mr.adv ? '<span class="ev">' + esc(rr.nextName) + "進出！</span>" : '<span class="small">' + esc(rr.name) + "敗退</span>") + "</p>";
      h4 += "<p class=\"small\">第" + mineH.no + "組</p>" + heatTable(mineH.rows.map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, s: fmtTime(D2.dist, en.t), rank: en.roundRank, adv: en.adv }; }), D2.dist, false);
      h4 += "<details><summary>他の組の結果</summary>" + rr.heats.filter(function (x) { return x !== mineH; }).map(function (hd) { return '<p class="small">第' + hd.no + "組</p>" + heatTable(hd.rows.map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, s: fmtTime(D2.dist, en.t), rank: en.roundRank, adv: en.adv }; }), D2.dist, false); }).join("") + "</details>";
    } else {
      h4 += "<p>" + (rr.tr ? "全体 " : "") + mr.rank + "位　" + fmtTime(D2.dist, D2.field.filter(function (x) { return x.me; })[0].t) + "</p>";
      if (rr.tr) h4 += "<details><summary>各組の結果（タイムレース）</summary>" + rr.heats.map(function (hd) { return '<p class="small">第' + hd.no + "組</p>" + heatTable(hd.rows.map(function (en) { return { team: en.team, who: en.who, me: en.me, i: en.i, s: fmtTime(D2.dist, en.t), rank: en.roundRank, adv: null }; }), D2.dist, false); }).join("") + "</details>";
    }
    var cont = meetPlayerContinues(D2);
    var pdl = r.M.playerDists, nxt = pdl[pdl.indexOf(D2.dist) + 1];
    return h4 + '<p><button class="b" onclick="meetAfter()">' + (cont ? roundName(D2) + "へ" : nxt ? "次の種目（" + DIST_LABEL[nxt] + "）へ" : "総合結果を見る") + "</button></p>" + (!cont && nxt ? '<p class="small">疲労: ' + Math.round(b[21]) + "（次の種目に持ち越し）</p>" : "") + "</div>";
  }
  var res = r.res, h2 = '<div class="card"><h3>' + esc(res.title) + " 結果</h3>" + (res.qualMsg ? '<p class="ev">' + esc(res.qualMsg) + "</p>" : "");
  var myEvs = {}; res.events.forEach(function (ev, k) { if (ev.rows.some(function (x) { return x.me; })) myEvs[k] = 1; });
  h2 += '<div class="tabs2">' + res.events.map(function (ev, k) { return '<button class="b ' + (UI.meetTab === k ? "" : "sec") + '" onclick="UI.meetTab=' + k + ';render()">' + DIST_LABEL[ev.dist] + (myEvs[k] ? "★" : "") + "</button>"; }).join("") + "</div>";
  var ev = res.events[UI.meetTab] || res.events[0];
  h2 += "<table><tr><th>順</th><th>チーム</th><th>選手</th><th>記録</th><th></th></tr>";
  ev.rows.forEach(function (x, k) {
    if (k >= 24 && !x.i) return;
    h2 += '<tr class="' + (x.me ? "me" : x.i ? "ours" : "") + '"><td class="n">' + x.rank + "</td><td>" + esc(x.team) + "</td><td>" + esc(x.who || "") + '</td><td>' + x.s + '</td><td class="small">' + (x.note || "") + "</td></tr>";
  });
  h2 += '</table><p class="small">上位24人＋自チームを表示（敗退者は進んだラウンドの順、同じラウンドでは記録順。一発決勝はそのまま）</p>';
  if (ev.rounds.length > 1 || ev.rounds[0] && (ev.rounds[0].heat || ev.rounds[0].tr)) h2 += roundsHtml(ev.rounds, ev.dist);
  return h2 + '<p><button class="b" onclick="finishRace()">練習にもどる</button></p></div>';
}
// クロカン・ハーフ
function raceRoad(r) {
  var e = r.e, rd = ROAD[e.key], b = me();
  if (r.stage === "pre") {
    return '<div class="card"><h3>' + esc(rd.name) + "</h3><p>" + (rd.type === "xc" ? "クロスカントリー " + rd.km + "km" : "ハーフマラソン") + "（80人出走、各チーム5人）</p>" +
      "<p>" + shijiSel() + "</p>" + (b[18] > 179 ? '<p class="ev">ケガが重く出場できません。</p>' : "") +
      '<button class="b" onclick="G.entries[\'ent' + e.id + '\']=true;UI.race.res=runRoad(UI.race.e);UI.race.stage=\'res\';render()">出場する</button>' +
      '<button class="b sec" onclick="G.entries[\'ent' + e.id + '\']=false;UI.race.res=runRoad(UI.race.e);UI.race.stage=\'res\';render()">出場しない</button></div>';
  }
  var res = r.res, h = '<div class="card"><h3>' + esc(res.title) + " 結果</h3><table><tr><th>順</th><th>チーム</th><th>選手</th><th>記録</th>" + (res.pts ? "<th>pt</th>" : "") + "</tr>";
  res.rows.forEach(function (x, k) {
    if (k >= 30 && !x.i) return;
    h += '<tr class="' + (x.me ? "me" : x.i ? "ours" : "") + '"><td class="n">' + x.rank + "</td><td>" + esc(x.team) + "</td><td>" + esc(x.who || "") + "</td><td>" + x.s + "</td>" + (res.pts ? '<td class="n">' + (x.pt || "") + "</td>" : "") + "</tr>";
  });
  return h + '</table><p class="small">上位30人＋自チームを表示</p><p><button class="b" onclick="finishRace()">練習にもどる</button></p></div>';
}
// 駅伝
function raceEkiden(r) {
  var sp = EK.spec, h = "";
  if (r.stage === "order") {
    var ps = playerSection();
    h += '<div class="card"><h3>' + esc(sp.name) + "　オーダー（監督決定）</h3><table><tr><th>区間</th><th>距離</th><th>走者</th><th>学年</th></tr>";
    sp.secs.forEach(function (sec, k) {
      var i = EK.order[k], b = G.buin[i];
      h += '<tr class="' + (i === G.P ? "me" : "") + '"><td>' + (k + 1) + "区</td><td>" + sec[7] + "km" + (sec[4] > 1 ? " 上り" : "") + (sec[5] > 1 ? " 下り" : "") + "</td><td>" + esc(nameOf(i)) + (b[18] > 119 ? '<span class="ev">(ケガ)</span>' : "") + "</td><td>" + ED[G.ed].gradeLabel(b[7]) + "</td></tr>";
    });
    h += "</table>";
    if (ps >= 0) {
      h += '<p class="ev">あなたは ' + (ps + 1) + "区 に選ばれました！</p><p>希望区間に変更：" + sp.secs.map(function (s, k) { return '<button class="b ' + (k === ps ? "sel" : "sec") + '" onclick="swapPlayerSection(' + k + ');render()">' + (k + 1) + "区</button>"; }).join("") + '</p><p class="small">入れ替えた相手はあなたの元の区間を走ります。</p>';
      h += "<p>" + shijiSel() + "</p>";
    } else h += '<p>今回は選ばれませんでした（補欠）。チームを応援しよう。</p>';
    h += '<button class="b" onclick="ekidenStart();UI.race.stage=\'run\';render()">スタート</button></div>';
    return h;
  }
  // run
  var k = EK.sec - 1;
  h += '<div class="card"><h3>' + esc(sp.name) + "</h3>";
  if (k < 0) h += "<p>号砲！</p>";
  else h += raceEkidenSecTable(UI.ekView == null ? k : UI.ekView);
  if (!EK.done) h += '<p><button class="b" onclick="ekidenStep();UI.ekView=null;render()">' + (EK.sec + 1) + '区へ</button><button class="b sec" onclick="while(!EK.done)ekidenStep();UI.ekView=null;render()">最後まで</button></p>';
  else {
    h += '<p class="big">総合 ' + EK.finalPos + "位　" + ekidenire(EK.cum[EK.ourSlot]) + "</p>" + (EK.qualMsg ? '<p class="ev">' + esc(EK.qualMsg) + "</p>" : "");
    h += '<p>区間を見る：' + sp.secs.map(function (s, q) { return '<button class="b sec" onclick="UI.ekView=' + q + ';render()">' + (q + 1) + "区</button>"; }).join("") + "</p>";
    h += '<p><button class="b" onclick="finishRace()">練習にもどる</button></p>';
  }
  return h + "</div>";
}
function raceEkidenSecTable(k) {
  var sp = EK.spec, sec = sp.secs[k];
  var secR = EK.secRank[k], cumR = EK.cumRank[k];
  var h = "<p><b>" + (k + 1) + "区（" + sec[7] + "km）</b>　走者：" + esc(nameOf(EK.order[k])) + "　区間 " + (secR.indexOf(EK.ourSlot) + 1) + "位 " + ekidenire(EK.times[EK.ourSlot][k]) + "</p>";
  h += '<div class="row"><div class="col"><table><tr><th>区間順</th><th>チーム</th><th>区間タイム</th></tr>';
  secR.forEach(function (s, n) { h += '<tr class="' + (s === EK.ourSlot ? (EK.order[k] === G.P ? "me" : "ours") : "") + '"><td class="n">' + (n + 1) + "</td><td>" + esc(EK.teams[s].name) + "</td><td>" + ekidenire(EK.times[s][k]) + "</td></tr>"; });
  h += '</table></div><div class="col"><table><tr><th>総合</th><th>チーム</th><th>通過タイム</th><th>差</th></tr>';
  var cumAt = function (s) { var x = 0; for (var q = 0; q <= k; q++) x += EK.times[s][q]; return x; };
  var top = cumAt(cumR[0]);
  cumR.forEach(function (s, n) { var c = cumAt(s); h += '<tr class="' + (s === EK.ourSlot ? "ours" : "") + '"><td class="n">' + (n + 1) + "</td><td>" + esc(EK.teams[s].name) + "</td><td>" + ekidenire(c) + '</td><td class="n">' + (n ? "+" + ekidenire(c - top) : "") + "</td></tr>"; });
  return h + "</table></div></div>";
}

// ---------------- 卒業・エンディング ----------------
function viewGraduate() {
  var nx = G.pendingEdition, b = me();
  if (!G.offers || !G.offers.length || !G.offers[0].ed) G.offers = genOffers(nx);
  var h = '<div class="wrap"><div class="card"><h3>' + ED[G.ed].name + " 卒業！</h3>" + msgHtml() + playerCard(G.P);
  h += '<p class="small">自己ベスト：' + allDists().map(function (d) { return DIST_LABEL[d] + " " + pbStr(b, d); }).join("　") + "</p>";
  h += "<p>次は <b>" + ED[nx].name + "</b>。" + (nx === "dai" ? "（原作の大学編：24人の駅伝部、1部リーグの年間ポイントを争います）" : nx === "sha" ? "（実業団24人体制。東日本実業団駅伝 → ニューイヤー駅伝を目指します）" : "（チームメイト10人）") + "</p>";
  var offers = G.offers || [], sel = UI.offerSel >= 0 && UI.offerSel < offers.length ? UI.offerSel : defaultOfferIdx(offers);
  var nsc = offers.filter(function (o) { return o.kind === "scout"; }).length;
  var what = nx === "kou" ? "進学する高校" : nx === "dai" ? "進学する大学・チーム" : "入社するチーム";
  h += '<p class="ev">' + (nsc ? "これまでの実績が評価され、" + nsc + "件のスカウトが届きました！" : "スカウトは届きませんでした。自分で進路を選びます。") + "</p>";
  h += "<p>" + what + "を選んでください。自分から入れる道もいつでも選べます。</p>";
  offers.forEach(function (o, k) {
    var tag = o.kind === "scout" ? '<span class="ev">スカウト</span> ' : '<span class="small">自分で選ぶ</span> ';
    h += '<div class="card" style="margin:6px 0"><label><input type="radio" name="offer" ' + (sel === k ? "checked " : "") + 'onchange="UI.offerSel=' + k + ';render()"> ' + tag + "<b>" + esc(o.school) + "</b>　" + esc(o.label ? "（" + o.label + "）" : "") +
      '<br><span class="small">' + (nx === "sha" ? "" : esc(prefName(o.pref)) + "　") + esc(o.blurb) + (o.noEkiden ? "（駅伝には出ません）" : "") + (o.kind === "scout" && nx === "kou" && o.pref !== G.prefId ? "（" + esc(prefName(o.pref)) + "の高校へ移ります）" : "") + "</span>" +
      (o.hint ? '<br><span class="small" style="color:#a60">' + esc(o.hint) + "</span>" : "") + "</label></div>";
  });
  h += '<p>選んだ進路：<b>' + esc(offers[sel].school) + "</b></p>";
  h += '<button class="b" onclick="doProceed()">' + ED[nx].name + "へ</button></div></div>";
  return h;
}
function doProceed() {
  var nx = G.pendingEdition, offs = G.offers || [], sel = (UI.offerSel >= 0 && UI.offerSel < offs.length) ? UI.offerSel : defaultOfferIdx(offs);
  var pick = offs[sel], nm = pick.school;
  proceedEdition(null, sel); UI.offerSel = -1;
  UI.msgs = [(nx === "kou" ? prefName(G.prefId) + "の " : "") + nm + " に" + (nx === "sha" ? "入社" : nx === "dai" && pick.kind === "open" && pick.tier === "club" ? "加入" : "入学") + "しました！　" + ED[nx].name + "スタート" + (G.noEkiden ? "（駅伝には出ません）" : "")];
  UI.tab = "main"; UI.menu = { type: "rote" }; autosave(); UI.scrollTop = true; render();
}
function viewEnding() {
  var b = me();
  var h = '<header><span class="ttl">引退</span></header><div class="wrap"><div class="card center"><p class="big">' + esc(b[1] + " " + b[2]) + "　陸上人生おつかれさまでした！</p>" + playerCard(G.P) + "</div>";
  h += '<div class="card"><h3>生涯ベスト</h3><table>' + allDists().map(function (d) { return "<tr><td>" + DIST_LABEL[d] + "</td><td>" + pbStr(b, d) + "</td></tr>"; }).join("") + "</table>" +
    "<p>駅伝出場 " + b[51] + "回（計 " + b[52] + "km）　区間賞 " + b[54] + "回</p>" +
    "<p>経歴：" + G.career.map(function (c) { return esc(c.team) + "（" + (c.pref ? prefName(c.pref) + "・" : "") + ED[c.ed].short + "）"; }).join(" → ") + "</p></div>";
  h += '<div class="card"><h3>大会履歴</h3><div class="scroll" style="max-height:400px;overflow:auto"><table>' + G.hist.map(function (x) { return "<tr><td>" + yearStr(x.y) + hidukeire(x.d) + "</td><td>" + x.gr + "</td><td>" + esc(x.name) + "</td><td>" + x.t + "</td><td>" + esc(x.note) + "</td></tr>"; }).join("") + "</table></div></div>";
  return h + '<p class="center"><button class="b" onclick="go(\'title\')">タイトルへ</button></p></div>';
}
window.addEventListener("load", function () { render(); });

// ダブルタップでの拡大を防ぐ（iOS Safari は viewport の指定を無視するため）
(function () {
  var last = 0;
  document.addEventListener("touchend", function (e) {
    var now = Date.now();
    if (now - last < 350) { e.preventDefault(); if (e.target && e.target.click) e.target.click(); }
    last = now;
  }, { passive: false });
  document.addEventListener("gesturestart", function (e) { e.preventDefault(); }, { passive: false });
})();
