i = 1;
while(i < 25)
{
   tekf1 = "";
   tekf2 = "";
   mest = "kiroko" + i;
   switch(maedasi)
   {
      case 1:
         this[mest].krk3.text = trackire(buin[i][33]);
         break;
      case 2:
         this[mest].krk3.text = trackire(buin[i][34]);
         break;
      case 3:
         this[mest].krk3.text = trackire(buin[i][35]);
         break;
      case 4:
         this[mest].krk3.text = roadire(buin[i][36]);
         break;
      case 5:
         this[mest].krk3.text = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
         break;
      case 6:
         tekf1 = new TextFormat();
         tekf1.color = 16711680;
         this[mest].krk3.text = buin[i][24] + " / " + Math.floor(buin[i][25]) + " / " + Math.floor(buin[i][26]);
         this[mest].krk3.setTextFormat(3,6,tekf1);
         tekf2 = new TextFormat();
         tekf2.color = 255;
         this[mest].krk3.setTextFormat(7,10,tekf2);
   }
   i++;
}
