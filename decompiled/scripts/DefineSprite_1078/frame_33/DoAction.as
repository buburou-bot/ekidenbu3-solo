kihon[1] = 17;
kihon[2] = 91;
kihon[3] = 0;
kihon[4] = 1;
kihon[6] = 6;
i = 7;
while(i < 21)
{
   kihon[i] = 0;
   i++;
}
kihon[9] = 1;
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
kihon[51] = 800;
kihon[52] = 10;
kihon[53] = 10;
i = 1;
while(i < 36)
{
   tuika[1][i] = 0;
   tuika[2][i] = i;
   tuika[3][i] = i;
   tuika[4][i] = 0;
   i++;
}
i = 36;
while(i > 5)
{
   tuika[2][i] = tuika[2][i - 1];
   i--;
}
tuika[2][6] = 36;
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
kihon[115] = 2;
kihon[116] = 2;
kihon[117] = 2;
kihon[118] = 2;
kihon[119] = 2;
kihon[122] = 2;
kihon[123] = 2;
kihon[124] = 2;
kihon[125] = 2;
kihon[126] = 2;
kihon[129] = 2;
kihon[130] = 2;
kihon[132] = 2;
kihon[133] = 2;
kihon[134] = 2;
kihon[135] = 2;
kihon[137] = 2;
kihon[138] = 6;
kihon[139] = 2;
kihon[140] = 4;
daikijo[36][0] = kihon[5];
karino = [];
i = 1;
while(i < 30)
{
   karino[i] = 0;
   i++;
}
saisyoda = 5;
this.gotoAndStop("スカウト３");
