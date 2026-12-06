function ekidenire(kar1)
{
   karmin = Math.floor(kar1 / 3600);
   karsec = Math.floor((kar1 - karmin * 3600) / 60);
   karss = kar1 - karmin * 3600 - karsec * 60;
   if(karmin > 0)
   {
      if(karsec < 10)
      {
         if(karss < 10)
         {
            kar2 = karmin + "時間0" + karsec + "分0" + karss + "秒";
         }
         else if(karss > 9)
         {
            kar2 = karmin + "時間0" + karsec + "分" + karss + "秒";
         }
      }
      if(karsec > 9)
      {
         if(karss < 10)
         {
            kar2 = karmin + "時間" + karsec + "分0" + karss + "秒";
         }
         else
         {
            kar2 = karmin + "時間" + karsec + "分" + karss + "秒";
         }
      }
   }
   else if(karss < 10)
   {
      kar2 = karsec + "分0" + karss + "秒";
   }
   else if(karss > 9)
   {
      kar2 = karsec + "分" + karss + "秒";
   }
   return kar2;
}
function trackire(kar1)
{
   karmin = Math.floor(kar1 / 6000);
   karsec = Math.floor((kar1 - karmin * 6000) / 100);
   karss = kar1 - karmin * 6000 - karsec * 100;
   if(karsec < 10)
   {
      if(karss < 10)
      {
         kar2 = karmin + "\'0" + karsec + "\'\'0" + karss;
      }
      else if(karss > 9)
      {
         kar2 = karmin + "\'0" + karsec + "\'\'" + karss;
      }
   }
   if(karsec > 9)
   {
      if(karss < 10)
      {
         kar2 = karmin + "\'" + karsec + "\'\'0" + karss;
      }
      else
      {
         kar2 = karmin + "\'" + karsec + "\'\'" + karss;
      }
   }
   return kar2;
}
function roadire(kar1)
{
   karmin = Math.floor(kar1 / 3600);
   karsec = Math.floor((kar1 - karmin * 3600) / 60);
   karss = kar1 - karmin * 3600 - karsec * 60;
   if(karsec < 10)
   {
      if(karss < 10)
      {
         kar2 = karmin + ".0" + karsec + ".0" + karss;
      }
      else if(karss > 9)
      {
         kar2 = karmin + ".0" + karsec + "." + karss;
      }
   }
   if(karsec > 9)
   {
      if(karss < 10)
      {
         kar2 = karmin + "." + karsec + ".0" + karss;
      }
      else
      {
         kar2 = karmin + "." + karsec + "." + karss;
      }
   }
   return kar2;
}
function kiroire(kar1)
{
   kar3 = kar1 * 10;
   if(kar3 % 10 < 0.1)
   {
      kar2 = kar1 + ".0km";
   }
   else if(kar3 % 10 > 9.9)
   {
      kar2 = kar1 + ".0km";
   }
   else
   {
      kar2 = kar1 + "km";
   }
   return kar2;
}
function koukenire(kar1)
{
   moru = kar1 * 10;
   if(moru % 1 < 0.01)
   {
      if(kar1 % 1 < 0.01)
      {
         kar2 = kar1 + ".00";
      }
      else
      {
         kar2 = kar1 + "0";
      }
   }
   else
   {
      kar2 = kar1;
   }
   return kar2;
}
