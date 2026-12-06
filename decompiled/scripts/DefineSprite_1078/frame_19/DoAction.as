kojiren = function()
{
   i = 1;
   while(i < 25)
   {
      res = Math.floor(Math.random() * 100);
      switch(buin[i][30])
      {
         case 1:
            if(res < 10)
            {
               if(buin[i][18] > 119)
               {
                  buin[i][19]--;
                  if(buin[i][19] < 1)
                  {
                     buin[i][18] = 110;
                  }
               }
               else
               {
                  buin[i][18] -= 2;
               }
            }
            else if(res < 20)
            {
               if(buin[i][14] < 300)
               {
                  buin[i][14]++;
               }
            }
            else if(res < 30)
            {
               if(buin[i][15] < 300)
               {
                  buin[i][15]++;
               }
            }
            else if(res < 40)
            {
               if(buin[i][16] < 300)
               {
                  buin[i][16]++;
               }
            }
            else if(res < 50)
            {
               buin[i][22] -= 2;
            }
            else if(res < 70)
            {
               buin[i][21] -= 2;
            }
            mahiro = 9;
            kegahantei();
            break;
         case 2:
            if(buin[i][18] > 119)
            {
               if(res < 2)
               {
                  buin[i][19] -= 5;
               }
               else
               {
                  buin[i][19]--;
               }
               if(buin[i][18] > 180)
               {
                  if(buin[i][19] < 50)
                  {
                     if(Math.random() < 0.1)
                     {
                        buin[i][18] = 170;
                     }
                  }
               }
               else if(buin[i][18] > 150)
               {
                  if(buin[i][19] < 25)
                  {
                     if(Math.random() < 0.1)
                     {
                        buin[i][18] = 140;
                     }
                  }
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
            else if(buin[i][18] > 89)
            {
               if(res < 10)
               {
                  buin[i][18] -= 5;
               }
            }
            else if(res < 5)
            {
               buin[i][18] -= 5;
            }
            break;
         case 3:
            if(res < 2)
            {
               buin[i][11] += 5;
            }
            else if(res < 3)
            {
               if(buin[i][14] < 300)
               {
                  buin[i][14] += 50;
               }
               else if(buin[i][14] < 400)
               {
                  buin[i][14] += 35;
               }
               else
               {
                  buin[i][14] += 20;
               }
            }
            mahiro = 9;
            kegahantei();
            break;
         case 4:
            if(res < 2)
            {
               buin[i][12] += 5;
            }
            else if(res < 3)
            {
               if(buin[i][15] < 300)
               {
                  buin[i][15] += 50;
               }
               else if(buin[i][15] < 400)
               {
                  buin[i][15] += 35;
               }
               else
               {
                  buin[i][15] += 20;
               }
            }
            mahiro = 9;
            kegahantei();
            break;
         case 5:
            if(res < 2)
            {
               buin[i][13] += 5;
            }
            else if(res < 3)
            {
               if(buin[i][16] < 300)
               {
                  buin[i][16] += 50;
               }
               else if(buin[i][16] < 400)
               {
                  buin[i][16] += 35;
               }
               else
               {
                  buin[i][16] += 20;
               }
            }
            mahiro = 9;
            kegahantei();
            break;
         case 6:
            if(res < 5)
            {
               buin[i][25] += 0.2;
            }
            mahiro = 9;
            kegahantei();
            break;
         case 7:
            if(res < 5)
            {
               buin[i][26] += 0.2;
            }
            mahiro = 9;
            kegahantei();
      }
      i++;
   }
};
kegahantei = function()
{
   meru = Math.random();
   if(buin[i][18] > 179)
   {
      if(meru < buin[i][21] / 2500)
      {
         buin[i][19] += 10;
      }
   }
   else if(buin[i][18] > 149)
   {
      if(meru < buin[i][21] / 2500)
      {
         buin[i][19] += 10;
      }
      else if(meru < buin[i][21] / 1000)
      {
         buin[i][19] += 5;
      }
      if(buin[i][19] > 60)
      {
         buin[i][18] = 190;
      }
   }
   else if(buin[i][18] > 119)
   {
      if(meru < buin[i][21] / 10000)
      {
         buin[i][19] += 20;
      }
      else if(meru < buin[i][21] / 1000)
      {
         buin[i][19] += 5;
      }
      if(buin[i][19] > 35)
      {
         buin[i][18] = 160;
      }
   }
   else if(buin[i][18] > 59)
   {
      if(meru < buin[i][21] / 250000)
      {
         buin[i][18] = 180;
         buin[i][19] = 120;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(meru < buin[i][21] / 100000)
      {
         buin[i][18] = 180;
         buin[i][19] = 60;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(meru < buin[i][21] / 50000)
      {
         buin[i][18] = 160;
         buin[i][19] = 30;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(meru < buin[i][21] / 20000)
      {
         buin[i][18] = 130;
         buin[i][19] = 14;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(mahiro < 5)
      {
         if(buin[i][21] < 30)
         {
            if(meru < 0.2)
            {
               trace("微回" + i);
               buin[i][18] -= 5;
            }
         }
      }
      else if(meru < 0.01)
      {
         if(buin[i][18] < 100)
         {
            buin[i][18] += 10;
         }
         else
         {
            buin[i][18] = 110;
         }
      }
   }
};
yasumiire = function()
{
   buin[i][21] -= 24;
   res = Math.floor(Math.random() * 100);
   if(buin[i][18] <= 119)
   {
      if(buin[i][18] > 89)
      {
         if(res < 10)
         {
            buin[i][18] -= 5;
         }
      }
      else if(res < 5)
      {
         buin[i][18] -= 5;
      }
   }
   if(buin[i][57] == 0)
   {
      if(buin[i][30] != 2)
      {
         if(pass > 79)
         {
            trace("休２" + i);
            buin[i][22] += 5;
         }
      }
   }
   if(buin[i][22] > 30)
   {
      buin[i][22] -= 5;
   }
   else if(buin[i][22] < -30)
   {
      buin[i][22] += 5;
   }
   buin[i][57] = 0;
   buin[i][58] = 0;
};
