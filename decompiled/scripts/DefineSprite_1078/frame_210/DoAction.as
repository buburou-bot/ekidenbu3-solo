if(sune < 10)
{
   ankene = "0" + sune + "年度　スケジュール";
}
else
{
   ankene = sune + "年度　スケジュール";
}
i = 1;
while(i < 40)
{
   this.sukejuru.attachMovie("suhhyo","suhyo" + i,6000 + i);
   mest = "suhyo" + i;
   this.sukejuru[mest]._x = 0;
   this.sukejuru[mest]._y = i * 28 - 62;
   switch(kihon[60 + sune2 * 40 + i])
   {
      case 1:
         this.sukejuru[mest].gotoAndStop("記録会");
         this.sukejuru[mest].suuh4.textColor = 10066329;
         this.sukejuru[mest].suuh3.textColor = 255;
         break;
      case 2:
         this.sukejuru[mest].gotoAndStop("２部");
         break;
      case 3:
         this.sukejuru[mest].gotoAndStop("記録会");
         this.sukejuru[mest].suuh3.textColor = 10066329;
         this.sukejuru[mest].suuh4.textColor = 16711680;
         break;
      case 4:
         this.sukejuru[mest].gotoAndStop("３部");
         break;
      case 5:
         this.sukejuru[mest].gotoAndStop("４部");
         break;
      case 6:
         this.sukejuru[mest].gotoAndStop("４部");
         break;
      case 7:
         this.sukejuru[mest].gotoAndStop("１部");
         if(i == 38)
         {
            this.sukejuru[mest].suuh4 = sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][58] + "位";
         }
         else
         {
            this.sukejuru[mest].suuh4 = sanji[sune2 * 24 + taitai[i] - 23][kihon[30 + sune2]][ekikuka[taitai[i]] + 50] + "位";
         }
         break;
      case 8:
         this.sukejuru[mest].gotoAndStop("５部");
         break;
      case 9:
         this.sukejuru[mest].gotoAndStop("６部");
   }
   this.sukejuru[mest].taba = i;
   this.sukejuru[mest].suuh1 = hidukeire(nittei[i]);
   if(i == 29)
   {
      this.sukejuru[mest].suuh1 = "1月2,3日";
   }
   switch(taitai[i])
   {
      case 101:
         this.sukejuru[mest].suuh2 = "記録会　1500m";
         break;
      case 102:
         this.sukejuru[mest].suuh2 = "記録会　5000m";
         break;
      case 103:
         this.sukejuru[mest].suuh2 = "記録会　10000m";
         break;
      case 104:
         this.sukejuru[mest].suuh2 = "記録会　ハーフ";
         break;
      case 31:
         this.sukejuru[mest].suuh2 = "インカレ";
         break;
      case 24:
         this.sukejuru[mest].suuh2 = "クロカン";
         break;
      case 25:
         this.sukejuru[mest].suuh2 = "ハーフ";
         break;
      case 19:
         this.sukejuru[mest].suuh2 = "２部　駅伝";
         break;
      default:
         this.sukejuru[mest].suuh2 = ekinama[taitai[i]] + "駅伝";
   }
   i++;
}
