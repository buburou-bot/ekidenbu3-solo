on(release){
   sebi.data.maos = 1;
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
   this.gotoAndPlay("スカウト４");
}
