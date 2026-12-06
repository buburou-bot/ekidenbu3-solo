on(release){
   if(kihon[2] < 91)
   {
      if(kihon[1] > sune + 1)
      {
         sune++;
         sune2--;
         this.gotoAndPlay("スケジュール");
      }
   }
   else if(kihon[1] > sune)
   {
      sune++;
      sune2--;
      this.gotoAndPlay("スケジュール");
   }
}
