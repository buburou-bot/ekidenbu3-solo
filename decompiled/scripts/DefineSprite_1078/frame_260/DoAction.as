i = 1;
while(i < 81)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   this.kukanclip[mest].kohi1 = i + "位";
   if(kiromi == 32)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][1][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][2][i]);
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][3][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][4][i]);
   }
   if(i < 21)
   {
      this.kukanclip[mest].kohi5 = "+" + kuropt[i] + "pt";
   }
   else
   {
      this.kukanclip[mest].kohi5 = "";
   }
   i++;
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
if(kiromi == 32)
{
   ekina = "クロカン";
}
else
{
   ekina = "ハーフ";
}
