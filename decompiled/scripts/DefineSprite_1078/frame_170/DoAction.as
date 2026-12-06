i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(tuika[2][sanji[kukamo + 1][i][imakuka + 9]] == 36)
   {
      this.kukanclip[mest].kohi2 = buin[hag[imakuka - 1]][kihon[4]];
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[kukamo + 1][i][imakuka + 9]]][0];
   }
   this.kukanclip[mest].kohi3 = ekidenire(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 9]][imakuka - 1]);
   this.kukanclip[mest].kohi4 = "";
   this.kukanclip[mest].kohi5 = "";
   this.kukanclip[mest].kohi6.text = "";
   i++;
}
switch(kukamo)
{
   case 1:
   case 3:
   case 4:
   case 12:
   case 13:
   case 14:
   case 15:
      this.kukanclip.ekiko1.kohi4 = "+5pt　";
      break;
   case 2:
   case 6:
   case 7:
   case 8:
   case 9:
   case 10:
   case 16:
      this.kukanclip.ekiko1.kohi4 = "+7pt　";
      break;
   case 11:
      this.kukanclip.ekiko1.kohi4 = "+10pt　";
      this.kukanclip.ekiko2.kohi4 = "+5pt　";
      this.kukanclip.ekiko3.kohi4 = "+2pt　";
      break;
   case 5:
      this.kukanclip.ekiko1.kohi4 = "+12pt　";
      this.kukanclip.ekiko2.kohi4 = "+9pt　";
      this.kukanclip.ekiko3.kohi4 = "+6pt　";
      this.kukanclip.ekiko4.kohi4 = "+4pt　";
      this.kukanclip.ekiko5.kohi4 = "+2pt　";
}
