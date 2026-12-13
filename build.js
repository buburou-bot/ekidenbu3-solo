const fs=require('fs');
const files=['data_orig.js','data_pref.js','data_chu_eki.js','data_school.js','data_world.js','logic_core.js','logic_game.js','logic_flow.js','logic_race.js','logic_ekiden.js','logic_world.js','ui.js'];
const js=files.map(f=>'// ===== '+f+'\n'+fs.readFileSync(__dirname+'/src/'+f,'utf8')).join('\n');
const css=fs.readFileSync(__dirname+'/src/ui.css','utf8');
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>駅伝部ゲーム3　ひとり立ち編（中学・高校・大学・社会人）</title>
<style>${css}</style></head>
<body><div id="app"></div>
<script>
// 原作：駅伝部ゲーム3 ver.1.00（Flash）の練習・レース計算式を移植し、中学生編・高校生編・社会人編を追加したひとりプレイ版
${js.replace(/<\/script/g,'<\\/script')}
</script></body></html>`;
fs.writeFileSync(__dirname+'/ekidenbu3_solo.html',html);
fs.writeFileSync(__dirname+'/index.html',html);
console.log('written', html.length);
