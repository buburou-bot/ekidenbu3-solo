on(release){
   if(mos > 0 && mos < 48)
   {
      karinke = mos;
   }
   else
   {
      karinke = 0;
   }
   kihon[8] = 0;
   if(nokor > 100)
   {
      kihon[8] = 100;
   }
   else
   {
      kihon[8] = nokor;
   }
   this.gotoAndStop("スカウト３");
}
