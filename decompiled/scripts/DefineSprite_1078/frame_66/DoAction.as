sekokesi();
this.ton = [];
i = 1;
while(i < 10)
{
   if(nyubu[i][0] == 1)
   {
      ton[i] = i;
   }
   else
   {
      ton[i] = 100;
   }
   i++;
}
ton.sort(Array.NUMERIC);
if(saisyoda == 1)
{
   i = 13;
   while(i < 19)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 13;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 20;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else if(saisyoda == 5)
{
   i = 1;
   while(i < 7)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 1;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 6;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else if(saisyoda == 6)
{
   i = 7;
   while(i < 13)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 7;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 7;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else if(saisyoda == 7)
{
   i = 13;
   while(i < 19)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 13;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 8;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else
{
   i = 19;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 19;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 20;
   this.gotoAndPlay("スカウト４");
}
