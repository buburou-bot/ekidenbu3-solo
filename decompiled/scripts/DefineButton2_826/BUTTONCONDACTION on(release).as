on(release){
   if(sune != 1)
   {
      if(kihon[1] - 4 < sune)
      {
         sune--;
         sune2++;
         this.gotoAndPlay("スケジュール");
      }
      else if(kihon[2] < 91)
      {
         if(kihon[1] - 4 == sune)
         {
            sune--;
            sune2++;
            this.gotoAndPlay("スケジュール");
         }
      }
   }
}
