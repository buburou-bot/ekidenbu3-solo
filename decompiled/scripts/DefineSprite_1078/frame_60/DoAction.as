karino = [];
if(kihon[1] < 20)
{
   nokor1 = kihon[1] * 2;
}
else
{
   nokor1 = 40;
}
if(kihon[6] < 17)
{
   nokor2 = sukajupa[kihon[6]];
}
else if(kihon[6] < 34)
{
   nokor2 = 68 - kihon[6] * 2;
}
else
{
   nokor2 = 0;
}
nokor = nokor1 + nokor2 + kihon[8];
sukaue2 = "残り　" + nokor + "P";
if(kihon[1] < 10)
{
   sukaue1 = "0" + kihon[1] + "年　スカウト";
}
else
{
   sukaue1 = kihon[1] + "年　スカウト";
}
i = 1;
while(i < 30)
{
   karino[i] = 0;
   i++;
}
i = 1;
while(i < 19)
{
   matarae = "sukahyo" + i;
   this[matarae] = "0";
   i++;
}
sukahyo19 = "-";
sukahyo20 = "-";
sukahyo21 = "-";
