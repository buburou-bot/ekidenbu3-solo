if(nite != 37)
{
   if(kihon[6] > 16)
   {
      if(imakuka > kukaan)
      {
         rentuku();
         this.gotoAndPlay("練習");
      }
      else
      {
         this.gotoAndPlay("総合１");
      }
   }
}
else if(kihon[6] < 17)
{
   if(imakuka > kukaan)
   {
      rentuku();
      this.gotoAndPlay("練習");
   }
   else
   {
      this.gotoAndPlay("総合１");
   }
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
ekina = ekinama[kukamo] + "駅伝";
ekinaku = imakuka - 1 + "区";
kyorih1 = kiroire(kukajo[dres][7]);
mepo = 0;
i = 1;
while(i < imakuka)
{
   mepo += kukajo[kukamo * 10 - 10 + i][7];
   i++;
}
kyorih2 = "計　" + kiroire(mepo);
samin = [];
sasec = [];
i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[kukamo + 1][i][imakuka + 39]]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 29]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[kukamo + 1][sanji[kukamo + 1][1][imakuka + 39]][imakuka + 29] - sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 29]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[kukamo + 1][sanji[kukamo + 1][1][imakuka + 39]][imakuka + 29] - sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 29]) - samin[i] * 60);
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
   else if(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 49] > sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↓";
      this.kukanclip[mest].kohi6.textColor = 255;
   }
   else if(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 49] < sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 48])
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
if(imakuka - 1 == kukaan)
{
   i = 1;
   while(i < 11)
   {
      mest = "ekiko" + i;
      if(ekipoi[kukamo][i] > 0)
      {
         this.kukanclip[mest].kohi5 = "+" + ekipoi[kukamo][i] + "pt";
      }
      i++;
   }
}
if(kukamo > 6 && kukamo < 11)
{
   eebo2.gotoAndStop("じーぴー");
}
if(kukamo == 11)
{
   if(imakuka > 6)
   {
      eebo2.gotoAndStop("復路");
   }
}
if(imakuka == 6)
{
   if(kukamo == 11)
   {
      this.kukanclip.ekiko1.kohi5 = "+60pt";
      this.kukanclip.ekiko2.kohi5 = "+40pt";
      this.kukanclip.ekiko3.kohi5 = "+30pt";
      this.kukanclip.ekiko4.kohi5 = "+20pt";
      this.kukanclip.ekiko5.kohi5 = "+10pt";
   }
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
