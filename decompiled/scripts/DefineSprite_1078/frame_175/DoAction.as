i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[18][i][kukamo + 10]]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[18][sanji[18][i][kukamo + 10]][kukamo]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[18][sanji[18][1][kukamo + 10]][kukamo] - sanji[18][sanji[18][i][kukamo + 10]][kukamo]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[18][sanji[18][1][kukamo + 10]][kukamo] - sanji[18][sanji[18][i][kukamo + 10]][kukamo]) - samin[i] * 60);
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
   this.kukanclip[mest].kohi5 = "";
   this.kukanclip[mest].kohi6.text = "";
   if(imakuka == 8)
   {
      if(kukamo == 10)
      {
         this.kukanclip.ekiko1.kohi5 = "+100pt";
         this.kukanclip.ekiko2.kohi5 = "+60pt";
         this.kukanclip.ekiko3.kohi5 = "+40pt";
         this.kukanclip.ekiko4.kohi5 = "+30pt";
         this.kukanclip.ekiko5.kohi5 = "+20pt";
         this.kukanclip.ekiko6.kohi5 = "+10pt";
      }
   }
   i++;
}
