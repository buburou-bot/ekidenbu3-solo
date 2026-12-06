if(kihon[52] == 0)
{
   senaka1 = "---";
   serepo1 = 0;
}
else
{
   senaka1 = kihon[52] + "年";
   serepo1 = 50;
}
senaka2 = kihon[53] + "年";
if(kihon[53] > 50)
{
   serepo2 = 50;
}
else
{
   serepo2 = kihon[53];
}
senaka3 = kihon[51] + "pt";
if(kihon[51] > 2500)
{
   serepo3 = 250;
}
else
{
   serepo3 = Math.floor(kihon[51] / 10);
}
senaka4 = kihon[54] + "回";
if(kihon[54] > 10)
{
   serepo4 = 100;
}
else
{
   serepo4 = kihon[54] * 10;
}
senaka5 = kihon[55] + "勝";
if(kihon[55] > 100)
{
   serepo5 = 200;
}
else
{
   serepo5 = kihon[55] * 2;
}
senaka6 = kihon[56] + "勝";
serepo6 = kihon[56] * 3;
senaka7 = kihon[58] + "回";
if(kihon[58] > 300)
{
   serepo7 = 100;
}
else
{
   serepo7 = Math.floor(kihon[58] / 3);
}
karinono = 0;
i = 1;
while(i < 17)
{
   p = 1;
   while(p < 11)
   {
      if(tuitui[i][p + 50] > 0)
      {
         karinono++;
      }
      p++;
   }
   i++;
}
senaka8 = karinono + "区間";
serepo8 = karinono;
senaka9 = Math.floor(kihon[61] / 10);
if(kihon[61] > 19000)
{
   serepo9 = 45;
}
else if(kihon[61] < 10000)
{
   serepo9 = 0;
}
else
{
   serepo9 = Math.floor((kihon[61] - 10000) / 200);
}
senaka10 = kihon[62] + "回";
if(kihon[62] > 0)
{
   serepo10 = 20;
}
else
{
   serepo10 = 0;
}
senaka11 = kihon[63] + "回";
if(kihon[63] > 0)
{
   serepo11 = 20;
}
else
{
   serepo11 = 0;
}
sekken = 0;
i = 1;
while(i < 12)
{
   terr = "serepo" + i;
   tery = "semigi" + i;
   wakara1 = Math.floor(this[terr] / 10);
   wakara2 = this[terr] - wakara1 * 10;
   this[tery] = wakara1 + "." + wakara2;
   sekken += this[terr];
   i++;
}
sekken1 = Math.floor(sekken / 10);
sekken2 = sekken - sekken1 * 10;
segoke = sekken1 + "." + sekken2;
if(kihon[9] == 0)
{
   nomae = "ノーマルモード";
}
else
{
   nomae = "イージーモード";
}
