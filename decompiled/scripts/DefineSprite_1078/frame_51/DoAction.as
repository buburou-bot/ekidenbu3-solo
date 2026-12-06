edohan = 0;
if(kihon[6] < 17)
{
   if(kihon[51] < tuika[1][kihon[6]])
   {
      kihon[51] = tuika[1][kihon[6]];
   }
}
if(kihon[57] > kihon[56])
{
   kihon[56] = kihon[57];
}
kihon[57] = 0;
if(kihon[10] < 130)
{
   if(kihon[6] > 16)
   {
      if(kihon[10] < (37 - kihon[6]) * 2.5)
      {
         kihon[10] = (37 - kihon[6]) * 2.5;
      }
   }
   else
   {
      matawa = 50 + Math.floor(kihon[51] / 25);
      if(kihon[10] < matawa)
      {
         kihon[10] = matawa;
      }
      if(kihon[10] > 130)
      {
         kihon[10] = 130;
      }
   }
}
i = 30;
while(i > 5)
{
   p = 1;
   while(p < 57)
   {
      tuika[i][p] = tuika[i - 1][p];
      p++;
   }
   i--;
}
karikaript = [];
i = 1;
while(i < 17)
{
   karikaript[i] = tuika[1][i];
   i++;
}
karikaript.sort(Array.NUMERIC);
karitui = [];
sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 17)
{
   sub[i] = -20000000;
   seizon[i] = 1;
   i++;
}
i = 1;
while(i < 17)
{
   p = 1;
   while(p < 17)
   {
      if(seizon[tuika[3][p]] == 1)
      {
         if(tuika[1][tuika[3][p]] > sub[i])
         {
            eins[i] = tuika[3][p];
            sub[i] = tuika[1][tuika[3][p]];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 17)
{
   karitui[i] = tuika[2][eins[i]];
   tuika[1][i] = 0;
   i++;
}
i = 1;
while(i < 17)
{
   tuika[2][i] = karitui[i];
   tuika[3][i] = i;
   i++;
}
if(tuika[2][1] == 36)
{
   edohan = 1;
   edohan2 = karikaript[15];
}
otita1 = tuika[2][15];
otita2 = tuika[2][16];
i = 17;
while(i < 37)
{
   karitui[i] = tuika[1][i];
   tuika[3][i] = i;
   i++;
}
i = 17;
while(i < 37)
{
   tuika[2][i] = karitui[i];
   i++;
}
otita3 = tuika[2][17];
otita4 = tuika[2][18];
i = 1;
while(i < 37)
{
   tuika[5][i] = tuika[2][i];
   i++;
}
i = 41;
while(i < 57)
{
   tuika[5][i] = karikaript[i - 41];
   i++;
}
tuika[2][15] = otita3;
tuika[2][16] = otita4;
tuika[2][17] = otita1;
tuika[2][18] = otita2;
i = 1;
while(i < 37)
{
   if(tuika[2][i] == 36)
   {
      kihon[6] = i;
   }
   i++;
}
if(kihon[6] < 17)
{
   if(kihon[52] == 0)
   {
      kihon[52] = kihon[1];
   }
   kihon[53]++;
}
i = 1;
while(i < 17)
{
   tuika[4][tuika[2][i]] = Math.floor(Math.random() * 7);
   i++;
}
i = 120;
while(i > 24)
{
   p = 1;
   while(p < 21)
   {
      z = 1;
      while(z < 91)
      {
         sanji[i][p][z] = sanji[i - 24][p][z];
         z++;
      }
      p++;
   }
   i--;
}
