itigun = function()
{
   berut = Math.floor(((rebanda - 1) % 4 * 100 + 280 - buin[i][Math.floor((rebanda - 1) / 4) + 11]) / 5);
   if(berut < 0)
   {
      berut2 = 0;
   }
   else if(berut > 60)
   {
      berut2 = 60;
   }
   else
   {
      berut2 = berut;
   }
   if(buin[i][57] == 0)
   {
      berut2 = Math.floor(berut2 / 3);
   }
   buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 / 100;
   if(buin[i][18] < 60)
   {
      if(Math.random() < 0.05)
      {
         if(buin[i][Math.floor((rebanda - 1) / 4) + 11] < 400)
         {
            buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 * 6 / 100;
         }
         else
         {
            buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 * 2 / 100;
         }
         buin[i][18] += 10;
         trace(["ブースト" + i]);
      }
   }
   if(buin[i][11] < (rebanda - 1) % 4 * 100 + 150)
   {
      if(buin[i][11] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][11] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][12] < (rebanda - 1) % 4 * 100 + 150)
   {
      if(buin[i][12] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][12] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][13] < (rebanda - 1) % 4 * 100 + 150)
   {
      if(buin[i][13] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][13] += Math.floor(berut2 / 5) / 100;
      }
   }
   mahiro = matahue[rebanda] - 0.6 + berut / 10;
   if(mahiro > 5)
   {
      mahiro = Math.ceil(mahiro * 3 - 10);
   }
   else
   {
      mahiro = Math.ceil(mahiro);
   }
   buin[i][21] += mahiro;
};
nigun = function()
{
   berut = Math.floor(((rebanda - 1) % 4 * 100 + 180 - buin[i][Math.floor((rebanda - 1) / 4) + 11]) / 5);
   if(berut < 0)
   {
      berut2 = 0;
   }
   else if(berut > 60)
   {
      berut2 = 60;
   }
   else
   {
      berut2 = berut;
   }
   if(buin[i][57] == 0)
   {
      berut2 = Math.floor(berut2 / 3);
   }
   buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 / 100;
   if(buin[i][18] < 60)
   {
      if(Math.random() < 0.05)
      {
         buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 * 2 / 100;
         buin[i][18] += 5;
      }
   }
   if(buin[i][11] < (rebanda - 1) % 4 * 100 + 50)
   {
      if(buin[i][11] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][11] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][12] < (rebanda - 1) % 4 * 100 + 50)
   {
      if(buin[i][12] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][12] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][13] < (rebanda - 1) % 4 * 100 + 50)
   {
      if(buin[i][13] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][13] += Math.floor(berut2 / 5) / 100;
      }
   }
   mahiro = matahue2[rebanda] - 0.6 + berut / 10;
   if(mahiro > 5)
   {
      mahiro = Math.ceil(mahiro * 3 - 10);
   }
   else
   {
      mahiro = Math.ceil(mahiro);
   }
   buin[i][21] += mahiro;
};
rekidaiire = function()
{
   buin[i][22] -= 3;
   if(karitime[i] < tuitui[imareki][20])
   {
      p = 1;
      while(p < 21)
      {
         if(karitime[i] < tuitui[imareki][p])
         {
            z = buin[i][imareki + 20];
            while(z > p)
            {
               tuitui[imareki][z] = tuitui[imareki][z - 1];
               tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
               tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
               tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
               z--;
            }
            zss = 1;
            while(zss < 25)
            {
               if(buin[zss][imareki + 20] < buin[i][imareki + 20] && buin[zss][imareki + 20] >= p)
               {
                  buin[zss][imareki + 20]++;
               }
               zss++;
            }
            buin[i][imareki + 20] = p;
            tuitui[imareki][p] = karitime[i];
            tuitui[imareki][p + 25] = kihon[1] * 1000 + kihon[2];
            tuitui[imareki][p + 50] = buin[i][1];
            tuitui[imareki][p + 75] = buin[i][2];
            break;
         }
         p++;
      }
   }
};
rekiinka = function()
{
   buin[hag[p]][22] -= 5;
   if(ikatime[eins[i]] < tuitui[imareki][20])
   {
      n = 1;
      while(n < 21)
      {
         if(ikatime[eins[i]] < tuitui[imareki][n])
         {
            z = buin[hag[p]][imareki + 20];
            while(z > n)
            {
               tuitui[imareki][z] = tuitui[imareki][z - 1];
               tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
               tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
               tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
               z--;
            }
            zss = 1;
            while(zss < 25)
            {
               if(buin[zss][imareki + 20] < buin[hag[p]][imareki + 20] && buin[zss][imareki + 20] >= n)
               {
                  buin[zss][imareki + 20]++;
               }
               zss++;
            }
            buin[hag[p]][imareki + 20] = n;
            tuitui[imareki][n] = ikatime[eins[i]];
            tuitui[imareki][n + 25] = kihon[1] * 1000 + kihon[2];
            tuitui[imareki][n + 50] = buin[hag[p]][1];
            tuitui[imareki][n + 75] = buin[hag[p]][2];
            break;
         }
         n++;
      }
   }
};
herasiire = function()
{
   i = 1;
   while(i < 25)
   {
      if(buin[i][18] > 119)
      {
         if(buin[i][30] == 2)
         {
            buin[i][19]--;
         }
         if(buin[i][19] < 1)
         {
            buin[i][18] = 110;
            if(kihon[15] == 1)
            {
               buin[i][28] = 1;
            }
            if(kihon[16] == 1)
            {
               buin[i][30] = buin[i][29];
            }
         }
      }
      buin[i][57] = 21;
      i++;
   }
};
