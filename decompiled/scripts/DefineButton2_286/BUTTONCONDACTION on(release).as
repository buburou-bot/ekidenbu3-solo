on(release){
   rebanda = 4;
   i = 1;
   while(i < 25)
   {
      if(buin[i][28] == 0)
      {
         yasumiire();
      }
      else if(buin[i][28] == 1)
      {
         itigun();
         rezohantei();
         kegahantei();
      }
      else if(buin[i][28] == 2)
      {
         nigun();
         rezohantei();
         kegahantei();
      }
      i++;
   }
   kojiren();
   jikohantei();
   kihon[2]++;
   this.gotoAndPlay("練習");
}
