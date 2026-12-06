imareki = 25;
i = 1;
while(i < 7)
{
   kaminote = Math.floor((buin[i][11] + buin[i][12] + buin[i][13]) * 20 + (buin[i][25] + buin[i][26]) * 250);
   p = 1;
   while(p < 21)
   {
      if(kaminote > tuitui[imareki][p])
      {
         z = 21;
         while(z > p)
         {
            tuitui[imareki][z] = tuitui[imareki][z - 1];
            tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
            tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
            tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
            z--;
         }
         tuitui[imareki][p] = kaminote;
         tuitui[imareki][p + 25] = kihon[1];
         tuitui[imareki][p + 50] = buin[i][1];
         tuitui[imareki][p + 75] = buin[i][2];
         break;
      }
      p++;
   }
   i++;
}
imareki = 26;
i = 1;
while(i < 7)
{
   p = 1;
   while(p < 21)
   {
      if(buin[i][51] > tuitui[imareki][p])
      {
         z = 21;
         while(z > p)
         {
            tuitui[imareki][z] = tuitui[imareki][z - 1];
            tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
            tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
            tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
            z--;
         }
         tuitui[imareki][p] = buin[i][51];
         tuitui[imareki][p + 25] = kihon[1];
         tuitui[imareki][p + 50] = buin[i][1];
         tuitui[imareki][p + 75] = buin[i][2];
         break;
      }
      p++;
   }
   i++;
}
imareki = 27;
i = 1;
while(i < 7)
{
   p = 1;
   while(p < 21)
   {
      if(buin[i][54] > tuitui[imareki][p])
      {
         z = 21;
         while(z > p)
         {
            tuitui[imareki][z] = tuitui[imareki][z - 1];
            tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
            tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
            tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
            z--;
         }
         tuitui[imareki][p] = buin[i][54];
         tuitui[imareki][p + 25] = kihon[1];
         tuitui[imareki][p + 50] = buin[i][1];
         tuitui[imareki][p + 75] = buin[i][2];
         break;
      }
      p++;
   }
   i++;
}
imareki = 28;
i = 1;
while(i < 7)
{
   p = 1;
   while(p < 21)
   {
      if(buin[i][52] > tuitui[imareki][p])
      {
         z = 21;
         while(z > p)
         {
            tuitui[imareki][z] = tuitui[imareki][z - 1];
            tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
            tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
            tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
            z--;
         }
         tuitui[imareki][p] = buin[i][52];
         tuitui[imareki][p + 25] = kihon[1];
         tuitui[imareki][p + 50] = buin[i][1];
         tuitui[imareki][p + 75] = buin[i][2];
         break;
      }
      p++;
   }
   i++;
}
imareki = 29;
i = 1;
while(i < 7)
{
   p = 1;
   while(p < 21)
   {
      if(buin[i][53] > tuitui[imareki][p])
      {
         z = 21;
         while(z > p)
         {
            tuitui[imareki][z] = tuitui[imareki][z - 1];
            tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
            tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
            tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
            z--;
         }
         tuitui[imareki][p] = buin[i][53];
         tuitui[imareki][p + 25] = kihon[1];
         tuitui[imareki][p + 50] = buin[i][1];
         tuitui[imareki][p + 75] = buin[i][2];
         break;
      }
      p++;
   }
   i++;
}
imareki = 30;
i = 1;
while(i < 7)
{
   p = 1;
   while(p < 21)
   {
      if(buin[i][52] >= 400)
      {
         if(buin[i][53] / buin[i][52] > tuitui[imareki][p])
         {
            z = 21;
            while(z > p)
            {
               tuitui[imareki][z] = tuitui[imareki][z - 1];
               tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
               tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
               tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
               z--;
            }
            tuitui[imareki][p] = Math.floor(buin[i][53] / buin[i][52] * 100) / 100;
            tuitui[imareki][p + 25] = kihon[1];
            tuitui[imareki][p + 50] = buin[i][1];
            tuitui[imareki][p + 75] = buin[i][2];
            break;
         }
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 7)
{
   if(buin[i][33] < 22000)
   {
      kihon[91]++;
   }
   if(buin[i][34] < 81000)
   {
      kihon[92]++;
   }
   if(buin[i][35] < 174000)
   {
      kihon[93]++;
   }
   if(buin[i][35] < 168000)
   {
      kihon[94]++;
   }
   if(buin[i][36] < 3720)
   {
      kihon[95]++;
   }
   if(buin[i][36] < 3660)
   {
      kihon[96]++;
   }
   if(buin[i][53] > 4999)
   {
      kihon[97]++;
   }
   if(buin[i][33] > 9999)
   {
      kihon[98]++;
   }
   i++;
}
i = 7;
while(i < 25)
{
   p = 1;
   while(p < 501)
   {
      buin[i - 6][p] = buin[i][p];
      p++;
   }
   i++;
}
i = 300;
while(i > 140)
{
   kihon[i] = kihon[i - 40];
   i--;
}
i = 101;
while(i < 137)
{
   kihon[i] = 3;
   i++;
}
kihon[13] = kihon[12];
kihon[12] = 0;
if(kihon[9] == 0)
{
   if(kihon[13] > 2)
   {
      tuika[1][kihon[6]] = (kihon[13] - 2) * (kihon[13] - 1) * -5;
   }
}
i = 35;
while(i > 31)
{
   kihon[i] = kihon[i - 1];
   i--;
}
kihon[31] = kihon[6];
kihon[114] = 2;
if(kihon[6] < 17)
{
   kihon[115] = 2;
   kihon[116] = 2;
   kihon[117] = 2;
   kihon[118] = 2;
   kihon[119] = 2;
   kihon[122] = 2;
   kihon[123] = 2;
   kihon[124] = 2;
   kihon[125] = 2;
   kihon[126] = 2;
   kihon[129] = 2;
   kihon[130] = 2;
   kihon[132] = 2;
   kihon[133] = 2;
   kihon[134] = 2;
   kihon[135] = 2;
   kihon[137] = 2;
   kihon[138] = 6;
   kihon[139] = 2;
   kihon[140] = 4;
}
else
{
   kihon[115] = 6;
   kihon[116] = 6;
   kihon[117] = 6;
   kihon[118] = 6;
   kihon[119] = 6;
   kihon[122] = 6;
   kihon[123] = 6;
   kihon[124] = 6;
   kihon[125] = 6;
   kihon[126] = 6;
   kihon[129] = 6;
   kihon[130] = 6;
   kihon[132] = 6;
   kihon[133] = 6;
   kihon[134] = 6;
   kihon[135] = 6;
   kihon[137] = 6;
   kihon[138] = 2;
   kihon[139] = 6;
   kihon[140] = 4;
}
if(edohan == 1)
{
   kihon[54]++;
   this.gotoAndStop("エンディング");
}
