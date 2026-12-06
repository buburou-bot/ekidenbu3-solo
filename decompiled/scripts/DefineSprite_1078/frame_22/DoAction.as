rentuku = function()
{
   i = 1;
   while(i < 25)
   {
      this.attachMovie("renire","renhyo" + i,5000 + i);
      mest = "renhyo" + i;
      this[mest].gotoAndStop("ない");
      this[mest]._x = Math.floor((i - 1) / 12) * 220 + 100;
      this[mest]._y = (i - 1) % 12 * 33 + 100;
      this[mest].renimo2 = buin[i][1];
      this[mest].rere = i;
      if(i < 7)
      {
         this[mest].renimo1 = "４年";
      }
      else if(i < 13)
      {
         this[mest].renimo1 = "３年";
      }
      else if(i < 19)
      {
         this[mest].renimo1 = "２年";
      }
      else
      {
         this[mest].renimo1 = "１年";
      }
      i++;
   }
};
rendasi = function()
{
   i = 1;
   while(i < 25)
   {
      mest = "renhyo" + i;
      karikega = Math.floor(buin[i][18] / 30);
      this[mest].renimo3.text = kegaaru[karikega];
      this[mest].renimo3.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].renimo4 = "";
      }
      else
      {
         this[mest].renimo4 = buin[i][19];
      }
      marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
      if(marusuk < -61)
      {
         marusuk = -61;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      this[mest].rensan = koremoji[buin[i][30]];
      if(buin[i][28] == 0)
      {
         this[mest].renimo5.text = "休";
         this[mest].renimo5.textColor = 16711680;
      }
      else
      {
         this[mest].renimo5.text = buin[i][28];
         this[mest].renimo5.textColor = 0;
      }
      i++;
   }
   tugi1 = "";
   tugi2 = "";
   tugi3 = "";
   tugi4 = "";
   tugi5 = "";
   tugi6 = "";
   i = 1;
   while(i < 6)
   {
      if(kihon[nite + i + 100] < 3)
      {
         if(kihon[2] > 77 && kihon[2] < 91)
         {
            tugi1 = "（新年度）";
            tugi2 = "まで　あと";
            tugi3 = 91 - kihon[2] + "日";
         }
         else
         {
            switch(taitai[nite + i])
            {
               case 101:
                  tugi1 = "記録会　1500m";
                  break;
               case 102:
                  tugi1 = "記録会　5000m";
                  break;
               case 103:
                  tugi1 = "記録会　10000m";
                  break;
               case 104:
                  tugi1 = "記録会　ハーフ";
                  break;
               case 19:
                  tugi1 = "２部駅伝";
                  break;
               case 31:
                  tugi1 = "インカレ";
                  break;
               case 24:
                  tugi1 = "クロカン";
                  break;
               case 25:
                  tugi1 = "ハーフ";
                  break;
               case 60:
                  tugi1 = "（新年度）";
                  break;
               default:
                  tugi1 = ekinama[taitai[nite + i]] + "駅伝";
            }
            tugi2 = "まで　あと";
            if(nittei[nite + i] - kihon[2] > 0)
            {
               tugi3 = nittei[nite + i] - kihon[2] + "日";
            }
            else
            {
               tugi3 = 365 + nittei[nite + i] - kihon[2] + "日";
            }
            pipi = i + 1;
            i = 6;
            p = pipi;
            while(p < 7)
            {
               if(kihon[nite + p + 100] < 3)
               {
                  switch(taitai[nite + p])
                  {
                     case 101:
                        tugi4 = "記録会　1500m";
                        break;
                     case 102:
                        tugi4 = "記録会　5000m";
                        break;
                     case 103:
                        tugi4 = "記録会　10000m";
                        break;
                     case 104:
                        tugi4 = "記録会　ハーフ";
                        break;
                     case 19:
                        tugi4 = "２部駅伝";
                        break;
                     case 31:
                        tugi4 = "インカレ";
                        break;
                     case 24:
                        tugi4 = "クロカン";
                        break;
                     case 25:
                        tugi4 = "ハーフ";
                        break;
                     case 60:
                        tugi4 = "（新年度）";
                        break;
                     default:
                        tugi4 = ekinama[taitai[nite + p]] + "駅伝";
                  }
                  tugi5 = "まで　あと";
                  if(nittei[nite + p] - kihon[2] > 0)
                  {
                     tugi6 = nittei[nite + p] - kihon[2] + "日";
                  }
                  else
                  {
                     tugi6 = 365 + nittei[nite + p] - kihon[2] + "日";
                  }
                  p = 7;
               }
               p++;
            }
         }
      }
      i++;
   }
};
renkesi = function()
{
   i = 1;
   while(i < 25)
   {
      mest = "renhyo" + i;
      this[mest].removeMovieClip();
      i++;
   }
};
sekokesi = function()
{
   i = 1;
   while(i < 101)
   {
      geure = "kiroko" + i;
      this[geure].removeMovieClip();
      i++;
   }
};
