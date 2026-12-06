i = 1;
while(i < 25)
{
   mest = "kiroko" + i;
   if(derenai[i] == 1)
   {
      this[mest].krk3 = "---";
      this[mest].krk4 = "";
   }
   else
   {
      if(imabest[i] == 1)
      {
         this[mest].krk4 = "◎";
      }
      else
      {
         this[mest].krk4 = "";
      }
      if(taitai[nite + 1] == 104)
      {
         this[mest].krk3 = roadire(karitime[i]);
      }
      else
      {
         this[mest].krk3 = trackire(karitime[i]);
      }
   }
   this[mest].krk2 = buin[i][kihon[4]];
   if(i < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(i < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(i < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   i++;
}
