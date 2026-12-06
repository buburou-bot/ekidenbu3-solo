boosa3 = function()
{
   bansr = 0;
   p = 1;
   while(p < 13)
   {
      if(jiku[p] < 1)
      {
         imanoku = p;
         if(imanoku < 4)
         {
            imanank = "1500m?";
         }
         else if(imanoku < 7)
         {
            imanank = "5000m?";
         }
         else if(imanoku < 10)
         {
            imanank = "10000m?";
         }
         else
         {
            imanank = "ハーフ?";
         }
         bansr = 1;
         break;
      }
      p++;
   }
   if(bansr == 0)
   {
      imanank = "";
      imanoku = 0;
   }
   trace(jiku);
};
p = 1;
while(p < 25)
{
   trace(kukan[p]);
   i = 1;
   while(i < 13)
   {
      if(kukan[p] == i)
      {
         mest = "kiroko" + i;
         hag[i] = p;
         this[mest].etto = hag[i];
         if(p < 7)
         {
            this[mest].krk1 = "４年";
         }
         else if(p < 13)
         {
            this[mest].krk1 = "３年";
         }
         else if(p < 19)
         {
            this[mest].krk1 = "２年";
         }
         else
         {
            this[mest].krk1 = "１年";
         }
         if(i < 4)
         {
            this[mest].krk2 = "1500m";
         }
         else if(i < 7)
         {
            this[mest].krk2 = "5000m";
         }
         else if(i < 10)
         {
            this[mest].krk2 = "10000m";
         }
         else
         {
            this[mest].krk2 = "ハーフ";
         }
         this[mest].krk3 = "";
         this[mest].krk4 = "";
         this[mest].krk5 = "";
         this[mest].krk6 = "";
         this[mest].krk7 = buin[p][kihon[4]];
         buin[p][32] = buin[p][31];
         this[mest].krk11 = sijimoji[buin[p][32]];
         karikega = Math.floor(buin[p][18] / 30);
         this[mest].krk8.text = kegaaru[karikega];
         this[mest].krk8.textColor = kegairo[karikega];
         if(karikega < 4)
         {
            this[mest].krk9 = "";
         }
         else
         {
            this[mest].krk9 = buin[p][19];
         }
         marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
         if(marusuk < -51)
         {
            marusuk = -51;
         }
         this[mest].baa.clear();
         this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
         this[mest].baa.moveTo(-61,0);
         this[mest].baa.lineTo(marusuk,0);
      }
      i++;
   }
   p++;
}
