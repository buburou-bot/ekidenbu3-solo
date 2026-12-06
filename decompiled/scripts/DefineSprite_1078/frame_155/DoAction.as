kukan = [];
jiku = [];
hag = [];
i = 1;
while(i < 11)
{
   jiku[i] = 1;
   i++;
}
i = 1;
while(i < 25)
{
   kukan[i] = 0;
   i++;
}
i = 1;
while(i <= kukaan)
{
   jiku[i] = 0;
   i++;
}
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,6100 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("駅伝選び");
   this[mest].kahen.text = "不参加";
   this[mest].kahen.textColor = 16711680;
   this[mest].kariku = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 320 + 10;
   this[mest]._y = (i - 1) % 12 * 31 + 90;
   this[mest].krk2 = buin[i][kihon[4]];
   if(i < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(i < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(i < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   karikega = Math.floor(buin[i][18] / 30);
   this[mest].krk6.text = kegaaru[karikega];
   this[mest].krk6.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk7 = "";
   }
   else
   {
      this[mest].krk7 = buin[i][19];
   }
   this[mest].krk3.text = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
   marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
   i++;
}
yosenkai = "区間オーダーを決めてください";
ekina = ekinama[kukamo] + "駅伝";
nokori = "全" + kukaan + "区間";
this.yosenok.gotoAndStop("だめ");
boosa = function()
{
   bansr = 0;
   p = 1;
   while(p <= kukaan)
   {
      if(jiku[p] < 1)
      {
         imanoku = p;
         imanank = imanoku + "区？";
         bansr = 1;
         break;
      }
      p++;
   }
   if(bansr == 0)
   {
      imanank = "";
      imanoku = 0;
   }
};
boosa();
maedasi = kihon[19];
