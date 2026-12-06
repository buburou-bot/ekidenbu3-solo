sijiire = function()
{
   majis = Math.floor(Math.random() * 5);
   if(buin[kariben][18] > 179)
   {
      if(majis < 2)
      {
         imasiba = 15;
      }
      else
      {
         imasiba = 16;
      }
   }
   else
   {
      pf = Math.floor((buin[kariben][18] - 30) / 30);
      if(pf < 1)
      {
         pf = 1;
      }
      if(buin[kariben][24] == 0)
      {
         imasiba = sijikaz[1][pf][majis];
      }
      else
      {
         imasiba = sijikaz[buin[kariben][24] * 4 - 2 + buin[kariben][32]][pf][majis];
      }
   }
   berus3 = Math.floor(berus2 * sittai[imasiba] + berus2 * Math.random() * 0.005);
   trace([imasiba,berus3]);
   kamoga = Math.floor(Math.random() * 100);
   if(imasiba == 1)
   {
      if(kamoga < 40)
      {
         buin[kariben][22] -= 5;
      }
      else if(kamoga < 60)
      {
         marutu = Math.floor(imaakyo / 8) + 11;
         buin[kariben][marutu] += 3;
         buin[kariben][marutu + 3] += 3;
      }
      buin[kariben][22] -= 5;
   }
   else if(imasiba == 2)
   {
      if(kamoga < 20)
      {
         buin[kariben][22] -= 5;
      }
      else if(kamoga < 40)
      {
         marutu = Math.floor(imaakyo / 8) + 11;
         buin[kariben][marutu] += 3;
         buin[kariben][marutu + 3] += 3;
      }
   }
   else if(kamoga < 20)
   {
      marutu = Math.floor(imaakyo / 8) + 11;
      buin[kariben][marutu] += 2;
      buin[kariben][marutu + 3] += 2;
   }
   if(hiron[imasiba] == 1)
   {
      buin[kariben][21] += Math.floor(8 + imaakyo / 2);
      buin[kariben][22] += Math.floor(Math.random() * 11) - 5;
   }
   else if(hiron[imasiba] == 2)
   {
      buin[kariben][21] += Math.floor(16 + imaakyo);
      buin[kariben][22] += Math.floor(Math.random() * 11) - 5;
   }
   else if(hiron[imasiba] == 3)
   {
      buin[kariben][21] += Math.floor(24 + imaakyo * 2.5);
      buin[kariben][22] += 10;
   }
   meru = Math.random();
   switch(kegan[imasiba])
   {
      case 1:
         if(buin[kariben][18] < 60)
         {
            if(buin[kariben][21] < 50)
            {
               if(meru < (50 - buin[kariben][21]) / 200)
               {
                  buin[kariben][18] -= 20;
               }
            }
         }
         else if(buin[kariben][18] < 90)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 200)
               {
                  buin[kariben][18] -= 20;
               }
            }
         }
         else if(buin[kariben][18] < 120)
         {
            if(buin[kariben][21] < 10)
            {
               if(meru < (10 - buin[kariben][21]) / 200)
               {
                  buin[kariben][18] -= 20;
               }
            }
         }
         else if(buin[kariben][18] < 150)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 7;
               }
            }
         }
         else if(buin[kariben][18] < 180)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 14;
               }
            }
         }
         break;
      case 2:
         if(buin[kariben][18] < 60)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 500)
               {
                  buin[kariben][18] -= 20;
               }
            }
            else if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 400)
               {
                  buin[kariben][18] += 20;
               }
            }
         }
         else if(buin[kariben][18] < 90)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 500)
               {
                  buin[kariben][18] -= 20;
               }
            }
            else if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][18] += 20;
               }
            }
         }
         else if(buin[kariben][18] < 120)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 500)
               {
                  buin[kariben][18] -= 20;
               }
            }
            else if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 400)
               {
                  buin[kariben][18] = 140;
                  buin[kariben][19] = 14;
                  buin[kariben][29] = buin[kariben][30];
                  if(kihon[17] == 1)
                  {
                     buin[kariben][30] = 2;
                  }
                  if(kihon[18] == 1)
                  {
                     buin[kariben][28] = 0;
                  }
               }
            }
         }
         else if(buin[kariben][18] < 150)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 7;
               }
            }
         }
         else if(buin[kariben][18] < 180)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 14;
               }
            }
         }
         break;
      case 3:
         if(buin[kariben][18] < 60)
         {
            if(meru < buin[kariben][21] / 80)
            {
               buin[kariben][18] = 70;
            }
         }
         else if(buin[kariben][18] < 90)
         {
            if(meru < buin[kariben][21] / 80)
            {
               buin[kariben][18] = 100;
            }
         }
         else if(buin[kariben][18] < 120)
         {
            if(meru < buin[kariben][21] / 2000)
            {
               buin[kariben][18] = 160;
               buin[kariben][19] = 30;
               buin[kariben][29] = buin[kariben][30];
               if(kihon[17] == 1)
               {
                  buin[kariben][30] = 2;
               }
               if(kihon[18] == 1)
               {
                  buin[kariben][28] = 0;
               }
            }
            else if(meru < buin[kariben][21] / 200)
            {
               buin[kariben][18] = 130;
               buin[kariben][19] = 14;
               buin[kariben][29] = buin[kariben][30];
               if(kihon[17] == 1)
               {
                  buin[kariben][30] = 2;
               }
               if(kihon[18] == 1)
               {
                  buin[kariben][28] = 0;
               }
            }
         }
         else if(buin[kariben][18] < 150)
         {
            if(meru < buin[kariben][21] / 1000)
            {
               buin[kariben][18] = 160;
               if(buin[kariben][19] > 20)
               {
                  buin[kariben][19] += 15;
               }
               else
               {
                  buin[kariben][19] = 30;
               }
            }
            else if(meru < buin[kariben][21] / 200)
            {
               buin[kariben][19] += 7;
            }
         }
         else if(buin[kariben][18] < 180)
         {
            if(meru < buin[kariben][21] / 1800)
            {
               buin[kariben][18] = 190;
               if(buin[kariben][19] > 40)
               {
                  buin[kariben][19] += 20;
               }
               else
               {
                  buin[kariben][19] = 60;
               }
            }
            else if(meru < buin[kariben][21] / 60)
            {
               buin[kariben][19] += 14;
            }
         }
         else
         {
            buin[kariben][19] += 20;
         }
         break;
      case 4:
         if(buin[kariben][18] < 180)
         {
            buin[kariben][18] = 190;
            if(buin[kariben][19] < 50)
            {
               buin[kariben][19] = 60;
            }
            else
            {
               buin[kariben][19] += 30;
            }
         }
         else if(buin[kariben][19] < 80)
         {
            buin[kariben][19] = 120;
         }
         else
         {
            buin[kariben][19] += 50;
         }
      default:
         return;
   }
};
