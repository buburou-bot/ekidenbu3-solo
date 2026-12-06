kurotime = [];
ikatime = [];
sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 81)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   karisou[i] = 0;
   if(nite + 1 == 32)
   {
      if(Math.random() < 0.2)
      {
         kurotime[i] = 1380 + Math.floor((i - 1) / 5) * 3 + (i - 1) % 5 * 30 + Math.floor(Math.random() * 100);
      }
      else
      {
         kurotime[i] = 1440 + Math.floor((i - 1) / 5) * 2 + (i - 1) % 5 * 18 + Math.floor(Math.random() * 50);
      }
   }
   else
   {
      kurotime[i] = 3590 + Math.floor((i - 1) / 5) * 9 + (i - 1) % 5 * 40 + Math.floor(Math.random() * 120);
   }
   i++;
}
if(kihon[6] < 17)
{
   i = 1;
   while(i < 6)
   {
      if(buin[hag[i]][21] > 20)
      {
         karihiro = (buin[hag[i]][21] - 20) * 2;
      }
      else
      {
         karihiro = 0;
      }
      karisupi = buin[hag[i]][11] - karihiro;
      karisuta = buin[hag[i]][12] - karihiro;
      karisesi = buin[hag[i]][13] - karihiro;
      if(nite + 1 == 32)
      {
         berus = Math.floor(1390 + (500 - karisupi) * 0.2 + (500 - karisuta) * 0.16 + (500 - karisesi) * 0.2);
         berus2 = berus + (6 - Math.floor(buin[hag[i]][25])) * 6 + (6 - Math.floor(buin[hag[i]][26])) * 3;
      }
      else
      {
         berus2 = Math.floor(3590 + (500 - karisupi) * 0.3 + (500 - karisuta) * 0.45 + (500 - karisesi) * 0.5);
      }
      kariben = hag[i];
      if(nite + 1 == 32)
      {
         imaakyo = 12;
      }
      else
      {
         imaakyo = 21.1;
      }
      sijiire();
      kurotime[(kihon[6] - 1) * 5 + i] = berus3;
      i++;
   }
}
i = 1;
while(i < 81)
{
   p = 1;
   while(p < 81)
   {
      if(seizon[p] == 1)
      {
         if(kurotime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = kurotime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 81)
{
   p = 1;
   while(p < 6)
   {
      if(eins[i] == (kihon[6] - 1) * 5 + p)
      {
         if(nite > 32)
         {
            imareki = 24;
            if(kurotime[eins[i]] < buin[hag[p]][36])
            {
               buin[hag[p]][36] = kurotime[eins[i]];
               buin[hag[p]][40] = kihon[1] * 1000 + kihon[2];
               ikatime[eins[i]] = kurotime[eins[i]];
               rekiinka();
            }
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = kurotime[eins[i]];
         if(nite + 1 == 32)
         {
            buin[hag[p]][103] = 219;
            if(i == 1)
            {
               kihon[62]++;
            }
         }
         else
         {
            buin[hag[p]][103] = 220;
            if(i == 1)
            {
               kihon[63]++;
            }
         }
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 81)
{
   if(nite + 1 == 32)
   {
      sanji[21][1][i] = Math.floor((eins[i] - 1) / 5) + 1;
      sanji[21][2][i] = kurotime[eins[i]];
      if(i < 21)
      {
         tuika[1][sanji[21][1][i]] += kuropt[i];
      }
   }
   else
   {
      sanji[21][3][i] = Math.floor((eins[i] - 1) / 5) + 1;
      sanji[21][4][i] = kurotime[eins[i]];
      if(i < 21)
      {
         tuika[1][sanji[21][3][i]] += kuropt[i];
      }
   }
   i++;
}
if(kihon[6] < 17)
{
   i = 1;
   while(i < 81)
   {
      this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
      mest = "ekiko" + i;
      this.kukanclip[mest]._x = 0;
      this.kukanclip[mest]._y = i * 30 + 120;
      this.kukanclip[mest].gotoAndStop(4);
      i++;
   }
   nextFrame();
}
else
{
   rentuku();
   this.gotoAndPlay("練習");
}
