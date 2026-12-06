on(release){
   if(karino[21] == 0)
   {
      if(nokor > 4)
      {
         karino[21] = 5;
         sukahyo21 = karino[21] - 1;
         nokor -= 5;
         sukaue2 = "残り　" + nokor + "P";
      }
   }
   else if(karino[21] == 1)
   {
      karino[21] = 0;
      nokor += 5;
      sukahyo21 = "-";
      sukaue2 = "残り　" + nokor + "P";
   }
   else
   {
      karino[21]--;
      sukahyo21 = karino[21] - 1;
      sukaue2 = "残り　" + nokor + "P";
   }
}
