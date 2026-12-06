irename = [];
kouhoname = [];
kihon = [];
hyoka = [0,"S","S","S","A","B","C","D","E","F","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G","G"];
gettoo = [0,1,1,1,3,1,1,2,1,4,1,3,1];
kegaaru = ["A","A","B","C","D","E","F","F"];
kegairo = [3355596,3355596,52377,3368448,16763904,16737792,13382400,13382400];
ekinama = [0,"北虚海道","出偽雲","ロマ虚チック","北虚陸","伊偽勢","GP@埼玉","GP@岐阜","GP@和歌山","GP@広島","GP@福岡","HAGONE","阪虚神","沖虚縄","女偽子","四虚国","琵琶偽湖","","２部（仮）"];
ekikuka = [0,8,6,7,7,8,7,7,7,7,7,10,6,7,6,9,8,0,8];
kuropt = [0,50,40,35,30,25,20,17,14,11,8,5,5,5,5,5,2,2,2,2,2,0];
koremoji = [0,"自由","リハ","スピ","スタ","精神","上り","下り"];
sijimoji = ["フリー","飛ばせ","普通に","抑えろ"];
menurot = ["","スピ１","スピ２","スピ３","スピ４","スタ１","スタ２","スタ３","スタ４","精神１","精神２","精神３","精神４"];
ikamenba = ["","1500a","1500b","1500c","5000a","5000b","5000c","10000a","10000b","10000c","ハーフa","ハーフb","ハーフc"];
ikamena = ["","1500","5000","10000","ハーフ"];
sittai = [0,0.99,0.99,1,1,1,1.01,1.01,1.01,1.02,1.02,1.02,1.04,1.04,1.04,1.08,1.16];
hiron = [0,2,3,1,2,3,1,2,3,1,2,3,1,2,3,3,3];
kegan = [0,1,2,1,2,3,1,2,3,1,2,3,1,2,3,3,4];
matahue = [0,1,2,3,3,1,2,3,3,1,2,3,3];
matahue2 = [0,0,1,2,3,0,1,2,3,0,1,2,3];
sukajupa = [0,80,76,72,69,66,63,60,57,54,51,48,46,44,42,40,38];
buin = [];
sijikaz = [];
ekipoi = [];
kukajo = [];
daikijo = [];
nittei = [];
taitai = [];
deken = [];
sanji = [];
tuika = [];
tuitui = [];
kenkazu = [];
i = 1;
while(i < 121)
{
   sanji[i] = [];
   tuika[i] = [];
   tuitui[i] = [];
   sijikaz[i] = [];
   p = 1;
   while(p < 36)
   {
      sanji[i][p] = [];
      p++;
   }
   i++;
}
daikijo[36] = [];
i = 1;
while(i < 25)
{
   buin[i] = [];
   i++;
}
sebi = SharedObject.getLocal("objectname");
if(sebi.data.maos == undefined)
{
   sebi.data.sebuyou1 = [];
   sebi.data.sebuyou2 = [];
   sebi.data.sebuyou3 = [];
   i = 1;
   while(i < 124)
   {
      sebi.data.sebuyou1[i] = [];
      sebi.data.sebuyou2[i] = [];
      sebi.data.sebuyou3[i] = [];
      p = 1;
      while(p < 32)
      {
         sebi.data.sebuyou1[i][p] = [];
         sebi.data.sebuyou2[i][p] = [];
         sebi.data.sebuyou3[i][p] = [];
         p++;
      }
      i++;
   }
}
