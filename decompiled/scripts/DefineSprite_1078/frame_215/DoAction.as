uehyo = "";
uehyo2 = "";
uehyo3 = "";
uehyo4 = "";
uehyo5 = "";
uehyo6 = "";
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("一覧");
   if(itranu == 10)
   {
      this[mest].gotoAndStop("一覧勾配");
   }
   this[mest]._x = Math.floor((i - 1) / 12) * 310 + 40;
   this[mest]._y = (i - 1) % 12 * 30 + 105;
   this[mest].krk2 = buin[i][kihon[4]];
   this[mest].rere = i;
   if(i < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(i < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(i < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   switch(itranu)
   {
      case 1:
      case 2:
      case 3:
         if(buin[i][32 + itranu] == 599999)
         {
            this[mest].krk3 = "---";
         }
         else
         {
            this[mest].krk3 = trackire(buin[i][32 + itranu]);
         }
         break;
      case 4:
         if(buin[i][36] == 35999)
         {
            this[mest].krk3 = "---";
         }
         else
         {
            this[mest].krk3 = roadire(buin[i][36]);
         }
         break;
      case 5:
         uehyo = "スピード・スタミナ・精神力";
         this[mest].krk3 = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
         break;
      case 6:
         uehyo = "駅伝出場数　(区間賞)";
         this[mest].krk3 = buin[i][51] + "　(" + buin[i][54] + ")";
         break;
      case 7:
         uehyo = "駅伝走行距離";
         this[mest].krk3 = kiroire(buin[i][52]);
         break;
      case 8:
         uehyo = "駅伝貢献度";
         this[mest].krk3 = buin[i][53];
         break;
      case 9:
         uehyo = "貢献度/km";
         if(buin[i][51] > 0)
         {
            this[mest].krk3 = koukenire(Math.floor(buin[i][53] / buin[i][52] * 100) / 100);
         }
         else
         {
            this[mest].krk3 = "---";
         }
         break;
      case 10:
         uehyo3 = "性格　 /";
         uehyo4 = "上り";
         uehyo5 = "下り";
         uehyo6 = "/";
         this[mest].krk3 = buin[i][24];
         this[mest].krk4 = Math.floor(buin[i][25]);
         this[mest].krk5 = Math.floor(buin[i][26]);
   }
   i++;
}
if(itranu < 5)
{
   sub = [];
   eins = [];
   seizon = [];
   i = 1;
   while(i < 25)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      i++;
   }
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 25)
      {
         if(seizon[p] == 1)
         {
            if(buin[p][32 + itranu] < sub[i])
            {
               eins[i] = p;
               sub[i] = buin[p][32 + itranu];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      i++;
   }
   p = 1;
   while(p < 25)
   {
      mest = "kirohi" + eins[p];
      if(p < 11)
      {
         this[mest].krk4 = p;
      }
      else
      {
         this[mest].krk4 = " ";
      }
      if(itranu == 5)
      {
         this[mest].krk4 = " ";
      }
      p++;
   }
   joi = 0;
   p = 1;
   while(p < 11)
   {
      joi += sub[p];
      p++;
   }
}
if(itranu == 1)
{
   uehyo = "1500m　　上位10人平均";
   uehyo2 = trackire(Math.floor(joi / 10));
}
else if(itranu == 2)
{
   uehyo = "5000m　　上位10人平均";
   uehyo2 = trackire(Math.floor(joi / 10));
}
else if(itranu == 3)
{
   uehyo = "10000m　　上位10人平均";
   uehyo2 = trackire(Math.floor(joi / 10));
}
else if(itranu == 4)
{
   uehyo = "ハーフ　　上位10人平均";
   uehyo2 = roadire(Math.floor(joi / 10));
}
