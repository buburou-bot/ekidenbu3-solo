on(release){
   if(karino[19] == 0)
   {
      if(nokor > 4)
      {
         karino[19] = 5;
         sukahyo19 = karino[19] - 1;
         nokor -= 5;
         sukaue2 = "残り　" + nokor + "P";
      }
   }
   else if(karino[19] == 1)
   {
      karino[19] = 0;
      nokor += 5;
      sukahyo19 = "-";
      sukaue2 = "残り　" + nokor + "P";
   }
   else
   {
      karino[19]--;
      sukahyo19 = karino[19] - 1;
      sukaue2 = "残り　" + nokor + "P";
   }
}
