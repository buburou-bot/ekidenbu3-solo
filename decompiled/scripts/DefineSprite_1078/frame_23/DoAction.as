ekitobi = function()
{
   renkesi();
   imakuka = 1;
   i = 1;
   while(i < 17)
   {
      switch(tuika[4][tuika[2][i]])
      {
         case 0:
            tuika[4][tuika[2][i]] = 1;
            break;
         case 1:
            if(Math.random() > 0.3)
            {
               tuika[4][tuika[2][i]] = 2;
            }
            else
            {
               tuika[4][tuika[2][i]] = 0;
            }
            break;
         case 2:
            if(Math.random() > 0.4)
            {
               tuika[4][tuika[2][i]] = 3;
            }
            else
            {
               tuika[4][tuika[2][i]] = 1;
            }
            break;
         case 3:
            if(Math.random() > 0.5)
            {
               tuika[4][tuika[2][i]] = 4;
            }
            else
            {
               tuika[4][tuika[2][i]] = 2;
            }
            break;
         case 4:
            if(Math.random() > 0.6)
            {
               tuika[4][tuika[2][i]] = 5;
            }
            else
            {
               tuika[4][tuika[2][i]] = 3;
            }
            break;
         case 5:
            if(Math.random() > 0.7)
            {
               tuika[4][tuika[2][i]] = 6;
            }
            else
            {
               tuika[4][tuika[2][i]] = 4;
            }
            break;
         case 6:
            tuika[4][tuika[2][i]] = 5;
      }
      i++;
   }
   trace(tuika[4][1]);
   if(kihon[6] < 17)
   {
      kihon[100 + nite + 1] = 7;
      this.gotoAndPlay("駅伝１");
   }
   else
   {
      kihon[100 + nite + 1] = 8;
      this.gotoAndPlay("総合１");
   }
};
ekitobi2 = function()
{
   renkesi();
   if(nite == 13)
   {
      kihon[100 + nite + 1] = 9;
      this.gotoAndPlay("インカレ１");
   }
   else if(kihon[6] < 17)
   {
      if(nite == 37)
      {
         imakuka = 1;
         kukaan = 8;
         kihon[100 + nite + 1] = 8;
         this.gotoAndPlay("総合１");
      }
      else
      {
         kihon[100 + nite + 1] = 9;
         this.gotoAndPlay("クロカン");
      }
   }
   else if(nite == 37)
   {
      imakuka = 1;
      kukaan = 8;
      kukamo = 18;
      kihon[100 + nite + 1] = 7;
      this.gotoAndPlay("駅伝１");
   }
   else
   {
      kihon[100 + nite + 1] = 8;
      this.gotoAndPlay("クロカン２");
   }
};
