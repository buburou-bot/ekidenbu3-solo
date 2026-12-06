// =====================================================================
//  画面（UI）
// =====================================================================
var UI = { scr: "title", tab: "main", race: null, sub: null, msgs: [], ekView: null, recTab: "pb", memSel: 0, kiroSort: 1, meetTab: 0 };
var PREF = [null,"北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知","三重","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"];
var SAVE_KEY = "ekidenbu3_solo_slot";
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function gradeSpan(v) { var g = hyokaOf(v); return '<span class="gr g-' + g + '">' + g + "</span>"; }
function bar(v, cap, max) { max = max || 500; return '<span class="bar"><i class="cap" style="width:' + Math.min(100, cap / max * 100) + '%"></i><i style="width:' + Math.max(0, Math.min(100, v / max * 100)) + '%"></i></span>'; }
function condVal(b) { return (100 - b[21] - b[23]) / 2 - b[22] + 5; }
function condBar(b) { var v = Math.max(0, Math.min(100, condVal(b))); var col = v > 60 ? "#2e8b57" : v > 35 ? "#d4a017" : "#c0392b"; return '<span class="bar"><i style="width:' + v + "%;background:" + col + '"></i></span> ' + Math.round(v); }
function kegaSpan(b) { var k = kegaaru[Math.max(0, Math.min(7, Math.floor(b[18] / 30)))]; return '<span style="font-weight:bold;color:#' + ("000000" + kegairo[Math.max(0, Math.min(7, Math.floor(b[18] / 30)))].toString(16)).slice(-6) + '">' + k + "</span>"; }
function groupName(g) { return ["休み", "1軍", "2軍"][g] || "-"; }
function dateStr() { return yearStr(G.year) + hidukeire(G.day); }
function pbStr(b, d) { var ix = PB_IDX[d]; var t = b[ix[0]]; if (d === "half") return t >= 35999 ? "--" : roadire(t); return t >= 599999 ? "--" : trackire(t); }
function edDists() { return { chu: ["800", "1500", "3000", "5000"], kou: ["800", "1500", "5000", "10000", "half"], dai: ["800", "1500", "5000", "10000", "half"], sha: ["800", "1500", "5000", "10000", "half"] }[G.ed]; }
function allDists() { return ["800", "1500", "3000", "5000", "10000", "half"]; }
function me() { return G.buin[G.P]; }
function rebName(r) { return menurot[r]; }

// ---------------- 保存 ----------------
function saveSlot(n) {
  if (UI.scr !== "game") return false;
  var data = { G: G, uidSeq: uidSeq, at: new Date().toLocaleString("ja-JP") };
  try { localStorage.setItem(SAVE_KEY + n, JSON.stringify(data)); return true; } catch (e) { alert("保存できませんでした：" + e); return false; }
}
function slotInfo(n) {
  try { var s = localStorage.getItem(SAVE_KEY + n); if (!s) return null; var d = JSON.parse(s); var b = d.G.buin[d.G.P]; return d.at + "　" + ED[d.G.ed].name + " " + ED[d.G.ed].gradeLabel(b[7]) + "　" + b[1] + " " + b[2] + "（" + d.G.teamName + "）"; } catch (e) { return null; }
}
function loadSlot(n) {
  var s = localStorage.getItem(SAVE_KEY + n); if (!s) return;
  var d = JSON.parse(s); G = d.G; uidSeq = d.uidSeq || 1000; EK = null;
  UI.scr = "game"; UI.tab = "main"; UI.race = null; UI.msgs = ["ロードしました（" + d.at + "）"]; render();
}
function autosave() { if (UI.scr === "game" && !UI.race && !G.pendingEdition && !G.ended) { try { localStorage.setItem(SAVE_KEY + "auto", JSON.stringify({ G: G, uidSeq: uidSeq, at: new Date().toLocaleString("ja-JP") })); } catch (e) { } } }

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
    '<p><button class="b" onclick="go(\'new\')">はじめから</button> <button class="b sec" onclick="go(\'load\')">つづきから</button></p></div>' +
    '<div class="card"><h3>あそびかた</h3><ul class="small" style="line-height:1.7">' +
    '<li>毎日の練習メニュー（ローテ／スピ・スタ・精神 1〜4／休養日）を選んで「1日すすめる」。チームメイトは監督（自動）が練習させます。</li>' +
    '<li>1〜4 の数字が大きいほど練習の目標値が高く、能力が高い人ほど伸びます（原作と同じ）。疲労がたまると調子が落ち、ケガもしやすくなります。</li>' +
    '<li>記録会（800m〜ハーフ）、個人戦（総体・全中・インターハイ・インカレ等）、クロカン・ハーフ、駅伝に出場します。駅伝のオーダーは監督が決めますが、選ばれたら自分の区間を変えられます。</li>' +
    '<li>中学生編・高校生編はチームメイト10人、大学編・社会人編は原作と同じ24人体制です。</li>' +
    '<li>セーブはブラウザ（localStorage）に3スロット＋オートセーブ。</li></ul></div></div>';
}
function viewNew() {
  return '<header><span class="ttl">はじめから</span></header><div class="wrap"><div class="card">' +
    '<p>姓 <input type="text" id="nsei" value="走井" size="8"> 名 <input type="text" id="nmei" value="一人" size="8"></p>' +
    '<p>中学校名 <input type="text" id="nschool" value="桜ヶ丘中" size="12"></p>' +
    '<p class="small">チームメイトの名前はランダムに決まります。能力はランダム（中1・スピ/スタ/精神 20〜49）。</p>' +
    '<button class="b" onclick="startNew()">入部する</button> <button class="b sec" onclick="go(\'title\')">戻る</button></div></div>';
}
function startNew() {
  var sei = $("nsei").value.trim() || "走井", mei = $("nmei").value.trim() || "一人", sc = $("nschool").value.trim() || "桜ヶ丘中";
  newGame(sei, mei, sc);
  UI.scr = "game"; UI.tab = "main"; UI.race = null;
  UI.msgs = [sc + " 陸上部（駅伝部）に入部しました！　中学生編スタート"];
  render();
}
function viewLoad() {
  var h = '<header><span class="ttl">つづきから</span></header><div class="wrap"><div class="card">';
  ["1", "2", "3", "auto"].forEach(function (n) {
    var i = slotInfo(n);
    h += "<p>" + (n === "auto" ? "オート" : "スロット" + n) + "：" + (i ? esc(i) + ' <button class="b" onclick="loadSlot(\'' + n + '\')">ロード</button>' : '<span class="small">（なし）</span>') + "</p>";
  });
  return h + '<button class="b sec" onclick="go(\'title\')">戻る</button></div></div>';
}

// ---------------- ゲーム画面 ----------------
function headerHtml() {
  var b = me(), nx = nextEvent();
  return '<header><span class="ttl">' + esc(G.teamName) + "</span><span>" + ED[G.ed].name + "　" + ED[G.ed].gradeLabel(b[7]) + "</span><span>" + dateStr() + "</span>" +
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
  var h = '<div class="big">' + esc(b[1] + " " + b[2]) + ' <span class="small">' + ED[G.ed].gradeLabel(Math.min(b[7], ED[G.ed].years)) + "　" + b[4] + "cm " + b[5] + "kg　" + PREF[b[6]] + "出身　性格：" + SEIKAKU[b[24]] + "</span></div>";
  h += "<table>";
  [["スピード", 11], ["スタミナ", 12], ["精神力", 13]].forEach(function (x) {
    h += "<tr><td>" + x[0] + "</td><td>" + gradeSpan(b[x[1]]) + '</td><td class="n">' + b[x[1]].toFixed(1) + "</td><td>" + bar(b[x[1]], b[x[1] + 3]) + '</td><td class="small">限界 ' + Math.floor(b[x[1] + 3]) + "</td></tr>";
  });
  h += "</table>";
  h += '<div style="margin-top:6px">調子 ' + condBar(b) + "　疲労 " + Math.round(b[21]) + "　故障度 " + kegaSpan(b) + (b[18] > 119 ? '　<span class="ev">ケガ中（あと約' + b[19] + "日）</span>" : "") +
    "　上り " + Math.floor(b[25]) + "・下り " + Math.floor(b[26]) + "</div>";
  return h;
}
function viewMain() {
  var b = me(), ev = todaysEvent();
  var h = '<div class="row"><div class="col"><div class="card"><h3>自分</h3>' + playerCard(G.P);
  h += '<div style="margin-top:8px">区分 <select onchange="setGroup(+this.value)">' + [1, 2, 0].map(function (g) { return '<option value="' + g + '"' + (b[28] == g ? " selected" : "") + ">" + groupName(g) + "</option>"; }).join("") + "</select>" +
    '　自主練 <select onchange="me()[30]=+this.value;me()[29]=+this.value;render()">' + [1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<option value="' + k + '"' + (b[30] == k ? " selected" : "") + ">" + koremoji[k] + "</option>"; }).join("") + "</select>" +
    '　レース指示 <select onchange="me()[31]=+this.value">' + [0, 1, 2, 3].map(function (k) { return '<option value="' + k + '"' + (b[31] == k ? " selected" : "") + ">" + sijimoji[k] + "</option>"; }).join("") + "</select></div>";
  h += '<div class="small" style="margin-top:4px">1軍は目標値が高く伸びやすい（疲労も多い）、2軍は軽め。ケガ中は「リハ」で回復が早まります。</div>';
  h += '<div style="margin-top:6px" class="small">自己ベスト：' + edDists().concat(G.ed === "chu" ? [] : (b[63] < 599999 ? ["3000"] : [])).map(function (d) { return DIST_LABEL[d] + " " + pbStr(b, d); }).join("　") + "</div>";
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
      for (var l = 1; l <= 4; l++) { var r = s * 4 + l; h += '<button class="b m ' + (sel.type === "menu" && sel.reb === r ? "sel" : "") + '" onclick="UI.menu={type:\'menu\',reb:' + r + '};render()">' + rebName(r) + "</button>"; }
      h += "</div>";
    }
    h += '<div class="small">選択中：' + (sel.type === "rote" ? "ローテ（設定のローテ順に自動）" : sel.type === "rest" ? "休養日（疲労回復・ケガ回復）" : rebName(sel.reb) + (sel.reb % 4 === 1 ? "" : "（追加の疲労あり）")) + "</div>";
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
function setGroup(g) { var b = me(); b[28] = g; if (g > 0) b[20] = g; render(); }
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
  var h = '<div class="card"><h3>部員一覧（' + G.N + "人）</h3><div class=\"scroll\"><table><tr><th>名前</th><th>学年</th><th>区分</th><th>スピ</th><th>スタ</th><th>精神</th><th>調子</th><th>故障</th>";
  var ds = edDists(); ds.forEach(function (d) { h += "<th>" + DIST_LABEL[d] + "</th>"; });
  h += "<th>駅伝</th></tr>";
  for (var i = 1; i <= G.N; i++) {
    var b = G.buin[i];
    h += '<tr class="' + (i === G.P ? "me" : "") + '" style="cursor:pointer" onclick="UI.memSel=' + i + ';render()"><td>' + esc(b[1] + " " + b[2]) + "</td><td>" + ED[G.ed].gradeLabel(b[7]) + "</td><td>" + groupName(b[28]) + "</td>" +
      [11, 12, 13].map(function (k) { return "<td>" + gradeSpan(b[k]) + " " + Math.floor(b[k]) + "</td>"; }).join("") +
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
  var h = '<div class="card"><h3>' + ED[G.ed].name + "　今年度の日程</h3><p class=\"small\">記録会・クロカン/ハーフは出場する／しないを選べます（自分のみ）。予選会のある大会は出場権が必要です。</p><table><tr><th>日付</th><th>大会</th><th>状態</th></tr>";
  var cur = dayOrd(G.day);
  G.sched.forEach(function (e) {
    var past = dayOrd(e.day) < cur || G.entries["done" + e.id];
    var st = past ? (G.entries["done" + e.id] ? "済" : "-") : (!eventAvailable(e) ? "出場権なし" : "");
    var tog = "";
    if (!past && (e.kind === "kiroku" || e.kind === "road")) tog = '<button class="b ' + (isEntered(e) ? "" : "sec") + '" onclick="toggleEnt(' + e.id + ')">' + (isEntered(e) ? "出場" : "欠場") + "</button>";
    h += '<tr style="' + (past ? "color:#999" : "") + '"><td>' + hidukeire(e.day) + "</td><td>" + esc(eventLabel(e)) + "</td><td>" + st + tog + "</td></tr>";
  });
  return h + "</table></div>";
}
function toggleEnt(id) { var k = "ent" + id; G.entries[k] = G.entries[k] === false ? true : false; render(); }

// ---------------- 記録 ----------------
function viewRec() {
  var tabs = [["pb", "自己記録"], ["hist", "大会履歴"], ["reki", "歴代記録"], ["kukan", "区間記録"], ["career", "経歴"]];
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
  } else if (UI.recTab === "career") {
    h += '<div class="card"><h3>経歴</h3><table>' + G.career.map(function (c) { return "<tr><td>" + yearStr(c.year) + "</td><td>" + ED[c.ed].name + "</td><td>" + esc(c.team) + "</td></tr>"; }).join("") + "</table>" +
      (G.daiHistory ? "<p>大学編 年間総合順位：" + G.daiHistory.map(function (x) { return yearStr(x.y) + " " + x.rank + "位"; }).join("、") + "</p>" : "") + "</div>";
  }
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
    chk(14, "ケガ中は記録会を自動で欠場する") + chk(17, "ケガをしたら自主練を自動で「リハ」にする") + chk(18, "ケガ中は区分を自動で「休み」にする") +
    chk(15, "ケガが治ったら区分を自動で「1軍」に戻す") + chk(16, "ケガが治ったら自主練を元に戻す") +
    '<p>調子バーが低い日は自動で休む：<select onchange="G.kihon[20]=+this.value">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (v) { return '<option value="' + v + '"' + (K[20] == v ? " selected" : "") + ">" + (v === 0 ? "しない" : "調子 " + (v * 12 - 73) + " 未満") + "</option>"; }).join("") + "</select></p>" +
    '<p>故障度がこれ以上なら強制的に休み：<select onchange="G.kihon[22]=+this.value">' + [3, 4, 5, 6, 7].map(function (v) { return '<option value="' + v + '"' + (K[22] == v ? " selected" : "") + ">" + kegaaru[v] + "（" + v * 30 + "〜）</option>"; }).join("") + "</select></p></div>";
  h += '<div class="card"><h3>ローテ（1〜5番目のメニュー）</h3>';
  for (var k = 26; k <= 30; k++) h += (k - 25) + '番 <select onchange="G.kihon[' + k + ']=+this.value">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (v) { return '<option value="' + v + '"' + (K[k] == v ? " selected" : "") + ">" + menurot[v] + "</option>"; }).join("") + "</select>　";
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
// 記録会
function raceKiroku(r) {
  var e = r.e, b = me();
  if (r.stage === "pre") {
    return '<div class="card"><h3>記録会　' + DIST_LABEL[e.dist] + "</h3>" + playerCard(G.P) +
      '<p>予想タイム：' + fmtTime(e.dist, trackTime(G.P, e.dist, false, true)) + "　自己ベスト：" + pbStr(b, e.dist) + "</p><p>" + shijiSel() + "</p>" +
      (b[18] > 119 ? '<p class="ev">ケガ中です。無理をするとケガが悪化することがあります。</p>' : "") +
      '<button class="b" onclick="G.entries[\'ent' + e.id + '\']=true;UI.race.res=runKirokukai(UI.race.e);UI.race.stage=\'res\';render()">出場する</button>' +
      '<button class="b sec" onclick="G.entries[\'ent' + e.id + '\']=false;UI.race.res=runKirokukai(UI.race.e);UI.race.stage=\'res\';render()">見学（欠場）</button></div>';
  }
  var res = r.res, rows = UI.kiroSort ? res.sorted : res.rows;
  var h = '<div class="card"><h3>' + esc(res.title) + ' 結果</h3><button class="b sec" onclick="UI.kiroSort=1-UI.kiroSort;render()">' + (UI.kiroSort ? "部員順にする" : "記録順にする") + "</button><table><tr><th>順</th><th>名前</th><th>学年</th><th>記録</th><th></th></tr>";
  rows.forEach(function (x) { h += '<tr class="' + (x.me ? "me" : "") + '"><td class="n">' + x.rank + "</td><td>" + esc(x.name) + "</td><td>" + x.gr + "</td><td>" + x.s + "</td><td>" + (x.pb ? '<span class="ev">自己新</span>' : "") + "</td></tr>"; });
  return h + '</table><p><button class="b" onclick="finishRace()">練習にもどる</button></p></div>';
}
// 個人戦
function raceMeet(r) {
  var e = r.e, m = MEET[e.key], b = me();
  if (r.stage === "pre") {
    var h = '<div class="card"><h3>' + esc(m.name) + "</h3><p>出場する種目を選んでください（各校1種目3人まで。残りの枠は監督が決めます）。</p>";
    var any = false;
    m.dists.forEach(function (d) {
      var ok = meetEligible(e, d, G.P) && b[18] < 180;
      if (ok) any = true;
      h += "<p>" + DIST_LABEL[d] + "　予想 " + fmtTime(d, trackTime(G.P, d, true, true)) + "　自己ベスト " + pbStr(b, d) + " " + (ok ? '<button class="b" onclick="UI.race.res=runMeet(UI.race.e,\'' + d + '\');UI.race.stage=\'res\';UI.meetTab=0;render()">この種目に出る</button>' : '<span class="small">（' + (m.needQual ? "出場権なし" : "出場不可") + "）</span>") + "</p>";
    });
    if (!any) h += '<p class="small">今回は出場できません。応援にまわります。</p>';
    return h + "<p>" + shijiSel() + '</p><button class="b sec" onclick="UI.race.res=runMeet(UI.race.e,null);UI.race.stage=\'res\';UI.meetTab=0;render()">出場しない（応援）</button></div>';
  }
  var res = r.res, h2 = '<div class="card"><h3>' + esc(res.title) + " 結果</h3>" + (res.qualMsg ? '<p class="ev">' + esc(res.qualMsg) + "</p>" : "");
  var myEv = -1; res.events.forEach(function (ev, k) { if (ev.rows.some(function (x) { return x.me; })) myEv = k; });
  h2 += '<div class="tabs2">' + res.events.map(function (ev, k) { return '<button class="b ' + (UI.meetTab === k ? "" : "sec") + '" onclick="UI.meetTab=' + k + ';render()">' + DIST_LABEL[ev.dist] + (k === myEv ? "★" : "") + "</button>"; }).join("") + "</div>";
  var ev = res.events[UI.meetTab] || res.events[0];
  h2 += "<table><tr><th>順</th><th>チーム</th><th>選手</th><th>記録</th></tr>";
  ev.rows.forEach(function (x, k) {
    if (k >= 24 && !x.i) return;
    h2 += '<tr class="' + (x.me ? "me" : x.i ? "ours" : "") + '"><td class="n">' + x.rank + "</td><td>" + esc(x.team) + "</td><td>" + esc(x.who || "") + "</td><td>" + x.s + "</td></tr>";
  });
  return h2 + '</table><p class="small">上位24人＋自チームを表示</p><p><button class="b" onclick="finishRace()">練習にもどる</button></p></div>';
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
    h += '<div class="card"><h3>' + esc(sp.name) + "　オーダー（監督決定）</h3><table><tr><th>区間</th><th>距離</th><th>走者</th><th>学年</th><th>予想</th></tr>";
    sp.secs.forEach(function (sec, k) {
      var i = EK.order[k], b = G.buin[i];
      h += '<tr class="' + (i === G.P ? "me" : "") + '"><td>' + (k + 1) + "区</td><td>" + sec[7] + "km" + (sec[4] > 1 ? " 上り" : "") + (sec[5] > 1 ? " 下り" : "") + "</td><td>" + esc(nameOf(i)) + (b[18] > 119 ? '<span class="ev">(ケガ)</span>' : "") + "</td><td>" + ED[G.ed].gradeLabel(b[7]) + "</td><td>" + ekidenire(ekidenSecTime(i, sec, true)) + "</td></tr>";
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
  var h = '<div class="wrap"><div class="card"><h3>' + ED[G.ed].name + " 卒業！</h3>" + msgHtml() + playerCard(G.P);
  h += '<p class="small">自己ベスト：' + allDists().map(function (d) { return DIST_LABEL[d] + " " + pbStr(b, d); }).join("　") + "</p>";
  h += "<p>次は <b>" + ED[nx].name + "</b>。" + (nx === "dai" ? "（原作の大学編：24人の駅伝部、1部リーグの年間ポイントを争います）" : nx === "sha" ? "（実業団24人体制。東日本実業団駅伝 → ニューイヤー駅伝を目指します）" : "（チームメイト10人）") + "</p>";
  h += '<p>' + (nx === "kou" ? "進学する高校" : nx === "dai" ? "進学する大学" : "入社するチーム") + '：<input type="text" id="nteam" value="' + esc(defaultTeamName(nx)) + '" size="14"></p>';
  h += '<button class="b" onclick="doProceed()">' + ED[nx].name + "へ</button></div></div>";
  return h;
}
function doProceed() {
  var nm = $("nteam").value.trim() || defaultTeamName(G.pendingEdition);
  var nx = G.pendingEdition; proceedEdition(nm);
  UI.msgs = [nm + " に" + (nx === "sha" ? "入社" : "入学") + "しました！　" + ED[nx].name + "スタート"];
  UI.tab = "main"; UI.menu = { type: "rote" }; autosave(); UI.scrollTop = true; render();
}
function viewEnding() {
  var b = me();
  var h = '<header><span class="ttl">引退</span></header><div class="wrap"><div class="card center"><p class="big">' + esc(b[1] + " " + b[2]) + "　陸上人生おつかれさまでした！</p>" + playerCard(G.P) + "</div>";
  h += '<div class="card"><h3>生涯ベスト</h3><table>' + allDists().map(function (d) { return "<tr><td>" + DIST_LABEL[d] + "</td><td>" + pbStr(b, d) + "</td></tr>"; }).join("") + "</table>" +
    "<p>駅伝出場 " + b[51] + "回（計 " + b[52] + "km）　区間賞 " + b[54] + "回</p>" +
    "<p>経歴：" + G.career.map(function (c) { return esc(c.team) + "（" + ED[c.ed].short + "）"; }).join(" → ") + "</p></div>";
  h += '<div class="card"><h3>大会履歴</h3><div class="scroll" style="max-height:400px;overflow:auto"><table>' + G.hist.map(function (x) { return "<tr><td>" + yearStr(x.y) + hidukeire(x.d) + "</td><td>" + x.gr + "</td><td>" + esc(x.name) + "</td><td>" + x.t + "</td><td>" + esc(x.note) + "</td></tr>"; }).join("") + "</table></div></div>";
  return h + '<p class="center"><button class="b" onclick="go(\'title\')">タイトルへ</button></p></div>';
}
window.addEventListener("load", function () { render(); });
