i = 1;
while(i < 101)
{
   if(irame == 1)
   {
      this.kojikiclip.attachMovie("kirokko","kiroko" + i,6000 + i);
   }
   mest = "kiroko" + i;
   this.kojikiclip[mest]._x = 20;
   this.kojikiclip[mest]._y = i * 25 + 40;
   this.kojikiclip[mest].gotoAndStop("個人履歴");
   this.kojikiclip[mest].krk1 = "";
   this.kojikiclip[mest].krk2 = "";
   this.kojikiclip[mest].krk3 = "";
   this.kojikiclip[mest].krk4 = "";
   this.kojikiclip[mest].krk5 = "";
   if(buin[irekata][i * 4 + 97] > 0)
   {
      this.kojikiclip[mest].krk1 = hiduke2(buin[irekata][i * 4 + 97]);
      switch(buin[irekata][i * 4 + 99])
      {
         case 201:
            this.kojikiclip[mest].krk2 = "記録会　1500m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 202:
            this.kojikiclip[mest].krk2 = "記録会　5000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 203:
            this.kojikiclip[mest].krk2 = "記録会　10000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 204:
            this.kojikiclip[mest].krk2 = "記録会　ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 211:
            this.kojikiclip[mest].krk2 = "インカレ１部1500m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 215:
            this.kojikiclip[mest].krk2 = "インカレ２部1500m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 212:
            this.kojikiclip[mest].krk2 = "インカレ１部5000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 216:
            this.kojikiclip[mest].krk2 = "インカレ２部5000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 213:
            this.kojikiclip[mest].krk2 = "インカレ１部10000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 217:
            this.kojikiclip[mest].krk2 = "インカレ２部10000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 214:
            this.kojikiclip[mest].krk2 = "インカレ１部ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 218:
            this.kojikiclip[mest].krk2 = "インカレ２部ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 219:
            this.kojikiclip[mest].krk2 = "クロカン";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 220:
            this.kojikiclip[mest].krk2 = "ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         default:
            this.kojikiclip[mest].krk2 = ekinama[Math.floor(buin[irekata][i * 4 + 99] / 10) + 1] + "駅伝";
            this.kojikiclip[mest].krk3 = ekidenire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = "区間" + buin[irekata][i * 4 + 100] + "位";
            this.kojikiclip[mest].krk5 = buin[irekata][i * 4 + 99] % 10 + "区";
            if(buin[irekata][i * 4 + 99] == 110)
            {
               this.kojikiclip[mest].krk2 = ekinama[11] + "駅伝";
               this.kojikiclip[mest].krk5 = "10区";
            }
      }
   }
   i++;
}
irame = 0;
mado1 = Math.floor((24 - irekata) / 6) + 1 + "年";
mado2 = buin[irekata][1];
mado3 = buin[irekata][2];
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
