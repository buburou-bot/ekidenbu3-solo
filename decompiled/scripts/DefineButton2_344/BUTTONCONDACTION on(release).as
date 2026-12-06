on(release){
   sebi.data.maos = 1;
   if(tuduki == 1)
   {
      i = 1;
      while(i < 25)
      {
         p = 1;
         while(p < 501)
         {
            sebi.data.sebuyou1[1][i][p] = buin[i][p];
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
            sebi.data.sebuyou1[2][i][p] = tuika[i][p];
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
            sebi.data.sebuyou1[3][i][p] = tuitui[i][p];
            p++;
         }
         i++;
      }
      p = 1;
      while(p < 301)
      {
         sebi.data.sebuyou1[2][31][p] = kihon[p];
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
               sebi.data.sebuyou1[p + 3][i][z] = sanji[p][i][z];
               z++;
            }
            i++;
         }
         p++;
      }
      sebi.data.rito1 = 0;
   }
   else if(tuduki == 2)
   {
      i = 1;
      while(i < 25)
      {
         p = 1;
         while(p < 501)
         {
            sebi.data.sebuyou2[1][i][p] = buin[i][p];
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
            sebi.data.sebuyou2[2][i][p] = tuika[i][p];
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
            sebi.data.sebuyou2[3][i][p] = tuitui[i][p];
            p++;
         }
         i++;
      }
      p = 1;
      while(p < 301)
      {
         sebi.data.sebuyou2[2][31][p] = kihon[p];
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
               sebi.data.sebuyou2[p + 3][i][z] = sanji[p][i][z];
               z++;
            }
            i++;
         }
         p++;
      }
      sebi.data.rito2 = 0;
   }
   else
   {
      i = 1;
      while(i < 25)
      {
         p = 1;
         while(p < 501)
         {
            sebi.data.sebuyou3[1][i][p] = buin[i][p];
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
            sebi.data.sebuyou3[2][i][p] = tuika[i][p];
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
            sebi.data.sebuyou3[3][i][p] = tuitui[i][p];
            p++;
         }
         i++;
      }
      p = 1;
      while(p < 301)
      {
         sebi.data.sebuyou3[2][31][p] = kihon[p];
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
               sebi.data.sebuyou3[p + 3][i][z] = sanji[p][i][z];
               z++;
            }
            i++;
         }
         p++;
      }
      sebi.data.rito3 = 0;
   }
   zumi = "済";
}
