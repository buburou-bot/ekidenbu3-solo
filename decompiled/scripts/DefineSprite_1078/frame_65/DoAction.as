nyubu = [];
if(kihon[1] < 10)
{
   sukaue1 = "0" + kihon[1] + "年　スカウト";
}
else
{
   sukaue1 = kihon[1] + "年　スカウト";
}
trace([kihon[8],kihon[10]]);
merro2 = [];
mat = Math.floor(Math.random() * 9) + 1;
i = 1;
while(i < 10)
{
   if(mat + i > 9)
   {
      merro2[i] = mat + i - 9;
   }
   else
   {
      merro2[i] = mat + i;
   }
   i++;
}
if(saisyoda == 5)
{
   karino[4] = 100;
   karino[8] = 120;
   karino[12] = 120;
   i = 13;
   while(i < 19)
   {
      karino[i] = Math.floor(Math.random() * 5);
      i++;
   }
   karino[14] = Math.floor(Math.random() * 4) + 6;
   karino[18] = Math.floor(Math.random() * 4) + 6;
}
else if(saisyoda == 6)
{
   karino[4] = 110;
   karino[8] = 90;
   karino[12] = 90;
   i = 13;
   while(i < 19)
   {
      karino[i] = Math.floor(Math.random() * 5);
      i++;
   }
   karino[14] = Math.floor(Math.random() * 4) + 6;
   karino[18] = Math.floor(Math.random() * 4) + 6;
}
else if(saisyoda == 7)
{
   karino[4] = 100;
   karino[8] = 80;
   karino[12] = 80;
   i = 13;
   while(i < 19)
   {
      karino[i] = Math.floor(Math.random() * 5);
      i++;
   }
   karino[14] = Math.floor(Math.random() * 4) + 6;
   karino[18] = Math.floor(Math.random() * 4) + 6;
}
else if(saisyoda == 8)
{
   karino[4] = 80;
   karino[8] = 60;
   karino[12] = 60;
   i = 13;
   while(i < 19)
   {
      karino[i] = Math.floor(Math.random() * 5);
      i++;
   }
}
sukanoko = 6;
atonan = "あと" + sukanoko + "人";
i = 1;
while(i < 10)
{
   nyubu[i] = [];
   nyubu[i][0] = 0;
   nyubu[i][1] = kouhoname[Math.floor(Math.random() * 5) * 90 + (merro2[i] - 1) * 10 + kihon[1] % 10 + 1];
   nyubu[i][2] = irename[Math.floor(Math.random() * 200) + 1];
   nyubu[i][3] = Math.floor(Math.random() * 365) + 1;
   nyubu[i][4] = Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + 157;
   nyubu[i][5] = Math.floor((Math.random() * 3 + 18) * nyubu[i][4] * nyubu[i][4] / 10000);
   nyubu[i][6] = Math.floor(Math.random() * 47) + 1;
   nyubu[i][18] = Math.floor(Math.random() * 100) + 20;
   nyubu[i][19] = 0;
   nyubu[i][21] = 0;
   nyubu[i][22] = Math.floor(Math.random() * 50) - 15;
   nyubu[i][23] = 0;
   if(i >= 4)
   {
      nyubu[i][24] = Math.floor(Math.random() * 5);
      nyubu[i][26] = Math.floor(Math.random() * 4);
      switch(nyubu[i][26])
      {
         case 0:
            nyubu[i][25] = Math.floor(Math.random() * 4) + 1;
            break;
         case 1:
            nyubu[i][25] = Math.floor(Math.random() * 4);
            break;
         case 2:
            nyubu[i][25] = Math.floor(Math.random() * 3);
            break;
         case 3:
            nyubu[i][25] = Math.floor(Math.random() * 2);
      }
      nyubu[i][25] += 0.5;
      nyubu[i][26] += 0.5;
   }
   nyubu[i][28] = 1;
   nyubu[i][29] = 1;
   nyubu[i][30] = 1;
   nyubu[i][31] = 0;
   nyubu[i][32] = 0;
   nyubu[i][33] = 599999;
   nyubu[i][34] = 599999;
   nyubu[i][35] = 599999;
   nyubu[i][36] = 35999;
   p = 41;
   while(p < 45)
   {
      nyubu[i][p] = 21;
      p++;
   }
   p = 51;
   while(p < 101)
   {
      nyubu[i][p] = 0;
      p++;
   }
   p = 1;
   while(p < 101)
   {
      nyubu[i][p * 4 + 97] = 0;
      p++;
   }
   i++;
}
if(karino[19] > 0)
{
   nyubu[1][24] = karino[19] - 1;
}
else
{
   nyubu[1][24] = Math.floor(Math.random() * 5);
}
if(karino[20] > 0)
{
   nyubu[2][24] = karino[20] - 1;
}
else
{
   nyubu[2][24] = Math.floor(Math.random() * 5);
}
if(karino[21] > 0)
{
   nyubu[3][24] = karino[21] - 1;
}
else
{
   nyubu[3][24] = Math.floor(Math.random() * 5);
}
nyubu[1][25] = karino[13] * 0.7 + Math.floor(Math.random() * 30) / 10;
nyubu[2][25] = karino[14] * 0.7 + Math.floor(Math.random() * 30) / 10;
nyubu[3][25] = karino[15] * 0.7 + Math.floor(Math.random() * 30) / 10;
nyubu[1][26] = karino[16] * 0.7 + Math.floor(Math.random() * 30) / 10;
nyubu[2][26] = karino[17] * 0.7 + Math.floor(Math.random() * 30) / 10;
nyubu[3][26] = karino[18] * 0.7 + Math.floor(Math.random() * 30) / 10;
nyubu[1][11] = Math.floor(Math.random() * 120) + 70 + kihon[10] + karino[1] * 10 + karino[4] * 2;
nyubu[1][12] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[5] * 10 + karino[8] * 2;
nyubu[1][13] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[9] * 10 + karino[12] * 2;
nyubu[2][11] = Math.floor(Math.random() * 120) + 70 + kihon[10] + karino[2] * 10 + karino[4] * 2;
nyubu[2][12] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[6] * 10 + karino[8] * 2;
nyubu[2][13] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[10] * 10 + karino[12] * 2;
nyubu[3][11] = Math.floor(Math.random() * 120) + 70 + kihon[10] + karino[3] * 10 + karino[4] * 2;
nyubu[3][12] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[7] * 10 + karino[8] * 2;
nyubu[3][13] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[11] * 10 + karino[12] * 2;
i = 4;
while(i < 10)
{
   nyubu[i][11] = Math.floor(Math.random() * 120) + 70 + kihon[10] + karino[4] * 2;
   nyubu[i][12] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[8] * 2;
   nyubu[i][13] = Math.floor(Math.random() * 120) + 20 + kihon[10] + karino[12] * 2;
   i++;
}
i = 1;
while(i < 10)
{
   p = 11;
   while(p < 14)
   {
      if(kihon[9] == 0)
      {
         nyubu[i][p + 3] = nyubu[i][p] + Math.floor(Math.random() * 100);
         if(nyubu[i][p] > 400)
         {
            nyubu[i][p + 3] = nyubu[i][p];
         }
         else if(nyubu[i][p + 3] > 400)
         {
            nyubu[i][p + 3] = 400;
         }
      }
      else
      {
         nyubu[i][p + 3] = 500;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 10)
{
   this.attachMovie("kirokko","kiroko" + i,6000 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("スカ個人");
   this[mest]._x = 50;
   this[mest]._y = i * 48;
   this[mest].saiyo = i;
   this[mest].sususu1 = nyubu[i][1];
   this[mest].sususu2 = nyubu[i][2];
   this[mest].sususu3 = hyoka[7 - Math.floor((nyubu[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((nyubu[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((nyubu[i][13] - 231) / 60)];
   karisupi = nyubu[i][11] - 15;
   karisuta = nyubu[i][12] - 10;
   karisesi = nyubu[i][13] - 10;
   karitime = Math.floor((78000 + (500 - karisesi) * 6 + (500 - karisuta) * 7 + (500 - karisupi) * 14) * (1 + Math.random() * 0.005));
   if(karitime < 85000)
   {
      karitime += Math.floor((85000 - karitime) / 3);
   }
   this[mest].sususu4 = trackire(karitime);
   this[mest].sususu5 = nyubu[i][4] + "cm";
   this[mest].sususu6 = nyubu[i][5] + "kg";
   this[mest].sususu7 = deken[nyubu[i][6]] + "出身";
   this[mest].sususu8 = nyubu[i][24];
   this[mest].sususu9 = Math.floor(nyubu[i][25]);
   this[mest].sususu10 = Math.floor(nyubu[i][26]);
   this[mest].sususu11 = "---";
   i++;
}
