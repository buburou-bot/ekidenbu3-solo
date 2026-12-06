on(release){
   if(imakuka > kukaan)
   {
      herasiire();
      kihon[2]++;
      rentuku();
      this.gotoAndPlay("練習");
   }
   else
   {
      if(kukamo == 11)
      {
         if(imakuka == 6)
         {
            herasiire();
            kihon[2]++;
         }
      }
      this.gotoAndPlay("総合１");
   }
}
