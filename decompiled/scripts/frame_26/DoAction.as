if(this.kihonga.sebi.data.sebuyou1[2][2][1] == undefined)
{
   kometo1 = "　　NO DATA";
   komeo1 = "";
   komeo11 = "";
}
else
{
   kometo1 = this.kihonga.sebi.data.sebuyou1[2][31][5];
   if(this.kihonga.sebi.data.sebuyou1[2][31][1] < 10)
   {
      komeo1 = "0" + this.kihonga.sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   else
   {
      komeo1 = this.kihonga.sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   komeo11 = this.kihonga.hidukeire(this.kihonga.sebi.data.sebuyou1[2][31][2]);
}
if(this.kihonga.sebi.data.sebuyou2[2][2][1] == undefined)
{
   kometo2 = "　　NO DATA";
   komeo2 = "";
   komeo12 = "";
}
else
{
   kometo2 = this.kihonga.sebi.data.sebuyou2[2][31][5];
   if(this.kihonga.sebi.data.sebuyou2[2][31][1] < 10)
   {
      komeo2 = "0" + this.kihonga.sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   else
   {
      komeo2 = this.kihonga.sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   komeo12 = this.kihonga.hidukeire(this.kihonga.sebi.data.sebuyou2[2][31][2]);
}
if(this.kihonga.sebi.data.sebuyou3[2][2][1] == undefined)
{
   kometo3 = "　　NO DATA";
   komeo3 = "";
   komeo13 = "";
}
else
{
   kometo3 = this.kihonga.sebi.data.sebuyou3[2][31][5];
   if(this.kihonga.sebi.data.sebuyou3[2][31][1] < 10)
   {
      komeo3 = "0" + this.kihonga.sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   else
   {
      komeo3 = this.kihonga.sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   komeo13 = this.kihonga.hidukeire(this.kihonga.sebi.data.sebuyou3[2][31][2]);
}
this.stop();
