renkesi();
sekokesi();
trace([buin[irekata][11],buin[irekata][12],buin[irekata][13],buin[irekata][14],buin[irekata][15],buin[irekata][16]]);
mado1 = Math.floor((24 - irekata) / 6) + 1 + "年";
mado2 = buin[irekata][1];
mado3 = buin[irekata][2];
sincho = buin[irekata][4] + "cm";
taiju = buin[irekata][5] + "kg";
syusiin = deken[buin[irekata][6]] + "出身";
tanjou = hidukeire(buin[irekata][3]) + "生まれ";
param1 = hyoka[7 - Math.floor((buin[irekata][11] - 231) / 60)];
param2 = hyoka[7 - Math.floor((buin[irekata][12] - 231) / 60)];
param3 = hyoka[7 - Math.floor((buin[irekata][13] - 231) / 60)];
besu1 = trackire(buin[irekata][33]);
besu2 = trackire(buin[irekata][34]);
besu3 = trackire(buin[irekata][35]);
besu4 = roadire(buin[irekata][36]);
besu5 = hiduke2(buin[irekata][37]);
besu6 = hiduke2(buin[irekata][38]);
besu7 = hiduke2(buin[irekata][39]);
besu8 = hiduke2(buin[irekata][40]);
mado5 = buin[irekata][24];
mado6 = Math.floor(buin[irekata][25]);
mado7 = Math.floor(buin[irekata][26]);
mado21 = buin[irekata][51];
mado22 = kiroire(buin[irekata][52]);
mado23 = buin[irekata][53];
mado24 = buin[irekata][54];
mado71 = sijimoji[buin[irekata][31]];
if(buin[irekata][51] > 0)
{
   mado25 = koukenire(Math.floor(buin[irekata][53] / buin[irekata][52] * 100) / 100);
}
else
{
   mado25 = "---";
}
if(irekata > 1)
{
   mado11 = buin[irekata - 1][1];
   mado12 = buin[irekata - 1][2];
}
else
{
   mado11 = buin[24][1];
   mado12 = buin[24][2];
}
if(irekata < 24)
{
   mado13 = buin[irekata + 1][1];
   mado14 = buin[irekata + 1][2];
}
else
{
   mado13 = buin[1][1];
   mado14 = buin[1][2];
}
