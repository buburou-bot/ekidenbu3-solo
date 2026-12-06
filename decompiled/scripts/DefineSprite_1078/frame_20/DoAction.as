kukanptire = function()
{
   switch(kukamo)
   {
      case 1:
      case 3:
      case 4:
      case 12:
      case 13:
      case 14:
      case 15:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 5;
         break;
      case 2:
      case 6:
      case 7:
      case 8:
      case 9:
      case 10:
      case 16:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 7;
         break;
      case 5:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 12;
         tuika[1][sanji[kukamo + 1][2][imakuka + 10]] += 9;
         tuika[1][sanji[kukamo + 1][3][imakuka + 10]] += 6;
         tuika[1][sanji[kukamo + 1][4][imakuka + 10]] += 4;
         tuika[1][sanji[kukamo + 1][5][imakuka + 10]] += 2;
         break;
      case 11:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 10;
         tuika[1][sanji[kukamo + 1][2][imakuka + 10]] += 5;
         tuika[1][sanji[kukamo + 1][3][imakuka + 10]] += 2;
      default:
         return;
   }
};
gppoiire = function()
{
   i = 1;
   while(i < 17)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      i++;
   }
   switch(kukamo)
   {
      case 6:
         i = 1;
         while(i < 17)
         {
            sanji[18][i][kukamo] = sanji[7][i][imakuka + 30];
            i++;
         }
         break;
      case 7:
      case 8:
      case 9:
      case 10:
         i = 1;
         while(i < 17)
         {
            sanji[18][i][kukamo] = sanji[18][i][kukamo - 1] + sanji[kukamo + 1][i][imakuka + 30];
            i++;
         }
         i = 1;
         while(i < 17)
         {
            p = 1;
            while(p < 17)
            {
               if(seizon[tuika[3][p]] == 1)
               {
                  if(sanji[18][tuika[3][p]][kukamo] < sub[i])
                  {
                     eins[i] = tuika[3][p];
                     sub[i] = sanji[18][tuika[3][p]][kukamo];
                  }
               }
               p++;
            }
            seizon[eins[i]] = 2;
            sanji[18][i][kukamo + 10] = eins[i];
            sanji[18][eins[i]][kukamo + 20] = i;
            i++;
         }
         break;
      case 11:
         if(imakuka == 5)
         {
            tuika[1][sanji[kukamo + 1][1][imakuka + 40]] += 60;
            tuika[1][sanji[kukamo + 1][2][imakuka + 40]] += 40;
            tuika[1][sanji[kukamo + 1][3][imakuka + 40]] += 30;
            tuika[1][sanji[kukamo + 1][4][imakuka + 40]] += 20;
            tuika[1][sanji[kukamo + 1][5][imakuka + 40]] += 10;
            i = 1;
            while(i < 17)
            {
               sanji[18][i][imakuka + 30] = 0;
               i++;
            }
         }
         else
         {
            i = 1;
            while(i < 17)
            {
               sanji[18][i][imakuka + 30] = sanji[18][i][imakuka + 29] + sanji[kukamo + 1][i][imakuka];
               i++;
            }
            i = 1;
            while(i < 17)
            {
               p = 1;
               while(p < 17)
               {
                  if(seizon[tuika[3][p]] == 1)
                  {
                     if(sanji[18][tuika[3][p]][imakuka + 30] < sub[i])
                     {
                        eins[i] = tuika[3][p];
                        sub[i] = sanji[18][tuika[3][p]][imakuka + 30];
                     }
                  }
                  p++;
               }
               seizon[eins[i]] = 2;
               sanji[18][i][imakuka + 40] = eins[i];
               sanji[18][eins[i]][imakuka + 50] = i;
               i++;
            }
         }
         if(imakuka == 10)
         {
            tuika[1][sanji[18][1][imakuka + 40]] += 60;
            tuika[1][sanji[18][2][imakuka + 40]] += 40;
            tuika[1][sanji[18][3][imakuka + 40]] += 30;
            tuika[1][sanji[18][4][imakuka + 40]] += 20;
            tuika[1][sanji[18][5][imakuka + 40]] += 10;
         }
   }
   if(kukamo == 10)
   {
      if(imakuka == kukaan)
      {
         tuika[1][sanji[18][1][20]] += 100;
         tuika[1][sanji[18][2][20]] += 60;
         tuika[1][sanji[18][3][20]] += 40;
         tuika[1][sanji[18][4][20]] += 30;
         tuika[1][sanji[18][5][20]] += 20;
         tuika[1][sanji[18][6][20]] += 10;
      }
   }
};
