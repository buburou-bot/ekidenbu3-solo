jikohantei = function()
{
   katre = 0;
   i = 1;
   while(i < 25)
   {
      if(buin[i][18] > 119)
      {
         katre++;
      }
      i++;
   }
   if(katre < 5)
   {
      moz = 5 - katre;
      karimoz = Math.floor(Math.random() * 24) + 1;
      if(buin[karimoz][18] > 59 && buin[karimoz][18] < 120)
      {
         if(Math.random() < moz * 0.002)
         {
            buin[karimoz][18] = 180;
            buin[karimoz][19] = 60;
            buin[karimoz][29] = buin[karimoz][30];
            if(kihon[17] == 1)
            {
               buin[karimoz][30] = 2;
            }
            if(kihon[18] == 1)
            {
               buin[karimoz][28] = 0;
            }
            trace("事故重");
         }
         else if(Math.random() < moz * 0.02)
         {
            buin[karimoz][18] = 130;
            buin[karimoz][19] = 14;
            buin[karimoz][29] = buin[karimoz][30];
            if(kihon[17] == 1)
            {
               buin[karimoz][30] = 2;
            }
            if(kihon[18] == 1)
            {
               buin[karimoz][28] = 0;
            }
            trace("事故軽");
         }
      }
   }
   i = 1;
   while(i < 25)
   {
      if(buin[i][3] == kihon[2] + 1)
      {
         buin[i][22] -= 10;
      }
      if(buin[i][25] > 3)
      {
         if(Math.random() < 0.025)
         {
            buin[i][25] -= (buin[i][25] - 3) / 20;
         }
      }
      if(buin[i][26] > 3)
      {
         if(Math.random() < 0.025)
         {
            buin[i][26] -= (buin[i][26] - 3) / 20;
         }
      }
      i++;
   }
   rumas = "rito" + tuduki;
   sebi.data[rumas] = 1;
};
rezohantei = function()
{
   if(buin[i][57] != rebanda)
   {
      buin[i][57] = rebanda;
      buin[i][58]++;
      if(buin[i][58] > 4)
      {
         aert = Math.random();
         if(mahiro > 5)
         {
            if(aert < 0.05)
            {
               if(buin[i][57] < 5)
               {
                  if(buin[i][14] < 400)
                  {
                     buin[i][14] += 5;
                  }
                  else
                  {
                     buin[i][14] += 2;
                  }
               }
               else if(buin[i][57] < 9)
               {
                  if(buin[i][15] < 400)
                  {
                     buin[i][15] += 5;
                  }
                  else
                  {
                     buin[i][15] += 2;
                  }
               }
               else if(buin[i][16] < 400)
               {
                  buin[i][16] += 5;
               }
               else
               {
                  buin[i][16] += 2;
               }
            }
            else if(aert < 0.1)
            {
               if(buin[i][57] < 5)
               {
                  karita = Math.floor(buin[i][14] - buin[i][11]);
                  buin[i][11] += karita / 100;
               }
               else if(buin[i][57] < 9)
               {
                  karita = Math.floor(buin[i][15] - buin[i][12]);
                  buin[i][12] += karita / 100;
               }
               else
               {
                  karita = Math.floor(buin[i][16] - buin[i][13]);
                  buin[i][11] += karita / 100;
               }
            }
         }
      }
   }
};
tyouseiire = function()
{
   i = 1;
   while(i < 25)
   {
      if(buin[i][14] > 500)
      {
         buin[i][14] = 500;
      }
      if(buin[i][15] > 500)
      {
         buin[i][15] = 500;
      }
      if(buin[i][16] > 500)
      {
         buin[i][16] = 500;
      }
      if(buin[i][11] > buin[i][14])
      {
         buin[i][11] = buin[i][14];
      }
      if(buin[i][12] > buin[i][15])
      {
         buin[i][12] = buin[i][15];
      }
      if(buin[i][13] > buin[i][16])
      {
         buin[i][13] = buin[i][16];
      }
      if(buin[i][21] > 200)
      {
         buin[i][21] = 200;
      }
      else if(buin[i][21] < 0)
      {
         buin[i][21] = 0;
      }
      if(buin[i][18] < 0)
      {
         buin[i][18] = 0;
      }
      if(buin[i][18] > 179)
      {
         buin[i][23] = 100;
      }
      else if(buin[i][18] > 149)
      {
         buin[i][23] = 50;
      }
      else if(buin[i][18] > 119)
      {
         buin[i][23] = 20;
      }
      else
      {
         buin[i][23] = 0;
      }
      if(buin[i][25] > 9.9)
      {
         buin[i][25] = 9.9;
      }
      if(buin[i][26] > 9.9)
      {
         buin[i][26] = 9.9;
      }
      if(buin[i][28] > 0)
      {
         buin[i][20] = buin[i][28];
      }
      if(kihon[20] > 0)
      {
         if((100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5 < kihon[20] * 12 - 73)
         {
            buin[i][28] = 0;
         }
         else if(buin[i][18] < 120)
         {
            if(buin[i][20] > 0)
            {
               buin[i][28] = buin[i][20];
            }
         }
         else if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
         else if(buin[i][20] > 0)
         {
            buin[i][28] = buin[i][20];
         }
      }
      if(buin[i][18] > kihon[22] * 30 - 1)
      {
         buin[i][28] = 0;
      }
      i++;
   }
   if(kihon[1] == 1)
   {
      i = 1;
      while(i < 13)
      {
         buin[i][11] = -1000;
         buin[i][12] = -1000;
         buin[i][13] = -1000;
         buin[i][18] = 190;
         buin[i][19] = NaN;
         buin[i][21] = 100;
         buin[i][22] = 100;
         buin[i][23] = 100;
         i++;
      }
   }
   else if(kihon[1] == 2)
   {
      if(kihon[2] < 91)
      {
         i = 1;
         while(i < 13)
         {
            buin[i][11] = -1000;
            buin[i][12] = -1000;
            buin[i][13] = -1000;
            buin[i][18] = 190;
            buin[i][19] = NaN;
            buin[i][21] = 100;
            buin[i][22] = 100;
            buin[i][23] = 100;
            i++;
         }
      }
      else
      {
         i = 1;
         while(i < 7)
         {
            buin[i][11] = -1000;
            buin[i][12] = -1000;
            buin[i][13] = -1000;
            buin[i][18] = 190;
            buin[i][19] = NaN;
            buin[i][21] = 100;
            buin[i][22] = 100;
            buin[i][23] = 100;
            i++;
         }
      }
   }
   else if(kihon[1] == 3)
   {
      if(kihon[2] < 91)
      {
         i = 1;
         while(i < 7)
         {
            buin[i][11] = -1000;
            buin[i][12] = -1000;
            buin[i][13] = -1000;
            buin[i][18] = 190;
            buin[i][19] = NaN;
            buin[i][21] = 100;
            buin[i][22] = 100;
            buin[i][23] = 100;
            i++;
         }
      }
   }
};
