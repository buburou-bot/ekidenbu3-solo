on(release){
   if(karino[20] == 0)
   {
      if(nokor > 4)
      {
         karino[20] = 5;
         sukahyo20 = karino[20] - 1;
         nokor -= 5;
         sukaue2 = "残り　" + nokor + "P";
      }
   }
   else if(karino[20] == 1)
   {
      karino[20] = 0;
      nokor += 5;
      sukahyo20 = "-";
      sukaue2 = "残り　" + nokor + "P";
   }
   else
   {
      karino[20]--;
      sukahyo20 = karino[20] - 1;
      sukaue2 = "残り　" + nokor + "P";
   }
}
