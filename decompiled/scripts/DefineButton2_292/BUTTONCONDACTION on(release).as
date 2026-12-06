on(release){
   rebanda = 10;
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
         mahiro = Math.ceil(2 + berut / 10);
         if(mahiro > 5)
         {
            mahiro = mahiro * 3 - 10;
         }
         buin[i][21] += mahiro;
         rezohantei();
         kegahantei();
      }
      else if(buin[i][28] == 2)
      {
         nigun();
         mahiro = Math.ceil(1 + berut / 10);
         if(mahiro > 5)
         {
            mahiro = mahiro * 3 - 10;
         }
         buin[i][21] += mahiro;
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
