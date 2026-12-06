on(release){
   if(kihon[2] < 91)
   {
      if(kihon[1] > sune + 1)
      {
         sekokesi();
         sune++;
         sune2--;
         this.gotoAndPlay("現在ポ");
      }
   }
   else if(kihon[1] > sune)
   {
      sekokesi();
      sune++;
      sune2--;
      this.gotoAndPlay("現在ポ");
   }
}
