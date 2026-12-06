sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 17)
{
   sub[i] = -20000000;
   seizon[i] = 1;
   i++;
}
if(sune < 10)
{
   ekina = "0" + sune + "年度";
}
else
{
   ekina = sune + "年度";
}
ekinaku = "pt一覧";
if(sune2 == 1)
{
   i = 1;
   while(i < 17)
   {
      p = 1;
      while(p < 17)
      {
         if(seizon[tuika[3][p]] == 1)
         {
            if(tuika[1][tuika[3][p]] > sub[i])
            {
               eins[i] = tuika[3][p];
               sub[i] = tuika[1][tuika[3][p]];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      this.attachMovie("kirokko","kiroko" + i,6000 + i);
      mest = "kiroko" + i;
      this[mest]._x = Math.floor((i - 1) / 10) * 300 + 50;
      this[mest]._y = (i - 1) % 10 * 30 + 60;
      this[mest].gotoAndStop("ポ表示");
      this[mest].krk1 = i + "位";
      this[mest].krk2 = daikijo[tuika[2][eins[i]]][0];
      this[mest].krk3 = tuika[1][eins[i]] + "pt";
      i++;
   }
   buiti = "";
   buni = "";
}
else
{
   buiti = "１部";
   buni = "２部";
   i = 1;
   while(i < 17)
   {
      this.attachMovie("kirokko","kiroko" + i,6000 + i);
      mest = "kiroko" + i;
      this[mest]._x = Math.floor((i - 1) / 10) + 50;
      this[mest]._y = i * 20 + 45;
      this[mest].gotoAndStop("ポ表示２");
      this[mest].krk1 = i + "位";
      this[mest].pono2 = "";
      this[mest].krk2 = daikijo[tuika[sune2 + 3][i]][0];
      if(i < 15)
      {
         this[mest].pono1 = "";
      }
      else
      {
         this[mest].pono1 = "↓";
      }
      this[mest].krk3 = tuika[sune2 + 3][57 - i] + "pt";
      i++;
   }
   i = 17;
   while(i < 37)
   {
      this.attachMovie("kirokko","kiroko" + i,6000 + i);
      mest = "kiroko" + i;
      this[mest]._x = Math.floor((i - 1) / 10) + 380;
      this[mest]._y = i * 20 - 275;
      this[mest].gotoAndStop("ポ表示２");
      this[mest].krk1 = i - 16 + "位";
      this[mest].pono1 = "";
      this[mest].krk2 = daikijo[tuika[sune2 + 3][i]][0];
      if(i < 19)
      {
         this[mest].pono2 = "↑";
      }
      else
      {
         this[mest].pono2 = "";
      }
      this[mest].krk3 = "";
      i++;
   }
}
