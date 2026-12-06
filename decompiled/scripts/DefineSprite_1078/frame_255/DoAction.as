i = 1;
while(i < 61)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   this.kukanclip[mest].kohi1 = i + "位";
   if(ikaima < 5)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][ikaima * 2 + 9][i]]][0];
      this.kukanclip[mest].kohi3 = trackire(sanji[sune2 * 24 - 3][ikaima * 2 + 10][i]);
      if(ikaima == 4)
      {
         this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][ikaima * 2 + 10][i]);
      }
   }
   else if(i < 21)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][19][i]]][0];
      this.kukanclip[mest].kohi3 = Math.floor(sanji[sune2 * 24 - 3][20][sanji[sune2 * 24 - 3][19][i] - 16] / 10);
   }
   else
   {
      this.kukanclip[mest].kohi2 = "---";
      this.kukanclip[mest].kohi3 = "---";
   }
   i++;
}
switch(ikaima)
{
   case 1:
      inkana = "1500m";
      break;
   case 2:
      inkana = "5000m";
      break;
   case 3:
      inkana = "10000m";
      break;
   case 4:
      inkana = "ハーフ";
      break;
   case 5:
      inkana = "総合スコア";
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
kareue = "インカレ２部";
