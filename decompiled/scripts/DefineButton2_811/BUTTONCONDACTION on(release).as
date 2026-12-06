on(release){
   if(sune != 1)
   {
      if(kihon[1] - 25 < sune)
      {
         sekokesi();
         sune--;
         sune2++;
         this.gotoAndPlay("現在ポ");
      }
      else if(kihon[2] < 91)
      {
         if(kihon[1] - 25 == sune)
         {
            sekokesi();
            sune--;
            sune2++;
            this.gotoAndPlay("現在ポ");
         }
      }
   }
}
