i = 1;
while(i < 13)
{
   this.attachMovie("kirokko","kiroko" + i,6400 + i);
   mest = "kiroko" + i;
   this[mest]._x = 20;
   this[mest]._y = i * 30 + 30;
   this[mest].gotoAndStop("イン区別");
   trace(kukan[i]);
   i++;
}
deron = 1;
p = 1;
while(p < 25)
{
   if(kukan[p] == 1)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "1500m";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
p = 1;
while(p < 25)
{
   if(kukan[p] == 2)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "5000m";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
p = 1;
while(p < 25)
{
   if(kukan[p] == 3)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "10000m";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
p = 1;
while(p < 25)
{
   if(kukan[p] == 4)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "ハーフ";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
sitei1 = sijimoji[0];
sitei2 = sijimoji[1];
sitei3 = sijimoji[2];
sitei4 = sijimoji[3];
