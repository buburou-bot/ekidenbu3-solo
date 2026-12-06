on(release){
   i = 1;
   while(i < 25)
   {
      buin[i][21] -= 30;
      if(buin[i][18] > 119)
      {
         buin[i][19]--;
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
         res = Math.floor(Math.random() * 100);
         if(res < 20)
         {
            buin[i][18] -= 5;
         }
      }
      else
      {
         res = Math.floor(Math.random() * 100);
         if(res < 5)
         {
            buin[i][18] -= 5;
         }
      }
      pass = Math.floor(Math.random() * 100);
      if(buin[i][22] > 50)
      {
         if(pass < 10)
         {
            buin[i][22] = buin[i][22] -= 20;
         }
         else if(pass < 40)
         {
            buin[i][22] = buin[i][22] -= 5;
         }
      }
      else if(buin[i][22] > 15)
      {
         if(pass < 10)
         {
            buin[i][22] = buin[i][22] -= 10;
         }
         else if(pass < 20)
         {
            buin[i][22] = buin[i][22] += 3;
         }
         else if(pass < 50)
         {
            buin[i][22] = buin[i][22] -= 3;
         }
      }
      else if(buin[i][22] > -15)
      {
         if(pass < 20)
         {
            buin[i][22] = buin[i][22] += 5;
         }
         else if(pass < 40)
         {
            buin[i][22] = buin[i][22] -= 5;
         }
      }
      else if(buin[i][22] > -50)
      {
         if(pass < 10)
         {
            buin[i][22] = buin[i][22] += 10;
         }
         else if(pass < 20)
         {
            buin[i][22] = buin[i][22] -= 3;
         }
         else if(pass < 50)
         {
            buin[i][22] = buin[i][22] += 3;
         }
      }
      else if(pass < 10)
      {
         buin[i][22] = buin[i][22] += 20;
      }
      else if(pass < 40)
      {
         buin[i][22] = buin[i][22] += 5;
      }
      if(buin[i][57] == 0)
      {
         if(buin[i][30] != 2)
         {
            if(pass > 79)
            {
               trace("休１" + i);
               buin[i][22] += 5;
            }
         }
      }
      buin[i][57] = 0;
      buin[i][58] = 0;
      i++;
   }
   jikohantei();
   kihon[2]++;
   this.gotoAndPlay("練習");
}
