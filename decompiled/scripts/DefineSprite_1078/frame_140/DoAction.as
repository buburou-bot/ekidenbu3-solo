ikatime = [];
sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 21200 + Math.floor((i - 1) / 3) * 50 + (i - 1) % 3 * 600 + Math.floor(Math.random() * 2000);
   }
   else
   {
      ikatime[i] = 22000 + Math.floor((i - 1) / 3) * 20 + (i - 1) % 3 * 450 + Math.floor(Math.random() * 800);
   }
   i++;
}
i = 1;
while(i < 21)
{
   sanji[21][20][i] = 0;
   i++;
}
i = 1;
while(i < 4)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(21250 + (500 - karisesi) * 1 + (500 - karisuta) * 1.5 + (500 - karisupi) * 5);
   if(buin[hag[i]][11] > 300)
   {
      berus2 += Math.floor(buin[hag[i]][11] - 300) * 2;
   }
   kariben = hag[i];
   imaakyo = 1.5;
   imareki = 21;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 7;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 4)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p)
      {
         if(ikatime[eins[i]] < buin[hag[p]][33])
         {
            buin[hag[p]][33] = ikatime[eins[i]];
            buin[hag[p]][37] = kihon[1] * 1000 + kihon[2];
            rekiinka();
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
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 211;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][11][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][12][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 77000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 2700 + Math.floor(Math.random() * 7000);
   }
   else
   {
      ikatime[i] = 80000 + Math.floor((i - 1) / 3) * 100 + (i - 1) % 3 * 1500 + Math.floor(Math.random() * 2000);
   }
   i++;
}
i = 4;
while(i < 7)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(78000 + (500 - karisesi) * 6 + (500 - karisuta) * 7 + (500 - karisupi) * 14);
   kariben = hag[i];
   imaakyo = 5;
   imareki = 22;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 3] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 4;
   while(p < 7)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 3)
      {
         if(ikatime[eins[i]] < buin[hag[p]][34])
         {
            buin[hag[p]][34] = ikatime[eins[i]];
            buin[hag[p]][38] = kihon[1] * 1000 + kihon[2];
            rekiinka();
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
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 212;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][13][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][14][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 161000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 4800 + Math.floor(Math.random() * 10500);
   }
   else
   {
      ikatime[i] = 165000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 1800 + Math.floor(Math.random() * 5000);
   }
   i++;
}
i = 7;
while(i < 10)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(162000 + (500 - karisesi) * 20 + (500 - karisuta) * 20 + (500 - karisupi) * 20);
   kariben = hag[i];
   imaakyo = 10;
   imareki = 23;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 6] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i];
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 7;
   while(p < 10)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 6)
      {
         if(ikatime[eins[i]] < buin[hag[p]][35])
         {
            buin[hag[p]][35] = ikatime[eins[i]];
            buin[hag[p]][39] = kihon[1] * 1000 + kihon[2];
            rekiinka();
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
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 213;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][15][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][16][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 3570 + Math.floor((i - 1) / 3) * 5 + (i - 1) % 3 * 150 + Math.floor(Math.random() * 200);
   }
   else
   {
      ikatime[i] = 3690 + Math.floor((i - 1) / 3) * 3 + (i - 1) % 3 * 90 + Math.floor(Math.random() * 120);
   }
   i++;
}
i = 10;
while(i < 13)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(3580 + (500 - karisesi) * 0.5 + (500 - karisuta) * 0.45 + (500 - karisupi) * 0.3);
   kariben = hag[i];
   imaakyo = 21.1;
   imareki = 24;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 9] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 40;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 10;
   while(p < 13)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 9)
      {
         if(ikatime[eins[i]] < buin[hag[p]][36])
         {
            buin[hag[p]][36] = ikatime[eins[i]];
            buin[hag[p]][40] = kihon[1] * 1000 + kihon[2];
            rekiinka();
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
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 214;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][17][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][18][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 17)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   i++;
}
i = 1;
while(i < 17)
{
   p = 1;
   while(p < 17)
   {
      if(seizon[p] == 1)
      {
         if(sanji[21][20][p] < sub[i])
         {
            eins[i] = p;
            sub[i] = sanji[21][20][p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 17)
{
   sanji[21][19][i] = eins[i];
   sanji[21][20][i] = 210000 - Math.floor(sanji[21][20][i] / 10);
   i++;
}
if(sanji[21][20][kihon[6]] > kihon[61])
{
   kihon[61] = sanji[21][20][kihon[6]];
}
i = 1;
while(i < 17)
{
   tuika[3][i] = sanji[21][19][i];
   i++;
}
i = 1;
while(i < 49)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   i++;
}
ikaima = 1;
