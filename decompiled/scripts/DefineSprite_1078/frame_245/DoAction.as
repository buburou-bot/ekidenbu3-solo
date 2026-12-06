if(kiromi < 14)
{
   kiromi2 = kiromi;
}
else if(kiromi < 22)
{
   kiromi2 = kiromi - 6;
}
else if(kiromi < 29)
{
   kiromi2 = kiromi - 11;
}
else if(kiromi == 31)
{
   kiromi2 = 18;
}
else
{
   kiromi2 = 19;
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].etto = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 300 + 40;
   this[mest]._y = (i - 1) % 12 * 31 + 85;
   this[mest].gotoAndStop("記録会");
   if(kihon[4] == 1)
   {
      this[mest].krk2 = sanji[sune2 * 24 - 5][kiromi2][i + 24];
   }
   else
   {
      this[mest].krk2 = sanji[sune2 * 24 - 5][kiromi2][i + 48];
   }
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
   if(sanji[sune2 * 24 - 5][kiromi2][i] == 599999)
   {
      this[mest].krk3 = "---";
   }
   else
   {
      switch(taitai[kiromi])
      {
         case 101:
            ankene = "記録会　1500m";
            this[mest].krk3 = trackire(sanji[sune2 * 24 - 5][kiromi2][i]);
            break;
         case 102:
            ankene = "記録会　5000m";
            this[mest].krk3 = trackire(sanji[sune2 * 24 - 5][kiromi2][i]);
            break;
         case 103:
            ankene = "記録会　10000m";
            this[mest].krk3 = trackire(sanji[sune2 * 24 - 5][kiromi2][i]);
            break;
         case 104:
            ankene = "ハーフ";
            this[mest].krk3 = roadire(sanji[sune2 * 24 - 5][kiromi2][i]);
      }
   }
   i++;
}
