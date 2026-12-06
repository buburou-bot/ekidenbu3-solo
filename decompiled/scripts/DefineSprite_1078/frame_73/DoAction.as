i = 19;
while(i < 25)
{
   buin[i][1] = kouhoname[Math.floor(Math.random() * 400) + 1];
   buin[i][2] = irename[Math.floor(Math.random() * 200) + 1];
   buin[i][3] = Math.floor(Math.random() * 365) + 1;
   buin[i][4] = Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + 157;
   buin[i][5] = Math.floor((Math.random() * 3 + 18) * buin[i][4] * buin[i][4] / 10000);
   buin[i][6] = Math.floor(Math.random() * 47) + 1;
   if(kihon[1] < 12)
   {
      buin[i][11] = Math.floor(Math.random() * 200) + kihon[1] * 20 - 40;
      buin[i][12] = Math.floor(Math.random() * 200) + kihon[1] * 20 - 40;
      buin[i][13] = Math.floor(Math.random() * 200) + kihon[1] * 20 - 40;
   }
   else
   {
      buin[i][11] = Math.floor(Math.random() * 200) + 200;
      buin[i][12] = Math.floor(Math.random() * 200) + 200;
      buin[i][13] = Math.floor(Math.random() * 200) + 200;
   }
   buin[i][14] = buin[i][11] + Math.floor(Math.random() * 100);
   buin[i][15] = buin[i][12] + Math.floor(Math.random() * 100);
   buin[i][16] = buin[i][13] + Math.floor(Math.random() * 100);
   buin[i][18] = Math.floor(Math.random() * 100) + 20;
   buin[i][19] = 0;
   buin[i][20] = 1;
   buin[i][21] = 0;
   buin[i][22] = Math.floor(Math.random() * 50) - 15;
   buin[i][23] = 0;
   buin[i][24] = Math.floor(Math.random() * 5);
   buin[i][26] = Math.floor(Math.random() * 4);
   switch(buin[i][26])
   {
      case 0:
         buin[i][25] = Math.floor(Math.random() * 4) + 1;
         break;
      case 1:
         buin[i][25] = Math.floor(Math.random() * 4);
         break;
      case 2:
         buin[i][25] = Math.floor(Math.random() * 3);
         break;
      case 3:
         buin[i][25] = Math.floor(Math.random() * 2);
   }
   buin[i][25] += 0.5;
   buin[i][26] += 0.5;
   buin[i][28] = 1;
   buin[i][29] = 1;
   buin[i][30] = 1;
   buin[i][31] = 0;
   buin[i][32] = 0;
   buin[i][33] = 599999;
   buin[i][34] = 599999;
   buin[i][35] = 599999;
   buin[i][36] = 35999;
   p = 41;
   while(p < 45)
   {
      buin[i][p] = 21;
      p++;
   }
   p = 51;
   while(p < 101)
   {
      buin[i][p] = 0;
      p++;
   }
   p = 1;
   while(p < 101)
   {
      buin[i][p * 4 + 97] = 0;
      p++;
   }
   i++;
}
nite = 0;
rentuku();
this.gotoAndPlay("練習");
