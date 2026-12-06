rentugi = [];
karitime = [];
imabest = [];
derenai = [];
i = 1;
while(i < 25)
{
   derenai[i] = 0;
   imabest[i] = 0;
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].etto = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 300 + 40;
   this[mest]._y = (i - 1) % 12 * 31 + 85;
   this[mest].gotoAndStop("記録選び");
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
   this[mest].krk5.text = "出場";
   this[mest].krk5.textColor = 0;
   if(kihon[14] == 1)
   {
      if(buin[i][18] > 119)
      {
         derenai[i] = 1;
         this[mest].krk5.text = "欠場";
         this[mest].krk5.textColor = 16711680;
      }
   }
   buin[i][32] = buin[i][31];
   this[mest].krk11 = sijimoji[buin[i][32]];
   karikega = Math.floor(buin[i][18] / 30);
   this[mest].krk8.text = kegaaru[karikega];
   this[mest].krk8.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk9 = "";
   }
   else
   {
      this[mest].krk9 = buin[i][19];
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
switch(taitai[nite + 1])
{
   case 101:
      takiai = "記録会　　　1500m";
      break;
   case 102:
      takiai = "記録会　　　5000m";
      break;
   case 103:
      takiai = "記録会　　　10000m";
      break;
   case 104:
      takiai = "記録会　　　ハーフ";
}
sitei1 = sijimoji[0];
sitei2 = sijimoji[1];
sitei3 = sijimoji[2];
sitei4 = sijimoji[3];
