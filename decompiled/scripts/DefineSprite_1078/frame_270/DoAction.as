hiduke4();
hiddu = hidukeire(nittei[kiromi]);
if(taitai[kiromi] < 18)
{
   derw = taitai[kiromi] - 23;
   merer = 0;
   i = 1;
   while(i <= ekikuka[taitai[kiromi]])
   {
      merer += kukajo[taitai[kiromi] * 10 - 10 + i][7];
      i++;
   }
   ekina = ekinama[taitai[kiromi]] + "駅伝";
   syoue0 = kiroire(merer);
   i = 1;
   while(i < 11)
   {
      mett = "syoue" + i;
      mett3 = "syoue1" + i;
      if(i <= ekikuka[taitai[kiromi]])
      {
         this[mett] = i + "区";
         this[mett3] = kiroire(kukajo[taitai[kiromi] * 10 - 10 + i][7]);
      }
      else
      {
         this[mett] = "";
         this[mett3] = "";
      }
      i++;
   }
   i = 1;
   while(i < 17)
   {
      this.attachMovie("kirokko","kiroko" + i,5200 + i);
      mest = "kiroko" + i;
      this[mest].gotoAndStop("詳細１");
      this[mest]._x = 0;
      this[mest]._y = i * 20 + 20;
      muta = sanji[sune2 * 24 + derw][i][ekikuka[taitai[kiromi]] + 40];
      this[mest].kobe1 = i;
      if(muta < 15)
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta]][0];
      }
      else
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta + 2]][0];
      }
      this[mest].kobe3 = ekidenire(sanji[sune2 * 24 + derw][muta][ekikuka[taitai[kiromi]] + 30]);
      p = 1;
      while(p < 11)
      {
         mest1 = "kobe1" + p;
         mest2 = "kobe2" + p;
         mest3 = "kobe3" + p;
         mest4 = "kobe4" + p;
         if(p <= ekikuka[taitai[kiromi]])
         {
            this[mest][mest1] = sanji[sune2 * 24 + derw][muta][p + 20];
            this[mest][mest2] = sanji[sune2 * 24 + derw][muta][p + 50];
            this[mest][mest3].text = ekidenire(sanji[sune2 * 24 + derw][muta][p + 0]);
            this[mest][mest4] = ekidenire(sanji[sune2 * 24 + derw][muta][p + 30]);
            if(sanji[sune2 * 24 + derw][muta][p + 20] == 1)
            {
               tekf6 = new TextFormat();
               tekf6.bold = true;
               tekf6.color = 16711680;
               this[mest][mest3].setTextFormat(0,10,tekf6);
            }
         }
         else
         {
            this[mest][mest1] = "";
            this[mest][mest2] = "";
            this[mest][mest3] = "";
            this[mest][mest4] = "";
         }
         p++;
      }
      i++;
   }
}
else
{
   derw = -4;
   ekina = ekinama[18] + "駅伝";
   syoue0 = "96.0km";
   i = 1;
   while(i < 11)
   {
      mett = "syoue" + i;
      mett3 = "syoue1" + i;
      if(i <= 8)
      {
         this[mett] = i + "区";
         this[mett3] = "12.0km";
      }
      else
      {
         this[mett] = "";
         this[mett3] = "";
      }
      i++;
   }
   i = 1;
   while(i < 21)
   {
      this.attachMovie("kirokko","kiroko" + i,5200 + i);
      mest = "kiroko" + i;
      this[mest].gotoAndStop("詳細１");
      this[mest]._x = 0;
      this[mest]._y = i * 20 + 20;
      muta = sanji[sune2 * 24 + derw][i][48];
      this[mest].kobe1 = i;
      if(muta > 2)
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta + 16]][0];
      }
      else
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta + 14]][0];
      }
      this[mest].kobe3 = ekidenire(sanji[sune2 * 24 + derw][muta][38]);
      p = 1;
      while(p < 11)
      {
         mest1 = "kobe1" + p;
         mest2 = "kobe2" + p;
         mest3 = "kobe3" + p;
         mest4 = "kobe4" + p;
         if(p <= 8)
         {
            this[mest][mest1] = sanji[sune2 * 24 + derw][muta][p + 20];
            this[mest][mest2] = sanji[sune2 * 24 + derw][muta][p + 50];
            this[mest][mest3].text = ekidenire(sanji[sune2 * 24 + derw][muta][p + 0]);
            this[mest][mest4] = ekidenire(sanji[sune2 * 24 + derw][muta][p + 30]);
            if(sanji[sune2 * 24 + derw][muta][p + 20] == 1)
            {
               tekf6 = new TextFormat();
               tekf6.bold = true;
               tekf6.color = 16711680;
               this[mest][mest3].setTextFormat(0,10,tekf6);
            }
         }
         else
         {
            this[mest][mest1] = "";
            this[mest][mest2] = "";
            this[mest][mest3] = "";
            this[mest][mest4] = "";
         }
         p++;
      }
      i++;
   }
}
