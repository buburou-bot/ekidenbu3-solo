uehyo = ekinama[itranu] + "駅伝";
i = 1;
while(i < 19)
{
   mest = "maruue" + i;
   this[mest] = ekinama[i] + "駅伝";
   i++;
}
kaki1 = tuitui[itranu][4] + "回";
kaki2 = tuitui[itranu][5] + "回";
if(tuitui[itranu][1] < 359999)
{
   kaki3 = tuitui[itranu][3] + "位";
   kaki4 = ekidenire(tuitui[itranu][1]);
   kaki5 = hiduke3(tuitui[itranu][2]);
}
else
{
   kaki3 = "---";
   kaki4 = "---";
   kaki5 = "";
}
i = 1;
while(i < 11)
{
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("歴駅");
   this[mest]._x = 0;
   this[mest]._y = i * 27 + 175;
   if(i <= ekikuka[itranu])
   {
      this[mest].krk1 = i + "区";
      if(itranu < 17)
      {
         this[mest].krk8 = kiroire(kukajo[itranu * 10 + i - 10][7]);
      }
      else
      {
         this[mest].krk8 = "12.0km";
      }
      if(tuitui[itranu][i + 20] > 0)
      {
         this[mest].krk2 = tuitui[itranu][i + 30];
         this[mest].krk3 = tuitui[itranu][i + 40];
         this[mest].krk5 = ekidenire(tuitui[itranu][i + 10]);
         this[mest].krk4 = hiduke3(tuitui[itranu][i + 20]);
      }
      this[mest].krk6 = tuitui[itranu][i + 50];
   }
   i++;
}
