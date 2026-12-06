# 駅伝部ゲーム3 ひとり立ち編
- 本体: ekidenbu3_solo.html（単一ファイル。ブラウザで開くだけ）
- ソース: src/（data_orig.js=原作SWFから抽出したデータ, logic_*.js=原作計算式の移植＋追加編, ui.js/ui.css=画面）
- ビルド: `node build.js`
- テスト: `node test_headless.js && node /tmp/t.js smart 40`（ロジック18年通し）, `node tools/ui_test.js`（jsdomでUIを通しプレイ）
- 原作解析: decompiled/（FFDec出力）, main_combined.as（メインスプライトの全フレームスクリプト）
