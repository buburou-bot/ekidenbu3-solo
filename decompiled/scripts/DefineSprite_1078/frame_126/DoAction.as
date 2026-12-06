i = 1;
while(i < 81)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(nite + 1 == 32)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][1][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[21][2][i]);
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][3][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[21][4][i]);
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
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
hiddu = hidukeire(kihon[2]);
if(nite + 1 == 32)
{
   ekina = "クロカン";
}
else
{
   ekina = "ハーフ";
}
