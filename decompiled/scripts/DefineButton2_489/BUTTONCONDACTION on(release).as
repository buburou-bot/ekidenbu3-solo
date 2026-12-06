on(release){
   i = 1;
   while(i < 6)
   {
      mastea = "rotenbu" + i;
      muriura = Math.floor(parseInt(this[mastea].text));
      if(muriura > 0 && muriura < 13)
      {
         kihon[25 + i] = muriura;
      }
      i++;
   }
   this.gotoAndPlay("設定");
}
