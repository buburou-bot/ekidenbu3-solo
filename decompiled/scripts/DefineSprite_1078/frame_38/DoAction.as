if(tuduki == 1)
{
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         buin[i][p] = sebi.data.sebuyou1[1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuika[i][p] = sebi.data.sebuyou1[2][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuitui[i][p] = sebi.data.sebuyou1[3][i][p];
         p++;
      }
      i++;
   }
   p = 1;
   while(p < 301)
   {
      kihon[p] = sebi.data.sebuyou1[2][31][p];
      p++;
   }
   p = 1;
   while(p < 121)
   {
      i = 1;
      while(i < 21)
      {
         z = 1;
         while(z < 91)
         {
            sanji[p][i][z] = sebi.data.sebuyou1[p + 3][i][z];
            z++;
         }
         i++;
      }
      p++;
   }
   if(sebi.data.rito1 == 1)
   {
      if(kihon[2] > 77 && kihon[2] < 91)
      {
         kihon[12]++;
         sebi.data.sebuyou1[2][31][12] = kihon[12];
      }
      else
      {
         kihon[13]++;
         if(kihon[9] == 0)
         {
            if(kihon[13] > 2)
            {
               if(kihon[6] < 17)
               {
                  tuika[1][kihon[6]] -= (kihon[13] - 2) * 10;
               }
            }
         }
         sebi.data.sebuyou1[2][31][13] = kihon[13];
         sebi.data.sebuyou1[2][1][kihon[6]] = tuika[1][kihon[6]];
      }
      sebi.data.rito1 = 0;
   }
}
else if(tuduki == 2)
{
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         buin[i][p] = sebi.data.sebuyou2[1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuika[i][p] = sebi.data.sebuyou2[2][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuitui[i][p] = sebi.data.sebuyou2[3][i][p];
         p++;
      }
      i++;
   }
   p = 1;
   while(p < 301)
   {
      kihon[p] = sebi.data.sebuyou2[2][31][p];
      p++;
   }
   p = 1;
   while(p < 121)
   {
      i = 1;
      while(i < 21)
      {
         z = 1;
         while(z < 91)
         {
            sanji[p][i][z] = sebi.data.sebuyou2[p + 3][i][z];
            z++;
         }
         i++;
      }
      p++;
   }
   if(sebi.data.rito2 == 1)
   {
      if(kihon[2] > 77 && kihon[2] < 91)
      {
         kihon[12]++;
         sebi.data.sebuyou2[2][31][12] = kihon[12];
      }
      else
      {
         kihon[13]++;
         if(kihon[9] == 0)
         {
            if(kihon[13] > 2)
            {
               if(kihon[6] < 17)
               {
                  tuika[1][kihon[6]] -= (kihon[13] - 2) * 10;
               }
            }
         }
         sebi.data.sebuyou2[2][31][13] = kihon[13];
         sebi.data.sebuyou2[2][1][kihon[6]] = tuika[1][kihon[6]];
      }
      sebi.data.rito2 = 0;
   }
}
else
{
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         buin[i][p] = sebi.data.sebuyou3[1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuika[i][p] = sebi.data.sebuyou3[2][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuitui[i][p] = sebi.data.sebuyou3[3][i][p];
         p++;
      }
      i++;
   }
   p = 1;
   while(p < 301)
   {
      kihon[p] = sebi.data.sebuyou3[2][31][p];
      p++;
   }
   p = 1;
   while(p < 121)
   {
      i = 1;
      while(i < 21)
      {
         z = 1;
         while(z < 91)
         {
            sanji[p][i][z] = sebi.data.sebuyou3[p + 3][i][z];
            z++;
         }
         i++;
      }
      p++;
   }
   if(sebi.data.rito3 == 1)
   {
      if(kihon[2] > 77 && kihon[2] < 91)
      {
         kihon[12]++;
         sebi.data.sebuyou3[2][31][12] = kihon[12];
      }
      else
      {
         kihon[13]++;
         if(kihon[9] == 0)
         {
            if(kihon[13] > 2)
            {
               if(kihon[6] < 17)
               {
                  tuika[1][kihon[6]] -= (kihon[13] - 2) * 10;
               }
            }
         }
         sebi.data.sebuyou3[2][31][13] = kihon[13];
         sebi.data.sebuyou3[2][1][kihon[6]] = tuika[1][kihon[6]];
      }
      sebi.data.rito3 = 0;
   }
}
daikijo[36][0] = kihon[5];
this.gotoAndPlay("練習前");
