uehyo = "";
i = 1;
while(i < 21)
{
   this.rekiclip.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this.rekiclip[mest].gotoAndStop("歴代入れ");
   this.rekiclip[mest]._x = 0;
   this.rekiclip[mest]._y = i * 30 + 20;
   this.rekiclip[mest].krk1 = i + "位";
   this.rekiclip[mest].krk2 = tuitui[20 + itranu][i + 50];
   this.rekiclip[mest].krk3 = tuitui[20 + itranu][i + 75];
   switch(itranu)
   {
      case 1:
         uehyo = "歴代　　1500m";
         this.rekiclip[mest].krk5 = trackire(tuitui[20 + itranu][i]);
         this.rekiclip[mest].krk4 = hiduke2(tuitui[20 + itranu][i + 25]);
         break;
      case 2:
         uehyo = "歴代　　5000m";
         this.rekiclip[mest].krk5 = trackire(tuitui[20 + itranu][i]);
         this.rekiclip[mest].krk4 = hiduke2(tuitui[20 + itranu][i + 25]);
         break;
      case 3:
         uehyo = "歴代　　10000m";
         this.rekiclip[mest].krk5 = trackire(tuitui[20 + itranu][i]);
         this.rekiclip[mest].krk4 = hiduke2(tuitui[20 + itranu][i + 25]);
         break;
      case 4:
         uehyo = "歴代　　ハーフ";
         this.rekiclip[mest].krk5 = roadire(tuitui[20 + itranu][i]);
         this.rekiclip[mest].krk4 = hiduke2(tuitui[20 + itranu][i + 25]);
         break;
      case 5:
         uehyo = "歴代　　走力合計";
         this.rekiclip[mest].krk5 = tuitui[20 + itranu][i];
         this.rekiclip[mest].krk4 = tuitui[20 + itranu][i + 25] + "年卒";
         break;
      case 6:
         uehyo = "歴代　　駅伝出場数";
         this.rekiclip[mest].krk5 = tuitui[20 + itranu][i] + "回";
         this.rekiclip[mest].krk4 = tuitui[20 + itranu][i + 25] + "年卒";
         break;
      case 7:
         uehyo = "歴代　　駅伝区間賞";
         this.rekiclip[mest].krk5 = tuitui[20 + itranu][i] + "回";
         this.rekiclip[mest].krk4 = tuitui[20 + itranu][i + 25] + "年卒";
         break;
      case 8:
         uehyo = "歴代　　駅伝走行距離";
         this.rekiclip[mest].krk5 = kiroire(tuitui[20 + itranu][i]);
         this.rekiclip[mest].krk4 = tuitui[20 + itranu][i + 25] + "年卒";
         break;
      case 9:
         uehyo = "歴代　　駅伝貢献度";
         this.rekiclip[mest].krk5 = tuitui[20 + itranu][i];
         this.rekiclip[mest].krk4 = tuitui[20 + itranu][i + 25] + "年卒";
         break;
      case 10:
         uehyo = "歴代　　貢献度/km";
         this.rekiclip[mest].krk5 = koukenire(tuitui[20 + itranu][i]);
         this.rekiclip[mest].krk4 = tuitui[20 + itranu][i + 25] + "年卒";
   }
   if(tuitui[20 + itranu][i + 25] == 0)
   {
      this.rekiclip[mest].krk2 = "";
      this.rekiclip[mest].krk3 = "";
      this.rekiclip[mest].krk4 = "";
      this.rekiclip[mest].krk5 = "";
   }
   i++;
}
