if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
hiddu = hidukeire(kihon[2]);
ekina = ekinama[18] + "駅伝";
ekinaku = imakuka - 1 + "区";
kyorih1 = "12.0km";
mepo = 12 * (imakuka - 1);
kyorih2 = "計　" + kiroire(mepo);
samin = [];
sasec = [];
i = 1;
while(i < 21)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[20][i][imakuka + 39] + 16]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[20][sanji[20][i][imakuka + 39]][imakuka + 29]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[20][sanji[20][1][imakuka + 39]][imakuka + 29] - sanji[20][sanji[20][i][imakuka + 39]][imakuka + 29]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[20][sanji[20][1][imakuka + 39]][imakuka + 29] - sanji[20][sanji[20][i][imakuka + 39]][imakuka + 29]) - samin[i] * 60);
      if(sasec[i] < 10)
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + ".0" + sasec[i];
      }
      else
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + "." + sasec[i];
      }
   }
   else
   {
      this.kukanclip[mest].kohi4 = "";
   }
   if(imakuka == 2)
   {
      this.kukanclip[mest].kohi6.text = "";
   }
   else if(sanji[20][sanji[20][i][imakuka + 39]][imakuka + 49] > sanji[20][sanji[20][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↓";
      this.kukanclip[mest].kohi6.textColor = 255;
   }
   else if(sanji[20][sanji[20][i][imakuka + 39]][imakuka + 49] < sanji[20][sanji[20][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↑";
      this.kukanclip[mest].kohi6.textColor = 16711680;
   }
   else
   {
      this.kukanclip[mest].kohi6.text = "-";
      this.kukanclip[mest].kohi6.textColor = 16763955;
   }
   i++;
}
mest = "dest";
if(imakuka > kukaan)
{
   this[mest].gotoAndStop("なし");
}
else
{
   this[mest].gotoAndStop("区間の上");
   if(hag[imakuka] < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(hag[imakuka] < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(hag[imakuka] < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   this[mest].tuugi = "次走者";
   this[mest].krk2 = buin[hag[imakuka]][kihon[4]];
   this[mest].krk11 = sijimoji[buin[hag[imakuka]][32]];
   karikega = Math.floor(buin[hag[imakuka]][18] / 30);
   this[mest].krk8.text = kegaaru[karikega];
   this[mest].krk8.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk9 = "";
   }
   else
   {
      this[mest].krk9 = buin[hag[imakuka]][19];
   }
   marusuk = (100 - buin[hag[imakuka]][21] - buin[hag[imakuka]][23]) / 2 - buin[hag[imakuka]][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
}
