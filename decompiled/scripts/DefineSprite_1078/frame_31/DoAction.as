kihon[1] = 0;
kihon[2] = 91;
kihon[3] = 0;
kihon[4] = 1;
kihon[6] = 36;
i = 7;
while(i < 21)
{
   kihon[i] = 0;
   i++;
}
kihon[19] = 5;
kihon[21] = 4;
kihon[22] = 6;
kihon[25] = 1;
kihon[26] = 1;
kihon[27] = 1;
kihon[28] = 1;
kihon[29] = 1;
kihon[30] = 1;
kihon[31] = kihon[6];
i = 32;
while(i < 101)
{
   kihon[i] = 0;
   i++;
}
i = 1;
while(i < 36)
{
   tuika[1][i] = 0;
   tuika[2][i] = i;
   tuika[3][i] = i;
   tuika[4][i] = 0;
   i++;
}
tuika[2][36] = 36;
i = 1;
while(i < 17)
{
   tuika[4][tuika[2][i]] = Math.floor(Math.random() * 7);
   i++;
}
i = 21;
while(i < 31)
{
   p = 26;
   while(p < 46)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[21][i] = 599999;
   tuitui[22][i] = 599999;
   tuitui[23][i] = 599999;
   tuitui[24][i] = 599999;
   tuitui[25][i] = 0;
   tuitui[26][i] = 0;
   tuitui[27][i] = 0;
   tuitui[28][i] = 0;
   tuitui[29][i] = 0;
   tuitui[30][i] = 0;
   i++;
}
i = 1;
while(i < 21)
{
   p = 1;
   while(p < 61)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[i][1] = 359999;
   tuitui[i][3] = 99;
   p = 11;
   while(p < 21)
   {
      tuitui[i][p] = 599999;
      p++;
   }
   i++;
}
i = 101;
while(i < 301)
{
   kihon[i] = 3;
   i++;
}
kihon[114] = 2;
kihon[115] = 6;
kihon[116] = 6;
kihon[117] = 6;
kihon[118] = 6;
kihon[119] = 6;
kihon[122] = 6;
kihon[123] = 6;
kihon[124] = 6;
kihon[125] = 6;
kihon[126] = 6;
kihon[129] = 6;
kihon[130] = 6;
kihon[132] = 6;
kihon[133] = 6;
kihon[134] = 6;
kihon[135] = 6;
kihon[137] = 6;
kihon[138] = 2;
kihon[139] = 6;
kihon[140] = 4;
i = 1;
while(i < 25)
{
   buin[i][1] = kouhoname[Math.floor(Math.random() * 400) + 1];
   buin[i][2] = irename[Math.floor(Math.random() * 200) + 1];
   buin[i][3] = Math.floor(Math.random() * 365) + 1;
   buin[i][4] = Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + 157;
   buin[i][5] = Math.floor((Math.random() * 3 + 18) * buin[i][4] * buin[i][4] / 10000);
   buin[i][6] = Math.floor(Math.random() * 47) + 1;
   if(i < 7)
   {
      buin[i][11] = Math.floor(Math.random() * 200) + 30;
      buin[i][12] = Math.floor(Math.random() * 200) + 30;
      buin[i][13] = Math.floor(Math.random() * 200) + 30;
   }
   else
   {
      buin[i][11] = Math.floor(Math.random() * 200);
      buin[i][12] = Math.floor(Math.random() * 200);
      buin[i][13] = Math.floor(Math.random() * 200);
   }
   buin[i][14] = buin[i][11] + Math.floor(Math.random() * 100);
   buin[i][15] = buin[i][12] + Math.floor(Math.random() * 100);
   buin[i][16] = buin[i][13] + Math.floor(Math.random() * 100);
   buin[i][18] = Math.floor(Math.random() * 100) + 20;
   buin[i][19] = 0;
   buin[i][20] = 1;
   buin[i][21] = 0;
   buin[i][22] = Math.floor(Math.random() * 50) - 15;
   buin[i][23] = 0;
   buin[i][24] = Math.floor(Math.random() * 5);
   buin[i][26] = Math.floor(Math.random() * 4);
   switch(buin[i][26])
   {
      case 0:
         buin[i][25] = Math.floor(Math.random() * 4) + 1;
         break;
      case 1:
         buin[i][25] = Math.floor(Math.random() * 4);
         break;
      case 2:
         buin[i][25] = Math.floor(Math.random() * 3);
         break;
      case 3:
         buin[i][25] = Math.floor(Math.random() * 2);
   }
   buin[i][25] += 0.5;
   buin[i][26] += 0.5;
   buin[i][28] = 1;
   buin[i][29] = 1;
   buin[i][30] = 1;
   buin[i][31] = 0;
   buin[i][32] = 0;
   buin[i][33] = 599999;
   buin[i][34] = 599999;
   buin[i][35] = 599999;
   buin[i][36] = 35999;
   p = 41;
   while(p < 45)
   {
      buin[i][p] = 21;
      p++;
   }
   p = 51;
   while(p < 101)
   {
      buin[i][p] = 0;
      p++;
   }
   p = 1;
   while(p < 101)
   {
      buin[i][p * 4 + 97] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 13)
{
   buin[i][1] = "ダミー";
   buin[i][2] = "ダミー";
   p = 3;
   while(p < 29)
   {
      buin[i][p] = 0;
      p++;
   }
   i++;
}
daikijo[36][0] = kihon[5];
karino = [];
i = 1;
while(i < 30)
{
   karino[i] = 0;
   i++;
}
saisyoda = 1;
this.gotoAndStop("スカウト３");
