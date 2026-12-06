if(sebi.data.sebuyou1[2][2][1] == undefined)
{
   kometo1 = "　　NO DATA";
   komeo1 = "";
   komeo11 = "";
}
else
{
   kometo1 = sebi.data.sebuyou1[2][31][5];
   if(sebi.data.sebuyou1[2][31][1] < 10)
   {
      komeo1 = "0" + sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   else
   {
      komeo1 = sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   komeo11 = hidukeire(sebi.data.sebuyou1[2][31][2]);
}
if(sebi.data.sebuyou2[2][2][1] == undefined)
{
   kometo2 = "　　NO DATA";
   komeo2 = "";
   komeo12 = "";
}
else
{
   kometo2 = sebi.data.sebuyou2[2][31][5];
   if(sebi.data.sebuyou2[2][31][1] < 10)
   {
      komeo2 = "0" + sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   else
   {
      komeo12 = sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   komeo12 = hidukeire(sebi.data.sebuyou2[2][31][2]);
}
if(sebi.data.sebuyou3[2][2][1] == undefined)
{
   kometo3 = "　　NO DATA";
   komeo3 = "";
   komeo13 = "";
}
else
{
   kometo3 = sebi.data.sebuyou3[2][31][5];
   if(sebi.data.sebuyou3[2][31][1] < 10)
   {
      komeo3 = "0" + sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   else
   {
      komeo3 = sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   komeo13 = hidukeire(sebi.data.sebuyou3[2][31][2]);
}
mamaru1 = "◎";
mamaru2 = "";
kihon[9] = 0;
