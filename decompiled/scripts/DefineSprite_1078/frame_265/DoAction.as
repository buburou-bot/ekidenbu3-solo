hiduke4();
hiddu = hidukeire(nittei[kiromi]);
if(kiromi == 38)
{
   ekina = ekinama[18] + "駅伝";
   erer1 = sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][58] + "位";
   erer2 = ekidenire(sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][38]);
}
else
{
   ekina = ekinama[taitai[kiromi]] + "駅伝";
   erer1 = sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][ekikuka[taitai[kiromi]] + 50] + "位";
   erer2 = ekidenire(sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][ekikuka[taitai[kiromi]] + 30]);
}
trace(kiromi);
i = 1;
while(i < 11)
{
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("記録駅区");
   this[mest]._x = 0;
   this[mest]._y = i * 27 + 175;
   if(taitai[kiromi] < 17)
   {
      if(i <= ekikuka[taitai[kiromi]])
      {
         this[mest].krk1 = i + "区";
         this[mest].krk8 = kiroire(kukajo[taitai[kiromi] * 10 + i - 10][7]);
         this[mest].krk2 = sanji[sune2 * 24 - 2][taitai[kiromi]][i];
         this[mest].krk3 = sanji[sune2 * 24 - 2][taitai[kiromi]][i + 10];
         this[mest].krk5 = ekidenire(sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][i]);
         this[mest].krk4 = "区間" + sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][i + 20] + "位";
      }
   }
   else if(i < 9)
   {
      this[mest].krk1 = i + "区";
      this[mest].krk8 = "12.0km";
      this[mest].krk2 = sanji[sune2 * 24 - 2][18][i];
      this[mest].krk3 = sanji[sune2 * 24 - 2][18][i + 10];
      this[mest].krk5 = ekidenire(sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][i]);
      this[mest].krk4 = "区間" + sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][i + 20] + "位";
   }
   i++;
}
