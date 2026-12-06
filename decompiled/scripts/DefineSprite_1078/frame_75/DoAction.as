mazu1 = "現在　 " + kihon[26] + "　" + menurot[kihon[26]];
mazu2 = "現在　 " + kihon[27] + "　" + menurot[kihon[27]];
mazu3 = "現在　 " + kihon[28] + "　" + menurot[kihon[28]];
mazu4 = "現在　 " + kihon[29] + "　" + menurot[kihon[29]];
mazu5 = "現在　 " + kihon[30] + "　" + menurot[kihon[30]];
if(kihon[14] == 0)
{
   onof1 = "OFF";
}
else
{
   onof1 = "ON";
}
if(kihon[15] == 0)
{
   onof2 = "OFF";
}
else
{
   onof2 = "ON";
}
if(kihon[16] == 0)
{
   onof3 = "OFF";
}
else
{
   onof3 = "ON";
}
if(kihon[17] == 0)
{
   onof4 = "OFF";
}
else
{
   onof4 = "ON";
}
if(kihon[18] == 0)
{
   onof5 = "OFF";
}
else
{
   onof5 = "ON";
}
switch(kihon[19])
{
   case 1:
      onof6 = "1500m";
      break;
   case 2:
      onof6 = "5000m";
      break;
   case 3:
      onof6 = "10000m";
      break;
   case 4:
      onof6 = "ハーフ";
      break;
   case 5:
      onof6 = "走力";
      break;
   case 6:
      onof6 = "性格勾配";
}
switch(kihon[20])
{
   case 0:
      onof8 = "OFF";
      break;
   case 1:
      onof8 = "0%";
      break;
   case 2:
      onof8 = "10%";
      break;
   case 3:
      onof8 = "20%";
      break;
   case 4:
      onof8 = "30%";
      break;
   case 5:
      onof8 = "40%";
      break;
   case 6:
      onof8 = "50%";
      break;
   case 7:
      onof8 = "60%";
      break;
   case 8:
      onof8 = "70%";
      break;
   case 9:
      onof8 = "80%";
}
i = 1;
while(i < 8)
{
   neft = "kogo" + i;
   this[neft] = koremoji[i];
   i++;
}
