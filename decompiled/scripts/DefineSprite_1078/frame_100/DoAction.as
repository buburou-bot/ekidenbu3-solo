i = 1;
while(i < 25)
{
   mest = "kiroko" + i;
   this[mest].gotoAndStop("記録会");
   this[mest]._y -= 30;
   if(derenai[i] == 1)
   {
      this[mest].krk3 = "---";
      karitime[i] = 599999;
   }
   else
   {
      if(buin[i][21] > 20)
      {
         karihiro = (buin[i][21] - 20) * 2;
      }
      else
      {
         karihiro = 0;
      }
      karisupi = buin[i][11] - karihiro;
      karisuta = buin[i][12] - karihiro;
      karisesi = buin[i][13] - karihiro;
      switch(taitai[nite + 1])
      {
         case 101:
            takiai = "記録会　　　1500m";
            berus2 = Math.floor(21250 + (500 - karisesi) * 1 + (500 - karisuta) * 1.5 + (500 - karisupi) * 5);
            if(buin[i][11] > 300)
            {
               berus2 += Math.floor(buin[i][11] - 300) * 2;
            }
            kariben = [i];
            imaakyo = 1.5;
            imareki = 21;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = trackire(karitime[i]);
            break;
         case 102:
            takiai = "記録会　　　5000m";
            berus2 = Math.floor(78000 + (500 - karisesi) * 6 + (500 - karisuta) * 7 + (500 - karisupi) * 14);
            kariben = [i];
            imaakyo = 5;
            imareki = 22;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = trackire(karitime[i]);
            break;
         case 103:
            takiai = "記録会　　　10000m";
            berus2 = Math.floor(162000 + (500 - karisesi) * 20 + (500 - karisuta) * 20 + (500 - karisupi) * 20);
            kariben = [i];
            imaakyo = 10;
            imareki = 23;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = trackire(karitime[i]);
            break;
         case 104:
            takiai = "記録会　　　ハーフ";
            berus2 = Math.floor(3580 + (500 - karisesi) * 0.5 + (500 - karisuta) * 0.45 + (500 - karisupi) * 0.3);
            kariben = [i];
            imaakyo = 21.1;
            imareki = 24;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = roadire(karitime[i]);
      }
      this[mest].krk4 = "";
      if(karitime[i] < buin[i][taitai[nite + 1] - 68])
      {
         buin[i][taitai[nite + 1] - 68] = karitime[i];
         buin[i][taitai[nite + 1] - 64] = kihon[1] * 1000 + kihon[2];
         this[mest].krk4 = "◎";
         buin[i][22] -= 3;
         imabest[i] = 1;
         rekidaiire();
      }
      p = 100;
      while(p > 1)
      {
         buin[i][p * 4 + 97] = buin[i][p * 4 + 93];
         buin[i][p * 4 + 98] = buin[i][p * 4 + 94];
         buin[i][p * 4 + 99] = buin[i][p * 4 + 95];
         buin[i][p * 4 + 100] = buin[i][p * 4 + 96];
         p--;
      }
      buin[i][101] = kihon[1] * 1000 + kihon[2];
      buin[i][102] = karitime[i];
      buin[i][103] = taitai[nite + 1] + 100;
      buin[i][104] = imabest[i];
   }
   if(nite + 1 < 14)
   {
      sanji[19][nite + 1][i] = karitime[i];
      sanji[19][nite + 1][i + 24] = buin[i][1];
      sanji[19][nite + 1][i + 48] = buin[i][2];
   }
   else if(nite + 1 < 22)
   {
      sanji[19][nite - 5][i] = karitime[i];
      sanji[19][nite - 5][i + 24] = buin[i][1];
      sanji[19][nite - 5][i + 48] = buin[i][2];
   }
   else if(nite + 1 < 29)
   {
      sanji[19][nite - 10][i] = karitime[i];
      sanji[19][nite - 10][i + 24] = buin[i][1];
      sanji[19][nite - 10][i + 48] = buin[i][2];
   }
   else if(nite + 1 == 31)
   {
      sanji[19][18][i] = karitime[i];
      sanji[19][18][i + 24] = buin[i][1];
      sanji[19][18][i + 48] = buin[i][2];
   }
   else
   {
      sanji[19][19][i] = karitime[i];
      sanji[19][19][i + 24] = buin[i][1];
      sanji[19][19][i + 48] = buin[i][2];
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
