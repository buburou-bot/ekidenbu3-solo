kukan = [];
hag = [];
imanin = 0;
i = 1;
while(i < 25)
{
   kukan[i] = 0;
   i++;
}
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,6100 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("クロ選び");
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
yosenkai = "参加する部員を５人選んでください";
if(nite + 1 == 32)
{
   ekina = "クロカン";
}
else
{
   ekina = "ハーフ";
}
nokori = "";
this.yosenok.gotoAndStop("だめ");
imanank = "あと5人";
maedasi = kihon[19];
