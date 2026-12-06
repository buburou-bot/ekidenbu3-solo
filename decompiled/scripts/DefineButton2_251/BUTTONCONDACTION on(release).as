on(release){
   if(this.groll.text.length != 0)
   {
      kihon[5] = this.groll.text.substring(0,6) + "大";
      tuduki = 2;
      if(kihon[9] == 0)
      {
         this.play();
      }
      else
      {
         this.gotoAndPlay("イージー");
      }
   }
}
