karitime = [];
karisou = [];
sub = [];
seizon = [];
eins = [];
if(taitai[nite + 1] < 17)
{
   dres = (kukamo - 1) * 10 + imakuka;
   i = 1;
   while(i < 17)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      karisou[i] = 0;
      if(kihon[6] == i)
      {
         if(buin[hag[imakuka]][21] > 20)
         {
            karihiro = (buin[hag[imakuka]][21] - 20) * 2;
         }
         else
         {
            karihiro = 0;
         }
         karihiro = karihiro + buin[hag[imakuka]][22] + buin[hag[imakuka]][23];
         karisupi = buin[hag[imakuka]][11] - karihiro;
         karisuta = buin[hag[imakuka]][12] - karihiro;
         karisesi = buin[hag[imakuka]][13] - karihiro;
         berus = Math.floor(kukajo[dres][0] + (500 - karisupi) * kukajo[dres][1] + (500 - karisuta) * kukajo[dres][2] + (500 - karisesi) * kukajo[dres][3]);
         berus2 = Math.floor(berus + (6 - Math.floor(buin[hag[imakuka]][25])) * kukajo[dres][4] + (6 - Math.floor(buin[hag[imakuka]][26])) * kukajo[dres][5] * 0.5);
         kariben = hag[imakuka];
         imaakyo = kukajo[dres][7];
         sijiire();
         karitime[kihon[6]] = berus3;
         sanji[kukamo + 1][i][imakuka] = karitime[kihon[6]];
         if(karitime[kihon[6]] < tuitui[kukamo][imakuka + 10])
         {
            tuitui[kukamo][imakuka + 10] = karitime[kihon[6]];
            tuitui[kukamo][imakuka + 20] = kihon[1];
            tuitui[kukamo][imakuka + 30] = buin[hag[imakuka]][1];
            tuitui[kukamo][imakuka + 40] = buin[hag[imakuka]][2];
         }
         sanji[22][kukamo][imakuka] = buin[hag[imakuka]][1];
         sanji[22][kukamo][imakuka + 10] = buin[hag[imakuka]][2];
      }
      else
      {
         karitime[i] = kukajo[dres][0] * ((daikijo[tuika[2][i]][kukajo[dres][6] * 2 - 1] + tuika[4][tuika[2][i]] * 0.3 + (i - 1) * 0.25) * 0.01) + kukajo[dres][0];
         sanji[kukamo + 1][i][imakuka] = Math.floor(Math.random() * 0.02 * daikijo[tuika[2][i]][kukajo[dres][6] * 2] * karitime[i] + karitime[i] * (1 - 0.01 * daikijo[tuika[2][i]][kukajo[dres][6] * 2]));
      }
      p = 1;
      while(p <= imakuka)
      {
         karisou[i] += sanji[kukamo + 1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 17)
   {
      p = 1;
      while(p < 17)
      {
         if(seizon[tuika[3][p]] == 1)
         {
            if(karisou[tuika[3][p]] < sub[i])
            {
               eins[i] = tuika[3][p];
               sub[i] = karisou[tuika[3][p]];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[kukamo + 1][i][imakuka + 30] = karisou[i];
      sanji[kukamo + 1][i][imakuka + 40] = eins[i];
      sanji[kukamo + 1][eins[i]][imakuka + 50] = i;
      i++;
   }
   i = 1;
   while(i < 17)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      i++;
   }
   i = 1;
   while(i < 17)
   {
      p = 1;
      while(p < 17)
      {
         if(seizon[tuika[3][p]] == 1)
         {
            if(sanji[kukamo + 1][tuika[3][p]][imakuka] < sub[i])
            {
               eins[i] = tuika[3][p];
               sub[i] = sanji[kukamo + 1][tuika[3][p]][imakuka];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[kukamo + 1][i][imakuka + 10] = eins[i];
      sanji[kukamo + 1][eins[i]][imakuka + 20] = i;
      i++;
   }
   if(sanji[kukamo + 1][kihon[6]][imakuka + 20] == 1)
   {
      tuitui[kukamo][imakuka + 50]++;
      kihon[58]++;
   }
   gppoiire();
   if(imakuka == kukaan)
   {
      i = 1;
      while(i < 11)
      {
         tuika[1][sanji[kukamo + 1][i][imakuka + 40]] += ekipoi[kukamo][i];
         i++;
      }
      i = 1;
      while(i < 17)
      {
         sanji[1][i][kukamo] = tuika[1][i];
         i++;
      }
      if(kihon[6] < 17)
      {
         tuitui[kukamo][4]++;
         if(sanji[kukamo + 1][kihon[6]][imakuka + 50] == 1)
         {
            tuitui[kukamo][5]++;
            kihon[55]++;
            kihon[57]++;
         }
         if(sanji[kukamo + 1][kihon[6]][imakuka + 50] < tuitui[kukamo][3])
         {
            tuitui[kukamo][3] = sanji[kukamo + 1][kihon[6]][imakuka + 50];
         }
         if(sanji[kukamo + 1][kihon[6]][imakuka + 30] < tuitui[kukamo][1])
         {
            tuitui[kukamo][1] = sanji[kukamo + 1][kihon[6]][imakuka + 30];
            tuitui[kukamo][2] = kihon[1];
         }
         if(sanji[kukamo + 1][kihon[6]][imakuka + 50] <= kihon[31])
         {
            i = 1;
            while(i < 25)
            {
               buin[i][22] -= Math.floor(Math.random() * 8);
               i++;
            }
         }
         else
         {
            i = 1;
            while(i < 25)
            {
               buin[i][22] += Math.floor(Math.random() * 8);
               i++;
            }
         }
      }
   }
   kukanptire();
   imakuka++;
   if(kihon[6] < 17)
   {
      i = 1;
      while(i < 17)
      {
         this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
         mest = "ekiko" + i;
         this.kukanclip[mest]._x = 0;
         this.kukanclip[mest]._y = i * 35 + 40;
         this.kukanclip[mest].gotoAndStop(1);
         if(kihon[6] == i)
         {
            p = 100;
            while(p > 1)
            {
               buin[hag[imakuka - 1]][p * 4 + 97] = buin[hag[imakuka - 1]][p * 4 + 93];
               buin[hag[imakuka - 1]][p * 4 + 98] = buin[hag[imakuka - 1]][p * 4 + 94];
               buin[hag[imakuka - 1]][p * 4 + 99] = buin[hag[imakuka - 1]][p * 4 + 95];
               buin[hag[imakuka - 1]][p * 4 + 100] = buin[hag[imakuka - 1]][p * 4 + 96];
               p--;
            }
            buin[hag[imakuka - 1]][101] = kihon[1] * 1000 + kihon[2];
            buin[hag[imakuka - 1]][102] = karitime[i];
            buin[hag[imakuka - 1]][103] = dres;
            buin[hag[imakuka - 1]][104] = sanji[kukamo + 1][i][imakuka + 19];
            buin[hag[imakuka - 1]][51]++;
            buin[hag[imakuka - 1]][52] += kukajo[dres][7];
            if(karitime[i] < kukajo[dres][8])
            {
               buin[hag[imakuka - 1]][53] += kukajo[dres][8] - karitime[i];
            }
            if(sanji[kukamo + 1][i][imakuka + 19] == 1)
            {
               buin[hag[imakuka - 1]][54]++;
            }
         }
         i++;
      }
      nextFrame();
   }
}
else
{
   i = 1;
   while(i < 21)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      karisou[i] = 0;
      if(kihon[6] == i + 16)
      {
         if(buin[hag[imakuka]][21] > 20)
         {
            karihiro = (buin[hag[imakuka]][21] - 20) * 2;
         }
         else
         {
            karihiro = 0;
         }
         karihiro = karihiro + buin[hag[imakuka]][22] + buin[hag[imakuka]][23];
         karisupi = buin[hag[imakuka]][11] - karihiro;
         karisuta = buin[hag[imakuka]][12] - karihiro;
         karisesi = buin[hag[imakuka]][13] - karihiro;
         berus = Math.floor(1970 + (500 - karisupi) * 0.24 + (500 - karisuta) * 0.25 + (500 - karisesi) * 0.24);
         berus2 = Math.floor(berus);
         kariben = hag[imakuka];
         imaakyo = 12;
         sijiire();
         karitime[kihon[6] - 16] = berus3;
         sanji[20][i][imakuka] = karitime[kihon[6] - 16];
         if(karitime[kihon[6] - 16] < tuitui[kukamo][imakuka + 10])
         {
            tuitui[kukamo][imakuka + 10] = karitime[kihon[6] - 16];
            tuitui[kukamo][imakuka + 20] = kihon[1];
            tuitui[kukamo][imakuka + 30] = buin[hag[imakuka]][1];
            tuitui[kukamo][imakuka + 40] = buin[hag[imakuka]][2];
         }
         sanji[22][kukamo][imakuka] = buin[hag[imakuka]][1];
         sanji[22][kukamo][imakuka + 10] = buin[hag[imakuka]][2];
      }
      else
      {
         karitime[i] = 1970 * ((daikijo[tuika[2][i + 16]][(imakuka + 7) * 2 - 1] + (i + 15) * (0.15 + i * 0.01)) * 0.01) + 1970 + Math.random() * 40;
         sanji[20][i][imakuka] = Math.floor(Math.random() * 0.02 * daikijo[tuika[2][i + 16]][(imakuka + 7) * 2] * karitime[i] + karitime[i] * (1 - 0.01 * daikijo[tuika[2][i + 16]][(imakuka + 7) * 2]));
      }
      p = 1;
      while(p <= imakuka)
      {
         karisou[i] += sanji[20][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 21)
   {
      p = 1;
      while(p < 21)
      {
         if(seizon[p] == 1)
         {
            if(karisou[p] < sub[i])
            {
               eins[i] = p;
               sub[i] = karisou[p];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[20][i][imakuka + 30] = karisou[i];
      sanji[20][i][imakuka + 40] = eins[i];
      sanji[20][eins[i]][imakuka + 50] = i;
      i++;
   }
   i = 1;
   while(i < 21)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      i++;
   }
   i = 1;
   while(i < 21)
   {
      p = 1;
      while(p < 21)
      {
         if(seizon[p] == 1)
         {
            if(sanji[20][p][imakuka] < sub[i])
            {
               eins[i] = p;
               sub[i] = sanji[20][p][imakuka];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[20][i][imakuka + 10] = eins[i];
      sanji[20][eins[i]][imakuka + 20] = i;
      i++;
   }
   if(sanji[20][kihon[6] - 16][imakuka + 20] == 1)
   {
      tuitui[kukamo][imakuka + 50]++;
   }
   if(imakuka == kukaan)
   {
      i = 1;
      while(i < 21)
      {
         tuika[1][i + 16] = tuika[2][sanji[20][i][imakuka + 40] + 16];
         i++;
      }
      if(kihon[6] > 16)
      {
         tuitui[kukamo][4]++;
         if(sanji[20][kihon[6] - 16][imakuka + 50] == 1)
         {
            tuitui[kukamo][5]++;
         }
         if(sanji[20][kihon[6] - 16][imakuka + 50] < tuitui[kukamo][3])
         {
            tuitui[kukamo][3] = sanji[20][kihon[6] - 16][imakuka + 50];
         }
         if(sanji[20][kihon[6] - 16][imakuka + 30] < tuitui[kukamo][1])
         {
            tuitui[kukamo][1] = sanji[20][kihon[6] - 16][imakuka + 30];
            tuitui[kukamo][2] = kihon[1];
         }
      }
   }
   imakuka++;
   if(kihon[6] > 16)
   {
      i = 1;
      while(i < 21)
      {
         this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
         mest = "ekiko" + i;
         this.kukanclip[mest]._x = 0;
         this.kukanclip[mest]._y = i * 35 + 40;
         this.kukanclip[mest].gotoAndStop(1);
         if(kihon[6] == i + 16)
         {
            p = 100;
            while(p > 1)
            {
               buin[hag[imakuka - 1]][p * 4 + 97] = buin[hag[imakuka - 1]][p * 4 + 93];
               buin[hag[imakuka - 1]][p * 4 + 98] = buin[hag[imakuka - 1]][p * 4 + 94];
               buin[hag[imakuka - 1]][p * 4 + 99] = buin[hag[imakuka - 1]][p * 4 + 95];
               buin[hag[imakuka - 1]][p * 4 + 100] = buin[hag[imakuka - 1]][p * 4 + 96];
               p--;
            }
            buin[hag[imakuka - 1]][101] = kihon[1] * 1000 + kihon[2];
            buin[hag[imakuka - 1]][102] = sanji[20][i][imakuka - 1];
            buin[hag[imakuka - 1]][103] = imakuka + 170;
            buin[hag[imakuka - 1]][104] = sanji[20][i][imakuka + 19];
            buin[hag[imakuka - 1]][51]++;
            buin[hag[imakuka - 1]][52] += 12;
            if(karitime[i] < 2189)
            {
               buin[hag[imakuka - 1]][53] += 2189 - karitime[i];
            }
            if(sanji[20][i][imakuka + 19] == 1)
            {
               buin[hag[imakuka - 1]][54]++;
            }
         }
         i++;
      }
      this.gotoAndStop("追加２");
   }
}
