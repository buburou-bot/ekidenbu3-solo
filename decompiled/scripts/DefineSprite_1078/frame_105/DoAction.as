sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 25)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   i++;
}
i = 1;
while(i < 25)
{
   mest = "kiroko" + i;
   p = 1;
   while(p < 25)
   {
      if(seizon[p] == 1)
      {
         if(karitime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = karitime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   this[mest].krk2 = buin[eins[i]][kihon[4]];
   if(eins[i] < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(eins[i] < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(eins[i] < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   if(derenai[eins[i]] == 1)
   {
      this[mest].krk3 = "---";
      this[mest].krk4 = "";
   }
   else
   {
      if(imabest[eins[i]] == 1)
      {
         this[mest].krk4 = "◎";
      }
      else
      {
         this[mest].krk4 = "";
      }
      if(taitai[nite + 1] == 104)
      {
         this[mest].krk3 = roadire(karitime[eins[i]]);
      }
      else
      {
         this[mest].krk3 = trackire(karitime[eins[i]]);
      }
   }
   i++;
}
