function hidukeire(kar1)
{
   if(kar1 < 32)
   {
      karmon = 1;
      kartag = kar1;
   }
   else if(kar1 < 60)
   {
      karmon = 2;
      kartag = kar1 - 31;
   }
   else if(kar1 < 91)
   {
      karmon = 3;
      kartag = kar1 - 59;
   }
   else if(kar1 < 121)
   {
      karmon = 4;
      kartag = kar1 - 90;
   }
   else if(kar1 < 152)
   {
      karmon = 5;
      kartag = kar1 - 120;
   }
   else if(kar1 < 182)
   {
      karmon = 6;
      kartag = kar1 - 151;
   }
   else if(kar1 < 213)
   {
      karmon = 7;
      kartag = kar1 - 181;
   }
   else if(kar1 < 244)
   {
      karmon = 8;
      kartag = kar1 - 212;
   }
   else if(kar1 < 274)
   {
      karmon = 9;
      kartag = kar1 - 243;
   }
   else if(kar1 < 305)
   {
      karmon = 10;
      kartag = kar1 - 273;
   }
   else if(kar1 < 335)
   {
      karmon = 11;
      kartag = kar1 - 304;
   }
   else
   {
      karmon = 12;
      kartag = kar1 - 334;
   }
   kar2 = karmon + "月" + kartag + "日";
   return kar2;
}
function hiduke2(kar1)
{
   karidesunen = Math.floor(kar1 / 1000);
   karitssu = kar1 - karidesunen * 1000;
   if(karitssu < 32)
   {
      karmon = 1;
      kartag = karitssu;
   }
   else if(karitssu < 60)
   {
      karmon = 2;
      kartag = karitssu - 31;
   }
   else if(karitssu < 91)
   {
      karmon = 3;
      kartag = karitssu - 59;
   }
   else if(karitssu < 121)
   {
      karmon = 4;
      kartag = karitssu - 90;
   }
   else if(karitssu < 152)
   {
      karmon = 5;
      kartag = karitssu - 120;
   }
   else if(karitssu < 182)
   {
      karmon = 6;
      kartag = karitssu - 151;
   }
   else if(karitssu < 213)
   {
      karmon = 7;
      kartag = karitssu - 181;
   }
   else if(karitssu < 244)
   {
      karmon = 8;
      kartag = karitssu - 212;
   }
   else if(karitssu < 274)
   {
      karmon = 9;
      kartag = karitssu - 243;
   }
   else if(karitssu < 305)
   {
      karmon = 10;
      kartag = karitssu - 273;
   }
   else if(karitssu < 335)
   {
      karmon = 11;
      kartag = karitssu - 304;
   }
   else
   {
      karmon = 12;
      kartag = karitssu - 334;
   }
   if(karidesunen > 9)
   {
      kar2 = karidesunen + "年" + karmon + "月" + kartag + "日";
   }
   else
   {
      kar2 = "0" + karidesunen + "年" + karmon + "月" + kartag + "日";
   }
   return kar2;
}
function hiduke3(kar1)
{
   if(itranu < 11)
   {
      karino1 = kar1;
      karino2 = kar1 + 1;
   }
   else
   {
      karino1 = kar1 - 1;
      karino2 = kar1;
   }
   if(karino2 < 10)
   {
      kar2 = "0" + karino1 + "～0" + karino2 + "年";
   }
   else if(karino1 < 10)
   {
      kar2 = "0" + karino1 + "～" + karino2 + "年";
   }
   else
   {
      kar2 = karino1 + "～" + karino2 + "年";
   }
   return kar2;
}
hiduke4 = function()
{
   if(kihon[2] < 91)
   {
      if(kiromi < 29)
      {
         herutta = kihon[1] - sune2;
      }
      else
      {
         herutta = kihon[1] - sune2 + 1;
      }
   }
   else if(kiromi < 29)
   {
      herutta = kihon[1] - sune2 + 1;
   }
   else
   {
      herutta = kihon[1] - sune2 + 2;
   }
   if(herutta < 10)
   {
      yearh = "0" + herutta + "年";
   }
   else
   {
      yearh = herutta + "年";
   }
};
