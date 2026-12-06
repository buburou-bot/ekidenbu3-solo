if(kihon[2] == 366)
{
   kihon[2] = 1;
   kihon[1]++;
}
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
kihon[31] = kihon[6];
surotto = "スロット" + tuduki;
ritorai = "リトライ" + kihon[13];
rumas = "rito" + tuduki;
if(sebi.data[rumas] == 0)
{
   zumi = "済";
}
else
{
   zumi = "";
}
rotehen = kihon[25] + "番　" + menurot[kihon[25 + kihon[25]]];
hiddu = hidukeire(kihon[2]);
tyouseiire();
if(kihon[2] < 92)
{
   i = 29;
   while(i < 40)
   {
      if(nittei[i] < kihon[2])
      {
         nite = i;
      }
      i++;
   }
}
else if(kihon[2] < 106)
{
   kihon[140] = 1;
   nite = 0;
}
else
{
   i = 1;
   while(i < 29)
   {
      if(nittei[i] < kihon[2])
      {
         nite = i;
      }
      i++;
   }
}
rendasi();
if(kihon[2] == nittei[nite + 1])
{
   if(taitai[nite + 1] < 17)
   {
      if(kihon[100 + nite + 1] < 7)
      {
         kukamo = taitai[nite + 1];
         kukaan = ekikuka[taitai[nite + 1]];
         ekitobi();
      }
   }
   else if(taitai[nite + 1] < 50)
   {
      if(kihon[100 + nite + 1] < 7)
      {
         ekitobi2();
      }
   }
   else if(taitai[nite + 1] == 60)
   {
      if(kihon[140] == 1)
      {
         renkesi();
         this.gotoAndPlay("スカ前");
      }
   }
   else if(kihon[100 + nite + 1] == 1)
   {
      kihon[100 + nite + 1] = 4;
      renkesi();
      this.gotoAndPlay("記録会前");
   }
   else
   {
      kihon[100 + nite + 1] = 5;
   }
}
trace([buin[19][21],buin[19][22]]);
