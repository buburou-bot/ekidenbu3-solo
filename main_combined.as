//===== frame_2/DoAction.as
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

//===== frame_3/DoAction.as

//===== frame_4/DoAction.as
kukajo[1] = [2230,0.25,0.3,0.27,1,1,6,13.5,2476];
kukajo[2] = [1160,0.18,0.12,0.13,2,2,8,7.2,1289];
kukajo[3] = [1430,0.2,0.17,0.15,0,1,8,8.9,1586];
kukajo[4] = [2370,0.21,0.3,0.32,1,0,13,14.3,2619];
kukajo[5] = [990,0.18,0.09,0.11,1,1,7,6.2,1104];
kukajo[6] = [1760,0.2,0.25,0.2,1,1,8,10.8,1955];
kukajo[7] = [1900,0.23,0.27,0.18,0,0,8,11.6,2104];
kukajo[8] = [2520,0.27,0.33,0.32,2,2,15,15,2796];
kukajo[11] = [1290,0.26,0.12,0.12,1,1,6,8,1440];
kukajo[12] = [920,0.18,0.08,0.08,0,0,7,5.8,1022];
kukajo[13] = [1270,0.17,0.16,0.12,0,0,14,7.9,1405];
kukajo[14] = [980,0.2,0.1,0.08,0,0,9,6.2,1094];
kukajo[15] = [1020,0.17,0.1,0.11,1,1,8,6.4,1134];
kukajo[16] = [1670,0.2,0.22,0.22,2,2,14,10.2,1862];
kukajo[21] = [3330,0.22,0.28,0.58,50,2,1,16.9,3654];
kukajo[22] = [2030,0.18,0.23,0.3,14,0,2,11.5,2243];
kukajo[23] = [3020,0.27,0.36,0.48,26,33,4,17.4,3353];
kukajo[24] = [1940,0.32,0.25,0.23,0,39,3,12.9,2180];
kukajo[25] = [1440,0.22,0.16,0.19,5,16,10,9.1,1611];
kukajo[26] = [2470,0.25,0.25,0.4,14,22,4,14.7,2740];
kukajo[27] = [1150,0.21,0.15,0.08,0,8,6,7.4,1282];
kukajo[31] = [1100,0.21,0.1,0.08,1,2,7,6.9,1217];
kukajo[32] = [1610,0.22,0.18,0.18,1,1,11,9.9,1784];
kukajo[33] = [1870,0.25,0.16,0.27,11,10,4,11.2,2074];
kukajo[34] = [1130,0.19,0.12,0.1,0,1,12,7.1,1253];
kukajo[35] = [1500,0.2,0.19,0.16,0,0,11,9.3,1665];
kukajo[36] = [1230,0.2,0.13,0.11,0,1,11,7.7,1362];
kukajo[37] = [2020,0.21,0.25,0.25,2,2,6,12.2,2233];
kukajo[41] = [2430,0.35,0.28,0.26,1,1,15,14.6,2697];
kukajo[42] = [2170,0.26,0.3,0.25,0,0,12,13.2,2413];
kukajo[43] = [1550,0.26,0.17,0.15,0,0,7,9.5,1724];
kukajo[44] = [2340,0.27,0.27,0.32,1,1,10,14,2598];
kukajo[45] = [1900,0.24,0.26,0.22,0,0,12,11.6,2116];
kukajo[46] = [2030,0.23,0.3,0.22,0,0,11,12.3,2255];
kukajo[47] = [1970,0.22,0.24,0.26,1,0,12,11.9,2186];
kukajo[48] = [3330,0.35,0.42,0.48,2,2,5,19.7,3705];
kukajo[51] = [1920,0.24,0.26,0.2,0,0,8,11.6,2130];
kukajo[52] = [2560,0.28,0.34,0.32,1,0,6,15.3,2842];
kukajo[53] = [1490,0.2,0.18,0.16,0,1,9,9.2,1652];
kukajo[54] = [1630,0.2,0.2,0.21,1,0,10,9.9,1813];
kukajo[55] = [1200,0.16,0.17,0.12,0,0,7,7.4,1335];
kukajo[56] = [1740,0.21,0.23,0.21,0,0,12,10.6,1935];
kukajo[57] = [2240,0.23,0.32,0.26,0,1,10,13.5,2483];
kukajo[61] = [1750,0.22,0.18,0.24,5,0,12,10.4,1942];
kukajo[62] = [1250,0.16,0.12,0.16,10,0,2,7.2,1382];
kukajo[63] = [2620,0.21,0.3,0.43,5,0,5,15.4,2902];
kukajo[64] = [2360,0.22,0.27,0.35,9,7,4,13.9,2612];
kukajo[65] = [2300,0.26,0.26,0.3,2,9,14,14,2546];
kukajo[66] = [1850,0.27,0.21,0.21,0,10,12,11.6,2057];
kukajo[67] = [1680,0.24,0.2,0.17,0,5,12,10.4,1863];
kukajo[71] = [2140,0.25,0.22,0.31,8,2,2,12.6,2374];
kukajo[72] = [1280,0.18,0.12,0.16,5,0,13,7.7,1418];
kukajo[73] = [1750,0.25,0.2,0.18,0,6,3,10.9,1939];
kukajo[74] = [1520,0.22,0.18,0.17,0,5,15,9.5,1691];
kukajo[75] = [2730,0.25,0.33,0.42,6,4,4,16,3030];
kukajo[76] = [1840,0.21,0.22,0.24,5,3,11,11,2041];
kukajo[77] = [2090,0.29,0.25,0.22,0,4,13,12.8,2318];
kukajo[81] = [2030,0.24,0.22,0.26,5,2,14,12,2246];
kukajo[82] = [1300,0.22,0.15,0.11,1,4,13,8.2,1444];
kukajo[83] = [2170,0.21,0.23,0.3,5,1,2,12.7,2392];
kukajo[84] = [1350,0.24,0.15,0.12,1,5,7,8.5,1503];
kukajo[85] = [1690,0.18,0.2,0.24,5,2,11,10,1876];
kukajo[86] = [3030,0.24,0.32,0.48,5,6,6,17.9,3342];
kukajo[87] = [2250,0.25,0.3,0.25,3,5,14,13.5,2490];
kukajo[91] = [2250,0.24,0.28,0.27,3,0,15,13.4,2487];
kukajo[92] = [1810,0.18,0.18,0.29,17,4,1,10.2,2005];
kukajo[93] = [1640,0.27,0.21,0.17,0,15,3,10.5,1835];
kukajo[94] = [2010,0.23,0.27,0.23,0,1,15,12.2,2229];
kukajo[95] = [1490,0.18,0.23,0.15,0,0,9,9.2,1658];
kukajo[96] = [1490,0.17,0.2,0.18,2,2,12,9.1,1655];
kukajo[97] = [2380,0.22,0.26,0.35,5,5,6,14.2,2629];
kukajo[101] = [3630,0.4,0.45,0.45,0,0,10,21.4,4020];
kukajo[102] = [4000,0.3,0.5,0.65,6,3,5,23.2,4435];
kukajo[103] = [3640,0.35,0.5,0.45,2,5,10,21.5,4030];
kukajo[104] = [3130,0.35,0.4,0.35,2,2,11,18.5,3460];
kukajo[105] = [4530,0.3,0.45,0.75,59,11,1,23.4,4980];
kukajo[106] = [3360,0.55,0.4,0.3,11,57,3,20.8,3735];
kukajo[107] = [3610,0.4,0.45,0.45,2,4,6,21.3,4000];
kukajo[108] = [3690,0.35,0.4,0.55,5,2,10,21.5,4080];
kukajo[109] = [3950,0.35,0.45,0.6,3,6,6,23.2,4370];
kukajo[110] = [3940,0.4,0.55,0.45,0,0,13,23.1,4360];
kukajo[111] = [780,0.15,0.08,0.06,0,0,13,5,867];
kukajo[112] = [1620,0.22,0.2,0.16,0,1,6,10,1794];
kukajo[113] = [780,0.14,0.08,0.07,0,0,13,5,867];
kukajo[114] = [1630,0.2,0.2,0.19,1,0,8,10,1807];
kukajo[115] = [800,0.13,0.07,0.09,2,1,7,5,887];
kukajo[116] = [1150,0.17,0.14,0.12,1,2,9,7.2,1279];
kukajo[121] = [2800,0.4,0.33,0.3,4,11,6,16.8,3109];
kukajo[122] = [1670,0.21,0.18,0.23,5,5,10,10.1,1856];
kukajo[123] = [1930,0.22,0.24,0.24,4,3,15,11.6,2140];
kukajo[124] = [2250,0.27,0.23,0.28,7,8,4,13.4,2484];
kukajo[125] = [2950,0.32,0.33,0.42,5,5,15,17.4,3271];
kukajo[126] = [1870,0.22,0.25,0.22,1,1,15,11.4,2077];
kukajo[127] = [3210,0.31,0.33,0.48,18,14,5,18.4,3546];
kukajo[131] = [910,0.18,0.09,0.07,0,0,9,5.8,1012];
kukajo[132] = [1090,0.16,0.12,0.11,1,1,9,6.8,1207];
kukajo[133] = [1490,0.21,0.18,0.18,2,0,6,9.1,1661];
kukajo[134] = [770,0.14,0.07,0.06,1,2,7,4.9,851];
kukajo[135] = [650,0.11,0.05,0.06,4,1,7,4,716];
kukajo[136] = [1290,0.15,0.17,0.15,2,4,9,8,1431];
kukajo[141] = [2320,0.25,0.23,0.32,10,0,2,13.4,2560];
kukajo[142] = [2180,0.22,0.18,0.33,22,6,1,12.1,2399];
kukajo[143] = [1680,0.28,0.2,0.16,2,22,3,10.8,1872];
kukajo[144] = [3830,0.32,0.42,0.58,6,2,5,22.2,4226];
kukajo[145] = [1980,0.25,0.22,0.24,3,1,14,11.9,2193];
kukajo[146] = [1990,0.24,0.22,0.26,4,1,14,11.9,2206];
kukajo[147] = [1980,0.23,0.2,0.25,6,0,2,11.7,2184];
kukajo[148] = [2000,0.33,0.24,0.18,4,25,3,12.7,2225];
kukajo[149] = [2290,0.24,0.35,0.25,0,1,15,13.8,2542];
kukajo[151] = [1830,0.25,0.22,0.2,2,2,8,11.1,2031];
kukajo[152] = [1160,0.18,0.15,0.08,0,0,9,7.3,1283];
kukajo[153] = [1800,0.22,0.24,0.2,0,0,13,11,1998];
kukajo[154] = [1560,0.18,0.24,0.15,0,0,11,9.6,1731];
kukajo[155] = [1480,0.17,0.19,0.19,2,0,14,9,1645];
kukajo[156] = [2110,0.26,0.26,0.22,1,3,13,12.8,2332];
kukajo[157] = [2520,0.28,0.36,0.3,0,0,5,15.1,2802];
kukajo[158] = [1240,0.17,0.17,0.12,1,1,10,7.7,1378];

//===== frame_5/DoAction.as
daikijo[1] = ["狛澤大",5,2,3,2,4,1,4,2,3,2,3,1,6,1,3,2,5,1,3,2,5,3,6,2,4,2,6,2,5,1];
daikijo[2] = ["和稲田大",4,2,4,1,3,2,5,1,3,5,4,2,7,2,5,3,3,2,3,3,6,1,4,3,5,1,4,2,5,2];
daikijo[3] = ["荷値大",5,3,5,3,4,2,6,3,2,3,3,2,4,2,3,3,6,2,3,2,5,2,5,2,4,2,4,1,6,1];
daikijo[4] = ["塔洋大",3,5,4,1,4,2,5,3,2,1,3,1,6,1,5,2,5,3,2,1,6,2,4,1,5,2,7,3,4,1];
daikijo[5] = ["宙央大",5,2,6,2,2,1,3,2,3,2,3,2,6,2,5,1,6,2,2,2,5,3,5,3,6,1,3,2,5,3];
daikijo[6] = ["等海大",4,3,5,2,4,2,5,2,3,5,3,3,5,2,6,1,4,2,3,1,5,2,6,1,4,1,4,2,5,2];
daikijo[7] = ["屋梨学大",6,3,4,1,5,1,4,3,1,3,5,1,4,3,5,2,5,3,3,2,3,1,5,2,5,2,6,1,4,1];
daikijo[8] = ["銘治大",4,2,3,3,4,1,2,2,4,2,4,2,7,1,5,3,4,2,3,1,6,2,4,3,3,1,6,2,6,3];
daikijo[9] = ["台一工大",3,3,5,2,4,1,5,5,2,5,3,2,3,3,6,2,6,1,6,2,6,1,5,2,4,1,5,1,2,2];
daikijo[10] = ["鏡産大",6,3,5,5,5,2,3,2,3,2,4,1,2,1,6,1,5,2,4,1,3,2,6,2,2,2,6,2,5,1];
daikijo[11] = ["似体大",5,2,4,1,5,3,5,2,3,3,4,3,4,2,6,3,5,1,3,2,5,1,3,3,5,2,4,1,4,1];
daikijo[12] = ["率命大",4,2,5,1,3,2,5,2,3,2,5,3,3,1,4,2,5,1,5,3,5,2,5,1,2,1,5,2,6,1];
daikijo[13] = ["状西大",5,3,3,5,5,1,6,3,3,1,4,2,4,2,4,1,5,2,3,1,5,1,4,2,4,1,5,2,5,1];
daikijo[14] = ["忠央学大",5,2,4,1,5,1,4,5,4,1,3,1,5,1,5,2,4,1,3,2,4,1,5,1,4,3,6,3,4,2];
daikijo[15] = ["低京大",4,2,3,2,4,2,4,1,3,1,5,2,3,2,4,1,6,2,4,3,5,1,4,2,6,1,4,2,6,1];
daikijo[16] = ["当北福大",5,5,4,2,5,1,4,2,3,2,4,1,4,2,3,1,2,1,5,2,4,1,6,3,6,1,5,2,5,3];
daikijo[17] = ["刷幌学大",5,2,4,3,4,2,5,3,4,1,4,3,5,2,2,2,4,3,5,2,4,1,6,2,4,1,5,2,4,1];
daikijo[18] = ["注京大",5,2,4,1,5,2,3,3,2,2,3,2,4,2,4,2,6,2,5,3,6,2,2,2,6,2,5,1,5,2];
daikijo[19] = ["寛島大",3,2,4,1,4,2,4,5,3,2,3,1,5,1,5,2,4,2,5,3,4,1,6,2,7,1,2,2,6,2];
daikijo[20] = ["芯州大",3,1,5,2,4,2,5,1,3,5,3,3,5,1,6,2,5,1,5,2,2,2,4,1,5,2,6,1,5,2];
daikijo[21] = ["荷文理大",5,1,4,5,5,1,3,3,3,2,4,1,5,2,5,1,5,2,6,3,4,2,5,2,5,1,4,1,2,1];
daikijo[22] = ["陶農大",4,5,3,1,3,2,4,2,5,3,4,1,4,3,4,2,5,1,4,3,5,2,6,2,6,1,4,2,4,2];
daikijo[23] = ["竿学大",5,2,5,5,5,2,4,3,3,2,4,2,7,2,5,1,4,2,2,2,5,2,5,1,3,1,4,1,4,1];
daikijo[24] = ["卓大",5,3,4,1,6,2,5,2,3,1,4,3,4,2,4,1,3,2,3,2,4,2,6,1,5,1,5,3,4,2];
daikijo[25] = ["課奈川大",4,3,4,2,3,3,3,2,5,2,5,2,4,2,4,1,6,3,3,1,5,2,4,1,4,3,6,2,5,1];
daikijo[26] = ["第東大",2,3,2,1,4,2,3,5,4,1,4,2,5,3,6,1,5,2,3,2,5,1,6,2,4,2,6,3,6,1];
daikijo[27] = ["巡天堂大",2,5,3,3,5,2,4,2,3,1,5,2,5,1,6,2,4,2,2,1,5,3,6,2,5,1,4,2,6,1];
daikijo[28] = ["服岡大",4,3,4,2,3,2,6,2,3,2,4,2,6,3,4,2,4,1,5,1,5,3,5,1,5,2,4,2,3,3];
daikijo[29] = ["巻学大",4,2,5,2,4,1,3,2,3,5,4,2,4,1,6,2,5,1,6,2,4,3,4,2,3,1,5,2,5,3];
daikijo[30] = ["菜良産大",3,3,3,2,3,1,2,2,2,1,4,2,6,2,6,3,7,2,6,1,4,2,5,1,2,1,5,3,7,1];
daikijo[31] = ["藍工大",4,5,5,3,4,1,5,3,3,2,3,1,3,3,5,2,6,2,4,1,6,2,3,2,5,2,5,1,4,2];
daikijo[32] = ["糖北学大",5,2,5,1,3,2,5,1,2,1,3,3,6,1,4,2,3,2,5,2,5,1,6,2,5,1,4,3,4,2];
daikijo[33] = ["尼潟大",4,2,4,5,5,2,4,1,4,2,4,1,6,2,4,1,5,2,6,1,3,2,5,1,4,2,3,2,4,3];
daikijo[34] = ["発海教大",5,3,4,1,5,2,4,5,2,3,3,1,4,2,3,1,5,2,4,1,5,2,4,2,6,2,5,1,6,3];
daikijo[35] = ["複山大",5,1,4,2,4,3,3,2,3,1,4,2,5,2,6,2,6,3,4,2,4,1,5,2,6,1,2,1,4,1];

//===== frame_6/DoAction.as
nittei[1] = 106;
nittei[2] = 107;
nittei[3] = 128;
nittei[4] = 139;
nittei[5] = 140;
nittei[6] = 170;
nittei[7] = 171;
nittei[8] = 172;
nittei[9] = 193;
nittei[10] = 194;
nittei[11] = 239;
nittei[12] = 240;
nittei[13] = 241;
nittei[14] = 253;
nittei[15] = 266;
nittei[16] = 284;
nittei[17] = 292;
nittei[18] = 299;
nittei[19] = 310;
nittei[20] = 314;
nittei[21] = 315;
nittei[22] = 320;
nittei[23] = 327;
nittei[24] = 334;
nittei[25] = 341;
nittei[26] = 348;
nittei[27] = 353;
nittei[28] = 354;
nittei[29] = 2;
nittei[30] = 14;
nittei[31] = 23;
nittei[32] = 31;
nittei[33] = 40;
nittei[34] = 53;
nittei[35] = 61;
nittei[36] = 65;
nittei[37] = 68;
nittei[38] = 76;
nittei[39] = 77;
nittei[40] = 91;
taitai[1] = 101;
taitai[2] = 102;
taitai[3] = 104;
taitai[4] = 101;
taitai[5] = 103;
taitai[6] = 101;
taitai[7] = 102;
taitai[8] = 103;
taitai[9] = 102;
taitai[10] = 103;
taitai[11] = 101;
taitai[12] = 102;
taitai[13] = 103;
taitai[14] = 31;
taitai[15] = 1;
taitai[16] = 2;
taitai[17] = 3;
taitai[18] = 4;
taitai[19] = 5;
taitai[20] = 102;
taitai[21] = 103;
taitai[22] = 6;
taitai[23] = 7;
taitai[24] = 8;
taitai[25] = 9;
taitai[26] = 10;
taitai[27] = 102;
taitai[28] = 103;
taitai[29] = 11;
taitai[30] = 12;
taitai[31] = 104;
taitai[32] = 24;
taitai[33] = 13;
taitai[34] = 14;
taitai[35] = 15;
taitai[36] = 103;
taitai[37] = 25;
taitai[38] = 19;
taitai[39] = 16;
taitai[40] = 60;

//===== frame_7/DoAction.as
deken[1] = "北海道";
deken[2] = "青森県";
deken[3] = "岩手県";
deken[4] = "宮城県";
deken[5] = "福島県";
deken[6] = "秋田県";
deken[7] = "山形県";
deken[8] = "新潟県";
deken[9] = "長野県";
deken[10] = "山梨県";
deken[11] = "茨城県";
deken[12] = "栃木県";
deken[13] = "群馬県";
deken[14] = "千葉県";
deken[15] = "埼玉県";
deken[16] = "東京都";
deken[17] = "神奈川県";
deken[18] = "富山県";
deken[19] = "福井県";
deken[20] = "石川県";
deken[21] = "静岡県";
deken[22] = "愛知県";
deken[23] = "岐阜県";
deken[24] = "三重県";
deken[25] = "京都府";
deken[26] = "滋賀県";
deken[27] = "奈良県";
deken[28] = "大阪府";
deken[29] = "兵庫県";
deken[30] = "和歌山県";
deken[31] = "鳥取県";
deken[32] = "島根県";
deken[33] = "岡山県";
deken[34] = "広島県";
deken[35] = "香川県";
deken[36] = "愛媛県";
deken[37] = "徳島県";
deken[38] = "高知県";
deken[39] = "沖縄県";
deken[40] = "山口県";
deken[41] = "福岡県";
deken[42] = "大分県";
deken[43] = "佐賀県";
deken[44] = "熊本県";
deken[45] = "長崎県";
deken[46] = "宮崎県";
deken[47] = "鹿児島県";
kenkazu[1] = 1;
kenkazu[2] = 2;
kenkazu[3] = 2;
kenkazu[4] = 3;
kenkazu[5] = 3;
kenkazu[6] = 4;
kenkazu[7] = 4;
kenkazu[8] = 4;
kenkazu[9] = 4;
kenkazu[10] = 5;
kenkazu[11] = 5;
kenkazu[12] = 6;
kenkazu[13] = 6;
kenkazu[14] = 7;
kenkazu[15] = 8;
kenkazu[16] = 9;
kenkazu[17] = 9;
kenkazu[18] = 9;
kenkazu[19] = 10;
kenkazu[20] = 10;
kenkazu[21] = 11;
kenkazu[22] = 12;
kenkazu[23] = 12;
kenkazu[24] = 12;
kenkazu[25] = 12;
kenkazu[26] = 13;
kenkazu[27] = 14;
kenkazu[28] = 14;
kenkazu[29] = 14;
kenkazu[30] = 14;
kenkazu[31] = 14;
kenkazu[32] = 15;
kenkazu[33] = 15;
kenkazu[34] = 15;
kenkazu[35] = 16;
kenkazu[36] = 16;
kenkazu[37] = 16;
kenkazu[38] = 17;
kenkazu[39] = 17;
kenkazu[40] = 17;
kenkazu[41] = 18;
kenkazu[42] = 19;
kenkazu[43] = 20;
kenkazu[44] = 20;
kenkazu[45] = 21;
kenkazu[46] = 21;
kenkazu[47] = 21;
kenkazu[48] = 22;
kenkazu[49] = 22;
kenkazu[50] = 22;
kenkazu[51] = 22;
kenkazu[52] = 22;
kenkazu[53] = 23;
kenkazu[54] = 24;
kenkazu[55] = 24;
kenkazu[56] = 25;
kenkazu[57] = 25;
kenkazu[58] = 25;
kenkazu[59] = 26;
kenkazu[60] = 27;
kenkazu[61] = 28;
kenkazu[62] = 28;
kenkazu[63] = 29;
kenkazu[64] = 29;
kenkazu[65] = 29;
kenkazu[66] = 29;
kenkazu[67] = 29;
kenkazu[68] = 29;
kenkazu[69] = 30;
kenkazu[70] = 31;
kenkazu[71] = 32;
kenkazu[72] = 33;
kenkazu[73] = 33;
kenkazu[74] = 34;
kenkazu[75] = 34;
kenkazu[76] = 35;
kenkazu[77] = 36;
kenkazu[78] = 37;
kenkazu[79] = 38;
kenkazu[80] = 39;
kenkazu[81] = 40;
kenkazu[82] = 40;
kenkazu[83] = 41;
kenkazu[84] = 41;
kenkazu[85] = 41;
kenkazu[86] = 42;
kenkazu[87] = 42;
kenkazu[88] = 43;
kenkazu[89] = 43;
kenkazu[90] = 44;
kenkazu[91] = 44;
kenkazu[92] = 44;
kenkazu[93] = 44;
kenkazu[94] = 45;
kenkazu[95] = 45;
kenkazu[96] = 46;
kenkazu[97] = 46;
kenkazu[98] = 47;
kenkazu[99] = 47;
kenkazu[100] = 47;

//===== frame_8/DoAction.as
ekipoi[1] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[2] = [0,150,120,90,60,50,40,30,20,10,5,0];
ekipoi[3] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[4] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[5] = [0,200,140,100,70,60,50,40,30,20,10,0];
ekipoi[6] = [0,80,60,40,25,20,15,10,5,0,0,0];
ekipoi[7] = [0,80,60,40,25,20,15,10,5,0,0,0];
ekipoi[8] = [0,80,60,40,25,20,15,10,5,0,0,0];
ekipoi[9] = [0,80,60,40,25,20,15,10,5,0,0,0];
ekipoi[10] = [0,80,60,40,25,20,15,10,5,0,0,0];
ekipoi[11] = [0,130,100,85,75,70,65,60,55,50,0,0];
ekipoi[12] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[13] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[14] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[15] = [0,100,70,50,35,30,25,20,15,10,5,0];
ekipoi[16] = [0,140,100,80,60,50,40,30,20,10,5,0];

//===== frame_9/DoAction.as
sijikaz[1][1] = [1,3,4,4,6];
sijikaz[1][2] = [3,4,4,6,7];
sijikaz[1][3] = [8,9,10,13,14];
sijikaz[1][4] = [10,13,14,15,16];
sijikaz[2][1] = [1,3,4,6,12];
sijikaz[2][2] = [3,4,6,9,12];
sijikaz[2][3] = [4,6,7,9,12];
sijikaz[2][4] = [10,11,12,14,15];
sijikaz[3][1] = [1,2,3,6,9];
sijikaz[3][2] = [2,4,6,7,12];
sijikaz[3][3] = [2,5,9,10,12];
sijikaz[3][4] = [5,10,12,13,15];
sijikaz[4][1] = [1,3,4,6,9];
sijikaz[4][2] = [3,4,6,7,9];
sijikaz[4][3] = [5,7,9,11,12];
sijikaz[4][4] = [8,10,13,13,15];
sijikaz[5][1] = [4,9,12,12,12];
sijikaz[5][2] = [6,9,12,12,13];
sijikaz[5][3] = [9,12,12,13,14];
sijikaz[5][4] = [11,12,13,14,15];
sijikaz[6][1] = [1,2,4,5,7];
sijikaz[6][2] = [2,4,5,7,9];
sijikaz[6][3] = [4,5,7,8,14];
sijikaz[6][4] = [5,7,8,10,15];
sijikaz[7][1] = [1,2,2,4,5];
sijikaz[7][2] = [2,2,2,5,8];
sijikaz[7][3] = [5,7,8,13,15];
sijikaz[7][4] = [8,11,11,14,15];
sijikaz[8][1] = [1,2,3,4,9];
sijikaz[8][2] = [2,2,4,5,10];
sijikaz[8][3] = [4,5,7,8,11];
sijikaz[8][4] = [8,11,11,14,16];
sijikaz[9][1] = [1,4,6,7,9];
sijikaz[9][2] = [4,5,7,9,10];
sijikaz[9][3] = [5,7,8,10,11];
sijikaz[9][4] = [10,11,11,11,14];
sijikaz[10][1] = [3,4,6,9,12];
sijikaz[10][2] = [4,6,7,9,12];
sijikaz[10][3] = [5,7,9,9,12];
sijikaz[10][4] = [10,11,12,13,14];
sijikaz[11][1] = [1,2,2,4,6];
sijikaz[11][2] = [2,2,4,5,6];
sijikaz[11][3] = [2,4,5,7,8];
sijikaz[11][4] = [8,11,11,14,15];
sijikaz[12][1] = [3,3,4,4,7];
sijikaz[12][2] = [3,4,4,5,7];
sijikaz[12][3] = [4,7,7,8,10];
sijikaz[12][4] = [8,10,11,11,14];
sijikaz[13][1] = [6,6,9,9,10];
sijikaz[13][2] = [6,7,9,10,10];
sijikaz[13][3] = [7,7,10,10,12];
sijikaz[13][4] = [8,10,10,11,13];
sijikaz[14][1] = [1,3,5,7,9];
sijikaz[14][2] = [2,4,7,8,12];
sijikaz[14][3] = [4,5,8,10,13];
sijikaz[14][4] = [7,8,11,13,14];
sijikaz[15][1] = [1,1,2,2,8];
sijikaz[15][2] = [2,2,2,5,11];
sijikaz[15][3] = [2,4,5,8,11];
sijikaz[15][4] = [7,8,11,15,16];
sijikaz[16][1] = [3,3,3,4,5];
sijikaz[16][2] = [3,4,4,5,5];
sijikaz[16][3] = [4,5,5,7,8];
sijikaz[16][4] = [5,7,8,11,15];
sijikaz[17][1] = [3,6,6,7,9];
sijikaz[17][2] = [4,6,7,9,10];
sijikaz[17][3] = [7,7,8,9,13];
sijikaz[17][4] = [8,10,11,13,14];

//===== frame_10/DoAction.as
kouhoname[1] = "アイザワ";
kouhoname[2] = "アイダ";
kouhoname[3] = "アイハラ";
kouhoname[4] = "アオキ";
kouhoname[5] = "アカイ";
kouhoname[6] = "アキヅキ";
kouhoname[7] = "アキモト";
kouhoname[8] = "アキヤマ";
kouhoname[9] = "アサギ";
kouhoname[10] = "アサギリ";
kouhoname[11] = "アサクラ";
kouhoname[12] = "アサノ";
kouhoname[13] = "アサヒナ";
kouhoname[14] = "アシザワ";
kouhoname[15] = "アズマ";
kouhoname[16] = "アソウ";
kouhoname[17] = "アタゴ";
kouhoname[18] = "アベ";
kouhoname[19] = "アマノ";
kouhoname[20] = "アマミヤ";
kouhoname[21] = "アヤセ";
kouhoname[22] = "アヤベ";
kouhoname[23] = "アラカワ";
kouhoname[24] = "アリサカ";
kouhoname[25] = "アンザイ";
kouhoname[26] = "アンドウ";
kouhoname[27] = "イイジマ";
kouhoname[28] = "イガラシ";
kouhoname[29] = "イクタ";
kouhoname[30] = "イケダ";
kouhoname[31] = "イザワ";
kouhoname[32] = "イシイ";
kouhoname[33] = "イシオカ";
kouhoname[34] = "イシガミ";
kouhoname[35] = "イシカワ";
kouhoname[36] = "イシダ";
kouhoname[37] = "イシヅキ";
kouhoname[38] = "イシムラ";
kouhoname[39] = "イスルギ";
kouhoname[40] = "イソザキ";
kouhoname[41] = "イソマツ";
kouhoname[42] = "イタバシ";
kouhoname[43] = "イチカワ";
kouhoname[44] = "イチノセ";
kouhoname[45] = "イチハラ";
kouhoname[46] = "イデ";
kouhoname[47] = "イトウ";
kouhoname[48] = "イナダ";
kouhoname[49] = "イナモリ";
kouhoname[50] = "イヌカイ";
kouhoname[51] = "イヌヅカ";
kouhoname[52] = "イノウエ";
kouhoname[53] = "イノマタ";
kouhoname[54] = "イマムラ";
kouhoname[55] = "イリフネ";
kouhoname[56] = "イワサ";
kouhoname[57] = "イワサキ";
kouhoname[58] = "イワモト";
kouhoname[59] = "ウエシマ";
kouhoname[60] = "ウエスギ";
kouhoname[61] = "ウエノ";
kouhoname[62] = "ウエハラ";
kouhoname[63] = "ウカイ";
kouhoname[64] = "ウガチ";
kouhoname[65] = "ウシジマ";
kouhoname[66] = "ウスイ";
kouhoname[67] = "ウダガワ";
kouhoname[68] = "ウチダ";
kouhoname[69] = "ウブカタ";
kouhoname[70] = "ウメキ";
kouhoname[71] = "ウラ";
kouhoname[72] = "エガシラ";
kouhoname[73] = "エガワ";
kouhoname[74] = "エキ";
kouhoname[75] = "エダ";
kouhoname[76] = "エドガワ";
kouhoname[77] = "エナリ";
kouhoname[78] = "エノモト";
kouhoname[79] = "エンドウ";
kouhoname[80] = "オオガミ";
kouhoname[81] = "オオクラ";
kouhoname[82] = "オオサコ";
kouhoname[83] = "オオゼキ";
kouhoname[84] = "オオツボ";
kouhoname[85] = "オオトリ";
kouhoname[86] = "オオニシ";
kouhoname[87] = "オオバ";
kouhoname[88] = "オオハラ";
kouhoname[89] = "オオミヤ";
kouhoname[90] = "オカダ";
kouhoname[91] = "オガタ";
kouhoname[92] = "オガワ";
kouhoname[93] = "オキタ";
kouhoname[94] = "オキノ";
kouhoname[95] = "オギワラ";
kouhoname[96] = "オクノ";
kouhoname[97] = "オザキ";
kouhoname[98] = "オチ";
kouhoname[99] = "オトナシ";
kouhoname[100] = "オノダ";
kouhoname[101] = "オノデラ";
kouhoname[102] = "オバタ";
kouhoname[103] = "オハラ";
kouhoname[104] = "オヤマダ";
kouhoname[105] = "カイヅカ";
kouhoname[106] = "カイドウ";
kouhoname[107] = "カガ";
kouhoname[108] = "カガミ";
kouhoname[109] = "カキザキ";
kouhoname[110] = "カキヌマ";
kouhoname[111] = "カゲヤマ";
kouhoname[112] = "カザマ";
kouhoname[113] = "カジタ";
kouhoname[114] = "カシワギ";
kouhoname[115] = "カスガノ";
kouhoname[116] = "カスヤ";
kouhoname[117] = "カセ";
kouhoname[118] = "カタギリ";
kouhoname[119] = "カタクラ";
kouhoname[120] = "カツラ";
kouhoname[121] = "カツラギ";
kouhoname[122] = "カトウ";
kouhoname[123] = "カドワキ";
kouhoname[124] = "カネコ";
kouhoname[125] = "カネハラ";
kouhoname[126] = "カノウ";
kouhoname[127] = "カバヤ";
kouhoname[128] = "カミオカ";
kouhoname[129] = "カミシロ";
kouhoname[130] = "カミヤマ";
kouhoname[131] = "カラスマ";
kouhoname[132] = "カワイ";
kouhoname[133] = "カワウチ";
kouhoname[134] = "カワカミ";
kouhoname[135] = "カワグチ";
kouhoname[136] = "カワサキ";
kouhoname[137] = "カワシマ";
kouhoname[138] = "カワバタ";
kouhoname[139] = "カンザキ";
kouhoname[140] = "カンバラ";
kouhoname[141] = "キクチ";
kouhoname[142] = "キサラギ";
kouhoname[143] = "キジマ";
kouhoname[144] = "キシモト";
kouhoname[145] = "キタ";
kouhoname[146] = "キタオカ";
kouhoname[147] = "キタガワ";
kouhoname[148] = "キタヤマ";
kouhoname[149] = "キノシタ";
kouhoname[150] = "キハラ";
kouhoname[151] = "キムラ";
kouhoname[152] = "キヨタ";
kouhoname[153] = "キリシマ";
kouhoname[154] = "キリハラ";
kouhoname[155] = "キリュウ";
kouhoname[156] = "クガ";
kouhoname[157] = "クサナギ";
kouhoname[158] = "クシベ";
kouhoname[159] = "クジョウ";
kouhoname[160] = "クチキ";
kouhoname[161] = "クドウ";
kouhoname[162] = "クボタ";
kouhoname[163] = "クマサカ";
kouhoname[164] = "クラハシ";
kouhoname[165] = "クラモチ";
kouhoname[166] = "クリモト";
kouhoname[167] = "クレナイ";
kouhoname[168] = "クロイ";
kouhoname[169] = "クロイワ";
kouhoname[170] = "クロキ";
kouhoname[171] = "クロサキ";
kouhoname[172] = "クロダ";
kouhoname[173] = "コイズミ";
kouhoname[174] = "コウサカ";
kouhoname[175] = "コウダ";
kouhoname[176] = "コウノ";
kouhoname[177] = "コグレ";
kouhoname[178] = "コジマ";
kouhoname[179] = "コシミズ";
kouhoname[180] = "ゴトウ";
kouhoname[181] = "コトブキ";
kouhoname[182] = "コノエ";
kouhoname[183] = "コバヤシ";
kouhoname[184] = "コヒナタ";
kouhoname[185] = "コボリ";
kouhoname[186] = "コマタ";
kouhoname[187] = "コミヤマ";
kouhoname[188] = "コムラ";
kouhoname[189] = "コモリ";
kouhoname[190] = "コンドウ";
kouhoname[191] = "コンノ";
kouhoname[192] = "サイガ";
kouhoname[193] = "サイトウ";
kouhoname[194] = "サエグサ";
kouhoname[195] = "サオトメ";
kouhoname[196] = "サカ";
kouhoname[197] = "サカイ";
kouhoname[198] = "サカキ";
kouhoname[199] = "サカモト";
kouhoname[200] = "サガラ";
kouhoname[201] = "サクライ";
kouhoname[202] = "サクラダ";
kouhoname[203] = "サクラノ";
kouhoname[204] = "サクラバ";
kouhoname[205] = "サコタ";
kouhoname[206] = "ササキ";
kouhoname[207] = "サトウ";
kouhoname[208] = "サトナカ";
kouhoname[209] = "サナダ";
kouhoname[210] = "サハラ";
kouhoname[211] = "サメジマ";
kouhoname[212] = "サワキ";
kouhoname[213] = "サワタリ";
kouhoname[214] = "サワムラ";
kouhoname[215] = "シイナ";
kouhoname[216] = "シオザキ";
kouhoname[217] = "シグレ";
kouhoname[218] = "シタラ";
kouhoname[219] = "シドウ";
kouhoname[220] = "シノヅカ";
kouhoname[221] = "シマ";
kouhoname[222] = "シミズ";
kouhoname[223] = "シライ";
kouhoname[224] = "シライシ";
kouhoname[225] = "シラカワ";
kouhoname[226] = "シラトリ";
kouhoname[227] = "シロガネ";
kouhoname[228] = "シンカワ";
kouhoname[229] = "シンドウ";
kouhoname[230] = "ジンナイ";
kouhoname[231] = "ジンボ";
kouhoname[232] = "スエハラ";
kouhoname[233] = "スガイ";
kouhoname[234] = "スガワラ";
kouhoname[235] = "スギモト";
kouhoname[236] = "スズキ";
kouhoname[237] = "スズミヤ";
kouhoname[238] = "スドウ";
kouhoname[239] = "スミタ";
kouhoname[240] = "スワ";
kouhoname[241] = "セガワ";
kouhoname[242] = "セコ";
kouhoname[243] = "センドウ";
kouhoname[244] = "ソウマ";
kouhoname[245] = "ソノザキ";
kouhoname[246] = "ソメヤ";
kouhoname[247] = "ダイモン";
kouhoname[248] = "タイラ";
kouhoname[249] = "タカオカ";
kouhoname[250] = "タカサカ";
kouhoname[251] = "タカシマ";
kouhoname[252] = "タカス";
kouhoname[253] = "タカセ";
kouhoname[254] = "タカノ";
kouhoname[255] = "タカハシ";
kouhoname[256] = "タカミネ";
kouhoname[257] = "タキガワ";
kouhoname[258] = "タケイ";
kouhoname[259] = "タケウチ";
kouhoname[260] = "タケザワ";
kouhoname[261] = "タチカワ";
kouhoname[262] = "タチバナ";
kouhoname[263] = "ダテ";
kouhoname[264] = "タテイシ";
kouhoname[265] = "タナカ";
kouhoname[266] = "タマイ";
kouhoname[267] = "タミヤ";
kouhoname[268] = "チバ";
kouhoname[269] = "チョウノ";
kouhoname[270] = "ツカコシ";
kouhoname[271] = "ツカモト";
kouhoname[272] = "ツキシマ";
kouhoname[273] = "ツキシロ";
kouhoname[274] = "ツキムラ";
kouhoname[275] = "ツジムラ";
kouhoname[276] = "ツボタ";
kouhoname[277] = "ツムラ";
kouhoname[278] = "ツルヤ";
kouhoname[279] = "テヅカ";
kouhoname[280] = "テラオ";
kouhoname[281] = "テラサキ";
kouhoname[282] = "テラシマ";
kouhoname[283] = "ドイ";
kouhoname[284] = "トウドウ";
kouhoname[285] = "トオノ";
kouhoname[286] = "トオヤマ";
kouhoname[287] = "トキワ";
kouhoname[288] = "トクモト";
kouhoname[289] = "トヤマ";
kouhoname[290] = "ナガサカ";
kouhoname[291] = "ナカジマ";
kouhoname[292] = "ナガセ";
kouhoname[293] = "ナガタ";
kouhoname[294] = "ナガヌマ";
kouhoname[295] = "ナカノ";
kouhoname[296] = "ナカハラ";
kouhoname[297] = "ナカマル";
kouhoname[298] = "ナカムラ";
kouhoname[299] = "ナカヤマ";
kouhoname[300] = "ナツメ";
kouhoname[301] = "ナリタ";
kouhoname[302] = "ニシザワ";
kouhoname[303] = "ニシダ";
kouhoname[304] = "ニシノ";
kouhoname[305] = "ニシモト";
kouhoname[306] = "ニノミヤ";
kouhoname[307] = "ニヘイ";
kouhoname[308] = "ニワ";
kouhoname[309] = "ノガミ";
kouhoname[310] = "ノジリ";
kouhoname[311] = "ノダ";
kouhoname[312] = "ノマ";
kouhoname[313] = "ハイバラ";
kouhoname[314] = "ハシグチ";
kouhoname[315] = "ハシバ";
kouhoname[316] = "ハセガワ";
kouhoname[317] = "ハセベ";
kouhoname[318] = "ハタノ";
kouhoname[319] = "ハットリ";
kouhoname[320] = "ハナイ";
kouhoname[321] = "ハナゾノ";
kouhoname[322] = "ハナダ";
kouhoname[323] = "ハマナカ";
kouhoname[324] = "ハヤサカ";
kouhoname[325] = "ハヤシ";
kouhoname[326] = "ハヤマ";
kouhoname[327] = "ハヤミ";
kouhoname[328] = "ハラグチ";
kouhoname[329] = "ハラダ";
kouhoname[330] = "ヒイラギ";
kouhoname[331] = "ヒガシノ";
kouhoname[332] = "ヒジカタ";
kouhoname[333] = "ヒシヌマ";
kouhoname[334] = "ヒダカ";
kouhoname[335] = "ヒムロ";
kouhoname[336] = "ヒメカワ";
kouhoname[337] = "ヒュウガ";
kouhoname[338] = "ヒライケ";
kouhoname[339] = "ヒラガ";
kouhoname[340] = "ヒラサワ";
kouhoname[341] = "ヒラハラ";
kouhoname[342] = "ヒラマツ";
kouhoname[343] = "ヒラモト";
kouhoname[344] = "ヒルタ";
kouhoname[345] = "ヒワタリ";
kouhoname[346] = "フカザワ";
kouhoname[347] = "フカヤ";
kouhoname[348] = "フクダ";
kouhoname[349] = "フジエダ";
kouhoname[350] = "フジサキ";
kouhoname[351] = "フジサワ";
kouhoname[352] = "フジタ";
kouhoname[353] = "フジタニ";
kouhoname[354] = "フシミ";
kouhoname[355] = "フジミヤ";
kouhoname[356] = "フジムラ";
kouhoname[357] = "フジモト";
kouhoname[358] = "フジワラ";
kouhoname[359] = "フタミ";
kouhoname[360] = "フナキ";
kouhoname[361] = "フナコシ";
kouhoname[362] = "フルイチ";
kouhoname[363] = "フルハシ";
kouhoname[364] = "ホシ";
kouhoname[365] = "ホシカワ";
kouhoname[366] = "ホシノ";
kouhoname[367] = "ホソイ";
kouhoname[368] = "ホヅミ";
kouhoname[369] = "ホンゴウ";
kouhoname[370] = "ホンダ";
kouhoname[371] = "マエダ";
kouhoname[372] = "マカベ";
kouhoname[373] = "マキハラ";
kouhoname[374] = "マキムラ";
kouhoname[375] = "マシコ";
kouhoname[376] = "マスダ";
kouhoname[377] = "マツザキ";
kouhoname[378] = "マツザワ";
kouhoname[379] = "マツダ";
kouhoname[380] = "マツハシ";
kouhoname[381] = "マツミ";
kouhoname[382] = "マトバ";
kouhoname[383] = "マミヤ";
kouhoname[384] = "ミウラ";
kouhoname[385] = "ミカゲ";
kouhoname[386] = "ミサカ";
kouhoname[387] = "ミサワ";
kouhoname[388] = "ミシマ";
kouhoname[389] = "ミシロ";
kouhoname[390] = "ミズタニ";
kouhoname[391] = "ミズノ";
kouhoname[392] = "ミズモト";
kouhoname[393] = "ミタムラ";
kouhoname[394] = "ミドウ";
kouhoname[395] = "ミナセ";
kouhoname[396] = "ミナモト";
kouhoname[397] = "ミブ";
kouhoname[398] = "ミヤサカ";
kouhoname[399] = "ミヤザキ";
kouhoname[400] = "ミヤナガ";
kouhoname[401] = "ミヤフジ";
kouhoname[402] = "ミヤマ";
kouhoname[403] = "ミヤモト";
kouhoname[404] = "ミヤワキ";
kouhoname[405] = "ムツ";
kouhoname[406] = "ムトウ";
kouhoname[407] = "ムナカタ";
kouhoname[408] = "ムラカミ";
kouhoname[409] = "ムラコシ";
kouhoname[410] = "ムラサワ";
kouhoname[411] = "ムロイ";
kouhoname[412] = "モウリ";
kouhoname[413] = "モチダ";
kouhoname[414] = "モチヅキ";
kouhoname[415] = "モリザキ";
kouhoname[416] = "モリタ";
kouhoname[417] = "モリノ";
kouhoname[418] = "ヤガミ";
kouhoname[419] = "ヤギ";
kouhoname[420] = "ヤギュウ";
kouhoname[421] = "ヤザキ";
kouhoname[422] = "ヤザワ";
kouhoname[423] = "ヤスオカ";
kouhoname[424] = "ヤスカワ";
kouhoname[425] = "ヤスダ";
kouhoname[426] = "ヤナセ";
kouhoname[427] = "ヤブキ";
kouhoname[428] = "ヤマオカ";
kouhoname[429] = "ヤマグチ";
kouhoname[430] = "ヤマザキ";
kouhoname[431] = "ヤマシタ";
kouhoname[432] = "ヤマダ";
kouhoname[433] = "ヤマト";
kouhoname[434] = "ヤマモト";
kouhoname[435] = "ヤマワキ";
kouhoname[436] = "ユカワ";
kouhoname[437] = "ユキムラ";
kouhoname[438] = "ユメノ";
kouhoname[439] = "ヨコオ";
kouhoname[440] = "ヨシカワ";
kouhoname[441] = "ヨシダ";
kouhoname[442] = "ヨシノ";
kouhoname[443] = "ヨネシゲ";
kouhoname[444] = "リー";
kouhoname[445] = "ワカツキ";
kouhoname[446] = "ワガツマ";
kouhoname[447] = "ワカマツ";
kouhoname[448] = "ワダ";
kouhoname[449] = "ワタナベ";
kouhoname[450] = "ワタヌキ";

//===== frame_11/DoAction.as
irename[1] = "アキオ";
irename[2] = "アキト";
irename[3] = "アキノブ";
irename[4] = "アキヒコ";
irename[5] = "アキヒロ";
irename[6] = "アキラ";
irename[7] = "アキラ";
irename[8] = "アツシ";
irename[9] = "アツシ";
irename[10] = "アユム";
irename[11] = "イエモン";
irename[12] = "イツキ";
irename[13] = "イワオ";
irename[14] = "エイジ";
irename[15] = "オサム";
irename[16] = "カイ";
irename[17] = "ガイ";
irename[18] = "カイジ";
irename[19] = "カイト";
irename[20] = "カオル";
irename[21] = "カオル";
irename[22] = "カケル";
irename[23] = "カズキ";
irename[24] = "カズキ";
irename[25] = "カズヒコ";
irename[26] = "カズヒロ";
irename[27] = "カズマ";
irename[28] = "カズマ";
irename[29] = "カズヤ";
irename[30] = "カズヤ";
irename[31] = "カズヨシ";
irename[32] = "カナメ";
irename[33] = "カンジ";
irename[34] = "キョウ";
irename[35] = "クニオ";
irename[36] = "ケイ";
irename[37] = "ケイイチ";
irename[38] = "ケイイチ";
irename[39] = "ケイスケ";
irename[40] = "ケイタ";
irename[41] = "ケン";
irename[42] = "ケン";
irename[43] = "ケンイチ";
irename[44] = "ゲンキ";
irename[45] = "ケンゴ";
irename[46] = "ケンゴ";
irename[47] = "ケンジ";
irename[48] = "ケンジ";
irename[49] = "ケンスケ";
irename[50] = "コウイチ";
irename[51] = "コウジ";
irename[52] = "コウジ";
irename[53] = "コウスケ";
irename[54] = "コウセイ";
irename[55] = "コウタ";
irename[56] = "コウヘイ";
irename[57] = "ゴロウ";
irename[58] = "ゴンベエ";
irename[59] = "サスケ";
irename[60] = "サトシ";
irename[61] = "サトル";
irename[62] = "サトル";
irename[63] = "シゲル";
irename[64] = "シノブ";
irename[65] = "シュウ";
irename[66] = "シュウジ";
irename[67] = "ジュン";
irename[68] = "ジュン";
irename[69] = "ショウ";
irename[70] = "ショウゴ";
irename[71] = "ショウタ";
irename[72] = "ショウタ";
irename[73] = "シロウ";
irename[74] = "シン";
irename[75] = "ジン";
irename[76] = "シンイチ";
irename[77] = "シンゴ";
irename[78] = "シンジ";
irename[79] = "シンジ";
irename[80] = "シンヤ";
irename[81] = "スグル";
irename[82] = "ススム";
irename[83] = "セイジ";
irename[84] = "ダイ";
irename[85] = "タイキ";
irename[86] = "ダイゴ";
irename[87] = "ダイスケ";
irename[88] = "ダイスケ";
irename[89] = "ダイチ";
irename[90] = "タカシ";
irename[91] = "タカシ";
irename[92] = "タカヒコ";
irename[93] = "タカフミ";
irename[94] = "タカユキ";
irename[95] = "タクト";
irename[96] = "タクマ";
irename[97] = "タクミ";
irename[98] = "タクミ";
irename[99] = "タクロウ";
irename[100] = "タケシ";
irename[101] = "タケシ";
irename[102] = "タケフミ";
irename[103] = "タケル";
irename[104] = "タダシ";
irename[105] = "タツミ";
irename[106] = "タツヤ";
irename[107] = "タモツ";
irename[108] = "タロウ";
irename[109] = "チヒロ";
irename[110] = "ツカサ";
irename[111] = "ツトム";
irename[112] = "ツバサ";
irename[113] = "ツヨシ";
irename[114] = "テツヒロ";
irename[115] = "テツヤ";
irename[116] = "テツヤ";
irename[117] = "テツロウ";
irename[118] = "テンマ";
irename[119] = "トウマ";
irename[120] = "トウヤ";
irename[121] = "トオル";
irename[122] = "トシナリ";
irename[123] = "トシヒコ";
irename[124] = "トモオ";
irename[125] = "ナオキ";
irename[126] = "ナオト";
irename[127] = "ナオヤ";
irename[128] = "ナオユキ";
irename[129] = "ハジメ";
irename[130] = "ハヤテ";
irename[131] = "ハヤト";
irename[132] = "ハルアキ";
irename[133] = "ハルオ";
irename[134] = "ハルカ";
irename[135] = "ハルユキ";
irename[136] = "ヒカル";
irename[137] = "ヒデユキ";
irename[138] = "ヒデユキ";
irename[139] = "ヒトシ";
irename[140] = "ヒロ";
irename[141] = "ヒロキ";
irename[142] = "ヒロシ";
irename[143] = "ヒロト";
irename[144] = "ヒロユキ";
irename[145] = "ヒロユキ";
irename[146] = "マコト";
irename[147] = "マコト";
irename[148] = "マサオ";
irename[149] = "マサカズ";
irename[150] = "マサキ";
irename[151] = "マサシ";
irename[152] = "マサト";
irename[153] = "マサト";
irename[154] = "マサノリ";
irename[155] = "マサヒロ";
irename[156] = "マサフミ";
irename[157] = "マサヤ";
irename[158] = "マサユキ";
irename[159] = "マサル";
irename[160] = "マモル";
irename[161] = "マモル";
irename[162] = "ミキヤス";
irename[163] = "ヤスオ";
irename[164] = "ヤスノリ";
irename[165] = "ヤスユキ";
irename[166] = "ヤマト";
irename[167] = "ユウ";
irename[168] = "ユウイチ";
irename[169] = "ユウキ";
irename[170] = "ユウキ";
irename[171] = "ユウキ";
irename[172] = "ユウジ";
irename[173] = "ユウジ";
irename[174] = "ユウスケ";
irename[175] = "ユウスケ";
irename[176] = "ユウタ";
irename[177] = "ユウト";
irename[178] = "ユウマ";
irename[179] = "ユキオ";
irename[180] = "ユキト";
irename[181] = "ユキナリ";
irename[182] = "ユキフミ";
irename[183] = "ユタカ";
irename[184] = "ヨウスケ";
irename[185] = "ヨウヘイ";
irename[186] = "ヨシタカ";
irename[187] = "ヨシノリ";
irename[188] = "ヨシヒロ";
irename[189] = "ヨシユキ";
irename[190] = "リク";
irename[191] = "リュウ";
irename[192] = "リュウジ";
irename[193] = "リュウジ";
irename[194] = "リョウ";
irename[195] = "リョウタ";
irename[196] = "レイ";
irename[197] = "レイジ";
irename[198] = "レン";
irename[199] = "ロクロウ";
irename[200] = "ワタル";

//===== frame_15/DoAction.as
itigun = function()
{
   berut = Math.floor(((rebanda - 1) % 4 * 100 + 280 - buin[i][Math.floor((rebanda - 1) / 4) + 11]) / 5);
   if(berut < 0)
   {
      berut2 = 0;
   }
   else if(berut > 60)
   {
      berut2 = 60;
   }
   else
   {
      berut2 = berut;
   }
   if(buin[i][57] == 0)
   {
      berut2 = Math.floor(berut2 / 3);
   }
   buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 / 100;
   if(buin[i][18] < 60)
   {
      if(Math.random() < 0.05)
      {
         if(buin[i][Math.floor((rebanda - 1) / 4) + 11] < 400)
         {
            buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 * 6 / 100;
         }
         else
         {
            buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 * 2 / 100;
         }
         buin[i][18] += 10;
         trace(["ブースト" + i]);
      }
   }
   if(buin[i][11] < (rebanda - 1) % 4 * 100 + 150)
   {
      if(buin[i][11] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][11] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][12] < (rebanda - 1) % 4 * 100 + 150)
   {
      if(buin[i][12] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][12] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][13] < (rebanda - 1) % 4 * 100 + 150)
   {
      if(buin[i][13] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][13] += Math.floor(berut2 / 5) / 100;
      }
   }
   mahiro = matahue[rebanda] - 0.6 + berut / 10;
   if(mahiro > 5)
   {
      mahiro = Math.ceil(mahiro * 3 - 10);
   }
   else
   {
      mahiro = Math.ceil(mahiro);
   }
   buin[i][21] += mahiro;
};
nigun = function()
{
   berut = Math.floor(((rebanda - 1) % 4 * 100 + 180 - buin[i][Math.floor((rebanda - 1) / 4) + 11]) / 5);
   if(berut < 0)
   {
      berut2 = 0;
   }
   else if(berut > 60)
   {
      berut2 = 60;
   }
   else
   {
      berut2 = berut;
   }
   if(buin[i][57] == 0)
   {
      berut2 = Math.floor(berut2 / 3);
   }
   buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 / 100;
   if(buin[i][18] < 60)
   {
      if(Math.random() < 0.05)
      {
         buin[i][Math.floor((rebanda - 1) / 4) + 11] = buin[i][Math.floor((rebanda - 1) / 4) + 11] + berut2 * 2 / 100;
         buin[i][18] += 5;
      }
   }
   if(buin[i][11] < (rebanda - 1) % 4 * 100 + 50)
   {
      if(buin[i][11] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][11] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][12] < (rebanda - 1) % 4 * 100 + 50)
   {
      if(buin[i][12] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][12] += Math.floor(berut2 / 5) / 100;
      }
   }
   if(buin[i][13] < (rebanda - 1) % 4 * 100 + 50)
   {
      if(buin[i][13] < buin[i][Math.floor((rebanda - 1) / 4) + 11] - 50)
      {
         buin[i][13] += Math.floor(berut2 / 5) / 100;
      }
   }
   mahiro = matahue2[rebanda] - 0.6 + berut / 10;
   if(mahiro > 5)
   {
      mahiro = Math.ceil(mahiro * 3 - 10);
   }
   else
   {
      mahiro = Math.ceil(mahiro);
   }
   buin[i][21] += mahiro;
};
rekidaiire = function()
{
   buin[i][22] -= 3;
   if(karitime[i] < tuitui[imareki][20])
   {
      p = 1;
      while(p < 21)
      {
         if(karitime[i] < tuitui[imareki][p])
         {
            z = buin[i][imareki + 20];
            while(z > p)
            {
               tuitui[imareki][z] = tuitui[imareki][z - 1];
               tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
               tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
               tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
               z--;
            }
            zss = 1;
            while(zss < 25)
            {
               if(buin[zss][imareki + 20] < buin[i][imareki + 20] && buin[zss][imareki + 20] >= p)
               {
                  buin[zss][imareki + 20]++;
               }
               zss++;
            }
            buin[i][imareki + 20] = p;
            tuitui[imareki][p] = karitime[i];
            tuitui[imareki][p + 25] = kihon[1] * 1000 + kihon[2];
            tuitui[imareki][p + 50] = buin[i][1];
            tuitui[imareki][p + 75] = buin[i][2];
            break;
         }
         p++;
      }
   }
};
rekiinka = function()
{
   buin[hag[p]][22] -= 5;
   if(ikatime[eins[i]] < tuitui[imareki][20])
   {
      n = 1;
      while(n < 21)
      {
         if(ikatime[eins[i]] < tuitui[imareki][n])
         {
            z = buin[hag[p]][imareki + 20];
            while(z > n)
            {
               tuitui[imareki][z] = tuitui[imareki][z - 1];
               tuitui[imareki][z + 25] = tuitui[imareki][z + 24];
               tuitui[imareki][z + 50] = tuitui[imareki][z + 49];
               tuitui[imareki][z + 75] = tuitui[imareki][z + 74];
               z--;
            }
            zss = 1;
            while(zss < 25)
            {
               if(buin[zss][imareki + 20] < buin[hag[p]][imareki + 20] && buin[zss][imareki + 20] >= n)
               {
                  buin[zss][imareki + 20]++;
               }
               zss++;
            }
            buin[hag[p]][imareki + 20] = n;
            tuitui[imareki][n] = ikatime[eins[i]];
            tuitui[imareki][n + 25] = kihon[1] * 1000 + kihon[2];
            tuitui[imareki][n + 50] = buin[hag[p]][1];
            tuitui[imareki][n + 75] = buin[hag[p]][2];
            break;
         }
         n++;
      }
   }
};
herasiire = function()
{
   i = 1;
   while(i < 25)
   {
      if(buin[i][18] > 119)
      {
         if(buin[i][30] == 2)
         {
            buin[i][19]--;
         }
         if(buin[i][19] < 1)
         {
            buin[i][18] = 110;
            if(kihon[15] == 1)
            {
               buin[i][28] = 1;
            }
            if(kihon[16] == 1)
            {
               buin[i][30] = buin[i][29];
            }
         }
      }
      buin[i][57] = 21;
      i++;
   }
};

//===== frame_16/DoAction.as
jikohantei = function()
{
   katre = 0;
   i = 1;
   while(i < 25)
   {
      if(buin[i][18] > 119)
      {
         katre++;
      }
      i++;
   }
   if(katre < 5)
   {
      moz = 5 - katre;
      karimoz = Math.floor(Math.random() * 24) + 1;
      if(buin[karimoz][18] > 59 && buin[karimoz][18] < 120)
      {
         if(Math.random() < moz * 0.002)
         {
            buin[karimoz][18] = 180;
            buin[karimoz][19] = 60;
            buin[karimoz][29] = buin[karimoz][30];
            if(kihon[17] == 1)
            {
               buin[karimoz][30] = 2;
            }
            if(kihon[18] == 1)
            {
               buin[karimoz][28] = 0;
            }
            trace("事故重");
         }
         else if(Math.random() < moz * 0.02)
         {
            buin[karimoz][18] = 130;
            buin[karimoz][19] = 14;
            buin[karimoz][29] = buin[karimoz][30];
            if(kihon[17] == 1)
            {
               buin[karimoz][30] = 2;
            }
            if(kihon[18] == 1)
            {
               buin[karimoz][28] = 0;
            }
            trace("事故軽");
         }
      }
   }
   i = 1;
   while(i < 25)
   {
      if(buin[i][3] == kihon[2] + 1)
      {
         buin[i][22] -= 10;
      }
      if(buin[i][25] > 3)
      {
         if(Math.random() < 0.025)
         {
            buin[i][25] -= (buin[i][25] - 3) / 20;
         }
      }
      if(buin[i][26] > 3)
      {
         if(Math.random() < 0.025)
         {
            buin[i][26] -= (buin[i][26] - 3) / 20;
         }
      }
      i++;
   }
   rumas = "rito" + tuduki;
   sebi.data[rumas] = 1;
};
rezohantei = function()
{
   if(buin[i][57] != rebanda)
   {
      buin[i][57] = rebanda;
      buin[i][58]++;
      if(buin[i][58] > 4)
      {
         aert = Math.random();
         if(mahiro > 5)
         {
            if(aert < 0.05)
            {
               if(buin[i][57] < 5)
               {
                  if(buin[i][14] < 400)
                  {
                     buin[i][14] += 5;
                  }
                  else
                  {
                     buin[i][14] += 2;
                  }
               }
               else if(buin[i][57] < 9)
               {
                  if(buin[i][15] < 400)
                  {
                     buin[i][15] += 5;
                  }
                  else
                  {
                     buin[i][15] += 2;
                  }
               }
               else if(buin[i][16] < 400)
               {
                  buin[i][16] += 5;
               }
               else
               {
                  buin[i][16] += 2;
               }
            }
            else if(aert < 0.1)
            {
               if(buin[i][57] < 5)
               {
                  karita = Math.floor(buin[i][14] - buin[i][11]);
                  buin[i][11] += karita / 100;
               }
               else if(buin[i][57] < 9)
               {
                  karita = Math.floor(buin[i][15] - buin[i][12]);
                  buin[i][12] += karita / 100;
               }
               else
               {
                  karita = Math.floor(buin[i][16] - buin[i][13]);
                  buin[i][11] += karita / 100;
               }
            }
         }
      }
   }
};
tyouseiire = function()
{
   i = 1;
   while(i < 25)
   {
      if(buin[i][14] > 500)
      {
         buin[i][14] = 500;
      }
      if(buin[i][15] > 500)
      {
         buin[i][15] = 500;
      }
      if(buin[i][16] > 500)
      {
         buin[i][16] = 500;
      }
      if(buin[i][11] > buin[i][14])
      {
         buin[i][11] = buin[i][14];
      }
      if(buin[i][12] > buin[i][15])
      {
         buin[i][12] = buin[i][15];
      }
      if(buin[i][13] > buin[i][16])
      {
         buin[i][13] = buin[i][16];
      }
      if(buin[i][21] > 200)
      {
         buin[i][21] = 200;
      }
      else if(buin[i][21] < 0)
      {
         buin[i][21] = 0;
      }
      if(buin[i][18] < 0)
      {
         buin[i][18] = 0;
      }
      if(buin[i][18] > 179)
      {
         buin[i][23] = 100;
      }
      else if(buin[i][18] > 149)
      {
         buin[i][23] = 50;
      }
      else if(buin[i][18] > 119)
      {
         buin[i][23] = 20;
      }
      else
      {
         buin[i][23] = 0;
      }
      if(buin[i][25] > 9.9)
      {
         buin[i][25] = 9.9;
      }
      if(buin[i][26] > 9.9)
      {
         buin[i][26] = 9.9;
      }
      if(buin[i][28] > 0)
      {
         buin[i][20] = buin[i][28];
      }
      if(kihon[20] > 0)
      {
         if((100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5 < kihon[20] * 12 - 73)
         {
            buin[i][28] = 0;
         }
         else if(buin[i][18] < 120)
         {
            if(buin[i][20] > 0)
            {
               buin[i][28] = buin[i][20];
            }
         }
         else if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
         else if(buin[i][20] > 0)
         {
            buin[i][28] = buin[i][20];
         }
      }
      if(buin[i][18] > kihon[22] * 30 - 1)
      {
         buin[i][28] = 0;
      }
      i++;
   }
   if(kihon[1] == 1)
   {
      i = 1;
      while(i < 13)
      {
         buin[i][11] = -1000;
         buin[i][12] = -1000;
         buin[i][13] = -1000;
         buin[i][18] = 190;
         buin[i][19] = NaN;
         buin[i][21] = 100;
         buin[i][22] = 100;
         buin[i][23] = 100;
         i++;
      }
   }
   else if(kihon[1] == 2)
   {
      if(kihon[2] < 91)
      {
         i = 1;
         while(i < 13)
         {
            buin[i][11] = -1000;
            buin[i][12] = -1000;
            buin[i][13] = -1000;
            buin[i][18] = 190;
            buin[i][19] = NaN;
            buin[i][21] = 100;
            buin[i][22] = 100;
            buin[i][23] = 100;
            i++;
         }
      }
      else
      {
         i = 1;
         while(i < 7)
         {
            buin[i][11] = -1000;
            buin[i][12] = -1000;
            buin[i][13] = -1000;
            buin[i][18] = 190;
            buin[i][19] = NaN;
            buin[i][21] = 100;
            buin[i][22] = 100;
            buin[i][23] = 100;
            i++;
         }
      }
   }
   else if(kihon[1] == 3)
   {
      if(kihon[2] < 91)
      {
         i = 1;
         while(i < 7)
         {
            buin[i][11] = -1000;
            buin[i][12] = -1000;
            buin[i][13] = -1000;
            buin[i][18] = 190;
            buin[i][19] = NaN;
            buin[i][21] = 100;
            buin[i][22] = 100;
            buin[i][23] = 100;
            i++;
         }
      }
   }
};

//===== frame_17/DoAction.as
sijiire = function()
{
   majis = Math.floor(Math.random() * 5);
   if(buin[kariben][18] > 179)
   {
      if(majis < 2)
      {
         imasiba = 15;
      }
      else
      {
         imasiba = 16;
      }
   }
   else
   {
      pf = Math.floor((buin[kariben][18] - 30) / 30);
      if(pf < 1)
      {
         pf = 1;
      }
      if(buin[kariben][24] == 0)
      {
         imasiba = sijikaz[1][pf][majis];
      }
      else
      {
         imasiba = sijikaz[buin[kariben][24] * 4 - 2 + buin[kariben][32]][pf][majis];
      }
   }
   berus3 = Math.floor(berus2 * sittai[imasiba] + berus2 * Math.random() * 0.005);
   trace([imasiba,berus3]);
   kamoga = Math.floor(Math.random() * 100);
   if(imasiba == 1)
   {
      if(kamoga < 40)
      {
         buin[kariben][22] -= 5;
      }
      else if(kamoga < 60)
      {
         marutu = Math.floor(imaakyo / 8) + 11;
         buin[kariben][marutu] += 3;
         buin[kariben][marutu + 3] += 3;
      }
      buin[kariben][22] -= 5;
   }
   else if(imasiba == 2)
   {
      if(kamoga < 20)
      {
         buin[kariben][22] -= 5;
      }
      else if(kamoga < 40)
      {
         marutu = Math.floor(imaakyo / 8) + 11;
         buin[kariben][marutu] += 3;
         buin[kariben][marutu + 3] += 3;
      }
   }
   else if(kamoga < 20)
   {
      marutu = Math.floor(imaakyo / 8) + 11;
      buin[kariben][marutu] += 2;
      buin[kariben][marutu + 3] += 2;
   }
   if(hiron[imasiba] == 1)
   {
      buin[kariben][21] += Math.floor(8 + imaakyo / 2);
      buin[kariben][22] += Math.floor(Math.random() * 11) - 5;
   }
   else if(hiron[imasiba] == 2)
   {
      buin[kariben][21] += Math.floor(16 + imaakyo);
      buin[kariben][22] += Math.floor(Math.random() * 11) - 5;
   }
   else if(hiron[imasiba] == 3)
   {
      buin[kariben][21] += Math.floor(24 + imaakyo * 2.5);
      buin[kariben][22] += 10;
   }
   meru = Math.random();
   switch(kegan[imasiba])
   {
      case 1:
         if(buin[kariben][18] < 60)
         {
            if(buin[kariben][21] < 50)
            {
               if(meru < (50 - buin[kariben][21]) / 200)
               {
                  buin[kariben][18] -= 20;
               }
            }
         }
         else if(buin[kariben][18] < 90)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 200)
               {
                  buin[kariben][18] -= 20;
               }
            }
         }
         else if(buin[kariben][18] < 120)
         {
            if(buin[kariben][21] < 10)
            {
               if(meru < (10 - buin[kariben][21]) / 200)
               {
                  buin[kariben][18] -= 20;
               }
            }
         }
         else if(buin[kariben][18] < 150)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 7;
               }
            }
         }
         else if(buin[kariben][18] < 180)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 14;
               }
            }
         }
         break;
      case 2:
         if(buin[kariben][18] < 60)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 500)
               {
                  buin[kariben][18] -= 20;
               }
            }
            else if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 400)
               {
                  buin[kariben][18] += 20;
               }
            }
         }
         else if(buin[kariben][18] < 90)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 500)
               {
                  buin[kariben][18] -= 20;
               }
            }
            else if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][18] += 20;
               }
            }
         }
         else if(buin[kariben][18] < 120)
         {
            if(buin[kariben][21] < 20)
            {
               if(meru < (20 - buin[kariben][21]) / 500)
               {
                  buin[kariben][18] -= 20;
               }
            }
            else if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 400)
               {
                  buin[kariben][18] = 140;
                  buin[kariben][19] = 14;
                  buin[kariben][29] = buin[kariben][30];
                  if(kihon[17] == 1)
                  {
                     buin[kariben][30] = 2;
                  }
                  if(kihon[18] == 1)
                  {
                     buin[kariben][28] = 0;
                  }
               }
            }
         }
         else if(buin[kariben][18] < 150)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 7;
               }
            }
         }
         else if(buin[kariben][18] < 180)
         {
            if(buin[kariben][21] > 60)
            {
               if(meru < (buin[kariben][21] - 60) / 200)
               {
                  buin[kariben][19] += 14;
               }
            }
         }
         break;
      case 3:
         if(buin[kariben][18] < 60)
         {
            if(meru < buin[kariben][21] / 80)
            {
               buin[kariben][18] = 70;
            }
         }
         else if(buin[kariben][18] < 90)
         {
            if(meru < buin[kariben][21] / 80)
            {
               buin[kariben][18] = 100;
            }
         }
         else if(buin[kariben][18] < 120)
         {
            if(meru < buin[kariben][21] / 2000)
            {
               buin[kariben][18] = 160;
               buin[kariben][19] = 30;
               buin[kariben][29] = buin[kariben][30];
               if(kihon[17] == 1)
               {
                  buin[kariben][30] = 2;
               }
               if(kihon[18] == 1)
               {
                  buin[kariben][28] = 0;
               }
            }
            else if(meru < buin[kariben][21] / 200)
            {
               buin[kariben][18] = 130;
               buin[kariben][19] = 14;
               buin[kariben][29] = buin[kariben][30];
               if(kihon[17] == 1)
               {
                  buin[kariben][30] = 2;
               }
               if(kihon[18] == 1)
               {
                  buin[kariben][28] = 0;
               }
            }
         }
         else if(buin[kariben][18] < 150)
         {
            if(meru < buin[kariben][21] / 1000)
            {
               buin[kariben][18] = 160;
               if(buin[kariben][19] > 20)
               {
                  buin[kariben][19] += 15;
               }
               else
               {
                  buin[kariben][19] = 30;
               }
            }
            else if(meru < buin[kariben][21] / 200)
            {
               buin[kariben][19] += 7;
            }
         }
         else if(buin[kariben][18] < 180)
         {
            if(meru < buin[kariben][21] / 1800)
            {
               buin[kariben][18] = 190;
               if(buin[kariben][19] > 40)
               {
                  buin[kariben][19] += 20;
               }
               else
               {
                  buin[kariben][19] = 60;
               }
            }
            else if(meru < buin[kariben][21] / 60)
            {
               buin[kariben][19] += 14;
            }
         }
         else
         {
            buin[kariben][19] += 20;
         }
         break;
      case 4:
         if(buin[kariben][18] < 180)
         {
            buin[kariben][18] = 190;
            if(buin[kariben][19] < 50)
            {
               buin[kariben][19] = 60;
            }
            else
            {
               buin[kariben][19] += 30;
            }
         }
         else if(buin[kariben][19] < 80)
         {
            buin[kariben][19] = 120;
         }
         else
         {
            buin[kariben][19] += 50;
         }
      default:
         return;
   }
};

//===== frame_18/DoAction.as
tekilis = new Object();
tekilis.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog._y - delta * 8;
   if(ugoka < 230)
   {
      ugoka = 230;
   }
   else if(ugoka > 350)
   {
      ugoka = 350;
   }
   _root.kihonga.jog._y = ugoka;
};
Mouse.addListener(tekilis);
tekilis2 = new Object();
tekilis2.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog2._y - delta * 8;
   if(ugoka < 95)
   {
      ugoka = 95;
   }
   else if(ugoka > 380)
   {
      ugoka = 380;
   }
   _root.kihonga.jog2._y = ugoka;
};
Mouse.addListener(tekilis2);
tekilis3 = new Object();
tekilis3.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog3._y - delta * 20;
   if(ugoka < 165)
   {
      ugoka = 165;
   }
   else if(ugoka > 405)
   {
      ugoka = 405;
   }
   _root.kihonga.jog3._y = ugoka;
};
Mouse.addListener(tekilis3);
tekilis4 = new Object();
tekilis4.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog4._y - delta * 8;
   if(ugoka < 95)
   {
      ugoka = 95;
   }
   else if(ugoka > 430)
   {
      ugoka = 430;
   }
   _root.kihonga.jog4._y = ugoka;
};
Mouse.addListener(tekilis4);
tekilis5 = new Object();
tekilis5.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog5._y - delta * 8;
   if(ugoka < 130)
   {
      ugoka = 130;
   }
   else if(ugoka > 420)
   {
      ugoka = 420;
   }
   _root.kihonga.jog5._y = ugoka;
};
Mouse.addListener(tekilis5);
tekilis6 = new Object();
tekilis6.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog6._y - delta * 8;
   if(ugoka < 210)
   {
      ugoka = 210;
   }
   else if(ugoka > 390)
   {
      ugoka = 390;
   }
   _root.kihonga.jog6._y = ugoka;
};
Mouse.addListener(tekilis6);
tekilis7 = new Object();
tekilis7.onMouseWheel = function(delta)
{
   ugoka = _root.kihonga.jog7._y - delta * 8;
   if(ugoka < 210)
   {
      ugoka = 210;
   }
   else if(ugoka > 360)
   {
      ugoka = 360;
   }
   _root.kihonga.jog7._y = ugoka;
};
Mouse.addListener(tekilis7);

//===== frame_19/DoAction.as
kojiren = function()
{
   i = 1;
   while(i < 25)
   {
      res = Math.floor(Math.random() * 100);
      switch(buin[i][30])
      {
         case 1:
            if(res < 10)
            {
               if(buin[i][18] > 119)
               {
                  buin[i][19]--;
                  if(buin[i][19] < 1)
                  {
                     buin[i][18] = 110;
                  }
               }
               else
               {
                  buin[i][18] -= 2;
               }
            }
            else if(res < 20)
            {
               if(buin[i][14] < 300)
               {
                  buin[i][14]++;
               }
            }
            else if(res < 30)
            {
               if(buin[i][15] < 300)
               {
                  buin[i][15]++;
               }
            }
            else if(res < 40)
            {
               if(buin[i][16] < 300)
               {
                  buin[i][16]++;
               }
            }
            else if(res < 50)
            {
               buin[i][22] -= 2;
            }
            else if(res < 70)
            {
               buin[i][21] -= 2;
            }
            mahiro = 9;
            kegahantei();
            break;
         case 2:
            if(buin[i][18] > 119)
            {
               if(res < 2)
               {
                  buin[i][19] -= 5;
               }
               else
               {
                  buin[i][19]--;
               }
               if(buin[i][18] > 180)
               {
                  if(buin[i][19] < 50)
                  {
                     if(Math.random() < 0.1)
                     {
                        buin[i][18] = 170;
                     }
                  }
               }
               else if(buin[i][18] > 150)
               {
                  if(buin[i][19] < 25)
                  {
                     if(Math.random() < 0.1)
                     {
                        buin[i][18] = 140;
                     }
                  }
               }
               if(buin[i][19] < 1)
               {
                  buin[i][18] = 110;
                  if(kihon[15] == 1)
                  {
                     buin[i][28] = 1;
                  }
                  if(kihon[16] == 1)
                  {
                     buin[i][30] = buin[i][29];
                  }
               }
            }
            else if(buin[i][18] > 89)
            {
               if(res < 10)
               {
                  buin[i][18] -= 5;
               }
            }
            else if(res < 5)
            {
               buin[i][18] -= 5;
            }
            break;
         case 3:
            if(res < 2)
            {
               buin[i][11] += 5;
            }
            else if(res < 3)
            {
               if(buin[i][14] < 300)
               {
                  buin[i][14] += 50;
               }
               else if(buin[i][14] < 400)
               {
                  buin[i][14] += 35;
               }
               else
               {
                  buin[i][14] += 20;
               }
            }
            mahiro = 9;
            kegahantei();
            break;
         case 4:
            if(res < 2)
            {
               buin[i][12] += 5;
            }
            else if(res < 3)
            {
               if(buin[i][15] < 300)
               {
                  buin[i][15] += 50;
               }
               else if(buin[i][15] < 400)
               {
                  buin[i][15] += 35;
               }
               else
               {
                  buin[i][15] += 20;
               }
            }
            mahiro = 9;
            kegahantei();
            break;
         case 5:
            if(res < 2)
            {
               buin[i][13] += 5;
            }
            else if(res < 3)
            {
               if(buin[i][16] < 300)
               {
                  buin[i][16] += 50;
               }
               else if(buin[i][16] < 400)
               {
                  buin[i][16] += 35;
               }
               else
               {
                  buin[i][16] += 20;
               }
            }
            mahiro = 9;
            kegahantei();
            break;
         case 6:
            if(res < 5)
            {
               buin[i][25] += 0.2;
            }
            mahiro = 9;
            kegahantei();
            break;
         case 7:
            if(res < 5)
            {
               buin[i][26] += 0.2;
            }
            mahiro = 9;
            kegahantei();
      }
      i++;
   }
};
kegahantei = function()
{
   meru = Math.random();
   if(buin[i][18] > 179)
   {
      if(meru < buin[i][21] / 2500)
      {
         buin[i][19] += 10;
      }
   }
   else if(buin[i][18] > 149)
   {
      if(meru < buin[i][21] / 2500)
      {
         buin[i][19] += 10;
      }
      else if(meru < buin[i][21] / 1000)
      {
         buin[i][19] += 5;
      }
      if(buin[i][19] > 60)
      {
         buin[i][18] = 190;
      }
   }
   else if(buin[i][18] > 119)
   {
      if(meru < buin[i][21] / 10000)
      {
         buin[i][19] += 20;
      }
      else if(meru < buin[i][21] / 1000)
      {
         buin[i][19] += 5;
      }
      if(buin[i][19] > 35)
      {
         buin[i][18] = 160;
      }
   }
   else if(buin[i][18] > 59)
   {
      if(meru < buin[i][21] / 250000)
      {
         buin[i][18] = 180;
         buin[i][19] = 120;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(meru < buin[i][21] / 100000)
      {
         buin[i][18] = 180;
         buin[i][19] = 60;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(meru < buin[i][21] / 50000)
      {
         buin[i][18] = 160;
         buin[i][19] = 30;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(meru < buin[i][21] / 20000)
      {
         buin[i][18] = 130;
         buin[i][19] = 14;
         buin[i][29] = buin[i][30];
         if(kihon[17] == 1)
         {
            buin[i][30] = 2;
         }
         if(kihon[18] == 1)
         {
            buin[i][28] = 0;
         }
      }
      else if(mahiro < 5)
      {
         if(buin[i][21] < 30)
         {
            if(meru < 0.2)
            {
               trace("微回" + i);
               buin[i][18] -= 5;
            }
         }
      }
      else if(meru < 0.01)
      {
         if(buin[i][18] < 100)
         {
            buin[i][18] += 10;
         }
         else
         {
            buin[i][18] = 110;
         }
      }
   }
};
yasumiire = function()
{
   buin[i][21] -= 24;
   res = Math.floor(Math.random() * 100);
   if(buin[i][18] <= 119)
   {
      if(buin[i][18] > 89)
      {
         if(res < 10)
         {
            buin[i][18] -= 5;
         }
      }
      else if(res < 5)
      {
         buin[i][18] -= 5;
      }
   }
   if(buin[i][57] == 0)
   {
      if(buin[i][30] != 2)
      {
         if(pass > 79)
         {
            trace("休２" + i);
            buin[i][22] += 5;
         }
      }
   }
   if(buin[i][22] > 30)
   {
      buin[i][22] -= 5;
   }
   else if(buin[i][22] < -30)
   {
      buin[i][22] += 5;
   }
   buin[i][57] = 0;
   buin[i][58] = 0;
};

//===== frame_20/DoAction.as
kukanptire = function()
{
   switch(kukamo)
   {
      case 1:
      case 3:
      case 4:
      case 12:
      case 13:
      case 14:
      case 15:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 5;
         break;
      case 2:
      case 6:
      case 7:
      case 8:
      case 9:
      case 10:
      case 16:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 7;
         break;
      case 5:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 12;
         tuika[1][sanji[kukamo + 1][2][imakuka + 10]] += 9;
         tuika[1][sanji[kukamo + 1][3][imakuka + 10]] += 6;
         tuika[1][sanji[kukamo + 1][4][imakuka + 10]] += 4;
         tuika[1][sanji[kukamo + 1][5][imakuka + 10]] += 2;
         break;
      case 11:
         tuika[1][sanji[kukamo + 1][1][imakuka + 10]] += 10;
         tuika[1][sanji[kukamo + 1][2][imakuka + 10]] += 5;
         tuika[1][sanji[kukamo + 1][3][imakuka + 10]] += 2;
      default:
         return;
   }
};
gppoiire = function()
{
   i = 1;
   while(i < 17)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      i++;
   }
   switch(kukamo)
   {
      case 6:
         i = 1;
         while(i < 17)
         {
            sanji[18][i][kukamo] = sanji[7][i][imakuka + 30];
            i++;
         }
         break;
      case 7:
      case 8:
      case 9:
      case 10:
         i = 1;
         while(i < 17)
         {
            sanji[18][i][kukamo] = sanji[18][i][kukamo - 1] + sanji[kukamo + 1][i][imakuka + 30];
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
                  if(sanji[18][tuika[3][p]][kukamo] < sub[i])
                  {
                     eins[i] = tuika[3][p];
                     sub[i] = sanji[18][tuika[3][p]][kukamo];
                  }
               }
               p++;
            }
            seizon[eins[i]] = 2;
            sanji[18][i][kukamo + 10] = eins[i];
            sanji[18][eins[i]][kukamo + 20] = i;
            i++;
         }
         break;
      case 11:
         if(imakuka == 5)
         {
            tuika[1][sanji[kukamo + 1][1][imakuka + 40]] += 60;
            tuika[1][sanji[kukamo + 1][2][imakuka + 40]] += 40;
            tuika[1][sanji[kukamo + 1][3][imakuka + 40]] += 30;
            tuika[1][sanji[kukamo + 1][4][imakuka + 40]] += 20;
            tuika[1][sanji[kukamo + 1][5][imakuka + 40]] += 10;
            i = 1;
            while(i < 17)
            {
               sanji[18][i][imakuka + 30] = 0;
               i++;
            }
         }
         else
         {
            i = 1;
            while(i < 17)
            {
               sanji[18][i][imakuka + 30] = sanji[18][i][imakuka + 29] + sanji[kukamo + 1][i][imakuka];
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
                     if(sanji[18][tuika[3][p]][imakuka + 30] < sub[i])
                     {
                        eins[i] = tuika[3][p];
                        sub[i] = sanji[18][tuika[3][p]][imakuka + 30];
                     }
                  }
                  p++;
               }
               seizon[eins[i]] = 2;
               sanji[18][i][imakuka + 40] = eins[i];
               sanji[18][eins[i]][imakuka + 50] = i;
               i++;
            }
         }
         if(imakuka == 10)
         {
            tuika[1][sanji[18][1][imakuka + 40]] += 60;
            tuika[1][sanji[18][2][imakuka + 40]] += 40;
            tuika[1][sanji[18][3][imakuka + 40]] += 30;
            tuika[1][sanji[18][4][imakuka + 40]] += 20;
            tuika[1][sanji[18][5][imakuka + 40]] += 10;
         }
   }
   if(kukamo == 10)
   {
      if(imakuka == kukaan)
      {
         tuika[1][sanji[18][1][20]] += 100;
         tuika[1][sanji[18][2][20]] += 60;
         tuika[1][sanji[18][3][20]] += 40;
         tuika[1][sanji[18][4][20]] += 30;
         tuika[1][sanji[18][5][20]] += 20;
         tuika[1][sanji[18][6][20]] += 10;
      }
   }
};

//===== frame_21/DoAction.as
function hidukeire(kar1)
{
   if(kar1 < 32)
   {
      karmon = 1;
      kartag = kar1;
   }
   else if(kar1 < 60)
   {
      karmon = 2;
      kartag = kar1 - 31;
   }
   else if(kar1 < 91)
   {
      karmon = 3;
      kartag = kar1 - 59;
   }
   else if(kar1 < 121)
   {
      karmon = 4;
      kartag = kar1 - 90;
   }
   else if(kar1 < 152)
   {
      karmon = 5;
      kartag = kar1 - 120;
   }
   else if(kar1 < 182)
   {
      karmon = 6;
      kartag = kar1 - 151;
   }
   else if(kar1 < 213)
   {
      karmon = 7;
      kartag = kar1 - 181;
   }
   else if(kar1 < 244)
   {
      karmon = 8;
      kartag = kar1 - 212;
   }
   else if(kar1 < 274)
   {
      karmon = 9;
      kartag = kar1 - 243;
   }
   else if(kar1 < 305)
   {
      karmon = 10;
      kartag = kar1 - 273;
   }
   else if(kar1 < 335)
   {
      karmon = 11;
      kartag = kar1 - 304;
   }
   else
   {
      karmon = 12;
      kartag = kar1 - 334;
   }
   kar2 = karmon + "月" + kartag + "日";
   return kar2;
}
function hiduke2(kar1)
{
   karidesunen = Math.floor(kar1 / 1000);
   karitssu = kar1 - karidesunen * 1000;
   if(karitssu < 32)
   {
      karmon = 1;
      kartag = karitssu;
   }
   else if(karitssu < 60)
   {
      karmon = 2;
      kartag = karitssu - 31;
   }
   else if(karitssu < 91)
   {
      karmon = 3;
      kartag = karitssu - 59;
   }
   else if(karitssu < 121)
   {
      karmon = 4;
      kartag = karitssu - 90;
   }
   else if(karitssu < 152)
   {
      karmon = 5;
      kartag = karitssu - 120;
   }
   else if(karitssu < 182)
   {
      karmon = 6;
      kartag = karitssu - 151;
   }
   else if(karitssu < 213)
   {
      karmon = 7;
      kartag = karitssu - 181;
   }
   else if(karitssu < 244)
   {
      karmon = 8;
      kartag = karitssu - 212;
   }
   else if(karitssu < 274)
   {
      karmon = 9;
      kartag = karitssu - 243;
   }
   else if(karitssu < 305)
   {
      karmon = 10;
      kartag = karitssu - 273;
   }
   else if(karitssu < 335)
   {
      karmon = 11;
      kartag = karitssu - 304;
   }
   else
   {
      karmon = 12;
      kartag = karitssu - 334;
   }
   if(karidesunen > 9)
   {
      kar2 = karidesunen + "年" + karmon + "月" + kartag + "日";
   }
   else
   {
      kar2 = "0" + karidesunen + "年" + karmon + "月" + kartag + "日";
   }
   return kar2;
}
function hiduke3(kar1)
{
   if(itranu < 11)
   {
      karino1 = kar1;
      karino2 = kar1 + 1;
   }
   else
   {
      karino1 = kar1 - 1;
      karino2 = kar1;
   }
   if(karino2 < 10)
   {
      kar2 = "0" + karino1 + "～0" + karino2 + "年";
   }
   else if(karino1 < 10)
   {
      kar2 = "0" + karino1 + "～" + karino2 + "年";
   }
   else
   {
      kar2 = karino1 + "～" + karino2 + "年";
   }
   return kar2;
}
hiduke4 = function()
{
   if(kihon[2] < 91)
   {
      if(kiromi < 29)
      {
         herutta = kihon[1] - sune2;
      }
      else
      {
         herutta = kihon[1] - sune2 + 1;
      }
   }
   else if(kiromi < 29)
   {
      herutta = kihon[1] - sune2 + 1;
   }
   else
   {
      herutta = kihon[1] - sune2 + 2;
   }
   if(herutta < 10)
   {
      yearh = "0" + herutta + "年";
   }
   else
   {
      yearh = herutta + "年";
   }
};

//===== frame_22/DoAction.as
rentuku = function()
{
   i = 1;
   while(i < 25)
   {
      this.attachMovie("renire","renhyo" + i,5000 + i);
      mest = "renhyo" + i;
      this[mest].gotoAndStop("ない");
      this[mest]._x = Math.floor((i - 1) / 12) * 220 + 100;
      this[mest]._y = (i - 1) % 12 * 33 + 100;
      this[mest].renimo2 = buin[i][1];
      this[mest].rere = i;
      if(i < 7)
      {
         this[mest].renimo1 = "４年";
      }
      else if(i < 13)
      {
         this[mest].renimo1 = "３年";
      }
      else if(i < 19)
      {
         this[mest].renimo1 = "２年";
      }
      else
      {
         this[mest].renimo1 = "１年";
      }
      i++;
   }
};
rendasi = function()
{
   i = 1;
   while(i < 25)
   {
      mest = "renhyo" + i;
      karikega = Math.floor(buin[i][18] / 30);
      this[mest].renimo3.text = kegaaru[karikega];
      this[mest].renimo3.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].renimo4 = "";
      }
      else
      {
         this[mest].renimo4 = buin[i][19];
      }
      marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
      if(marusuk < -61)
      {
         marusuk = -61;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      this[mest].rensan = koremoji[buin[i][30]];
      if(buin[i][28] == 0)
      {
         this[mest].renimo5.text = "休";
         this[mest].renimo5.textColor = 16711680;
      }
      else
      {
         this[mest].renimo5.text = buin[i][28];
         this[mest].renimo5.textColor = 0;
      }
      i++;
   }
   tugi1 = "";
   tugi2 = "";
   tugi3 = "";
   tugi4 = "";
   tugi5 = "";
   tugi6 = "";
   i = 1;
   while(i < 6)
   {
      if(kihon[nite + i + 100] < 3)
      {
         if(kihon[2] > 77 && kihon[2] < 91)
         {
            tugi1 = "（新年度）";
            tugi2 = "まで　あと";
            tugi3 = 91 - kihon[2] + "日";
         }
         else
         {
            switch(taitai[nite + i])
            {
               case 101:
                  tugi1 = "記録会　1500m";
                  break;
               case 102:
                  tugi1 = "記録会　5000m";
                  break;
               case 103:
                  tugi1 = "記録会　10000m";
                  break;
               case 104:
                  tugi1 = "記録会　ハーフ";
                  break;
               case 19:
                  tugi1 = "２部駅伝";
                  break;
               case 31:
                  tugi1 = "インカレ";
                  break;
               case 24:
                  tugi1 = "クロカン";
                  break;
               case 25:
                  tugi1 = "ハーフ";
                  break;
               case 60:
                  tugi1 = "（新年度）";
                  break;
               default:
                  tugi1 = ekinama[taitai[nite + i]] + "駅伝";
            }
            tugi2 = "まで　あと";
            if(nittei[nite + i] - kihon[2] > 0)
            {
               tugi3 = nittei[nite + i] - kihon[2] + "日";
            }
            else
            {
               tugi3 = 365 + nittei[nite + i] - kihon[2] + "日";
            }
            pipi = i + 1;
            i = 6;
            p = pipi;
            while(p < 7)
            {
               if(kihon[nite + p + 100] < 3)
               {
                  switch(taitai[nite + p])
                  {
                     case 101:
                        tugi4 = "記録会　1500m";
                        break;
                     case 102:
                        tugi4 = "記録会　5000m";
                        break;
                     case 103:
                        tugi4 = "記録会　10000m";
                        break;
                     case 104:
                        tugi4 = "記録会　ハーフ";
                        break;
                     case 19:
                        tugi4 = "２部駅伝";
                        break;
                     case 31:
                        tugi4 = "インカレ";
                        break;
                     case 24:
                        tugi4 = "クロカン";
                        break;
                     case 25:
                        tugi4 = "ハーフ";
                        break;
                     case 60:
                        tugi4 = "（新年度）";
                        break;
                     default:
                        tugi4 = ekinama[taitai[nite + p]] + "駅伝";
                  }
                  tugi5 = "まで　あと";
                  if(nittei[nite + p] - kihon[2] > 0)
                  {
                     tugi6 = nittei[nite + p] - kihon[2] + "日";
                  }
                  else
                  {
                     tugi6 = 365 + nittei[nite + p] - kihon[2] + "日";
                  }
                  p = 7;
               }
               p++;
            }
         }
      }
      i++;
   }
};
renkesi = function()
{
   i = 1;
   while(i < 25)
   {
      mest = "renhyo" + i;
      this[mest].removeMovieClip();
      i++;
   }
};
sekokesi = function()
{
   i = 1;
   while(i < 101)
   {
      geure = "kiroko" + i;
      this[geure].removeMovieClip();
      i++;
   }
};

//===== frame_23/DoAction.as
ekitobi = function()
{
   renkesi();
   imakuka = 1;
   i = 1;
   while(i < 17)
   {
      switch(tuika[4][tuika[2][i]])
      {
         case 0:
            tuika[4][tuika[2][i]] = 1;
            break;
         case 1:
            if(Math.random() > 0.3)
            {
               tuika[4][tuika[2][i]] = 2;
            }
            else
            {
               tuika[4][tuika[2][i]] = 0;
            }
            break;
         case 2:
            if(Math.random() > 0.4)
            {
               tuika[4][tuika[2][i]] = 3;
            }
            else
            {
               tuika[4][tuika[2][i]] = 1;
            }
            break;
         case 3:
            if(Math.random() > 0.5)
            {
               tuika[4][tuika[2][i]] = 4;
            }
            else
            {
               tuika[4][tuika[2][i]] = 2;
            }
            break;
         case 4:
            if(Math.random() > 0.6)
            {
               tuika[4][tuika[2][i]] = 5;
            }
            else
            {
               tuika[4][tuika[2][i]] = 3;
            }
            break;
         case 5:
            if(Math.random() > 0.7)
            {
               tuika[4][tuika[2][i]] = 6;
            }
            else
            {
               tuika[4][tuika[2][i]] = 4;
            }
            break;
         case 6:
            tuika[4][tuika[2][i]] = 5;
      }
      i++;
   }
   trace(tuika[4][1]);
   if(kihon[6] < 17)
   {
      kihon[100 + nite + 1] = 7;
      this.gotoAndPlay("駅伝１");
   }
   else
   {
      kihon[100 + nite + 1] = 8;
      this.gotoAndPlay("総合１");
   }
};
ekitobi2 = function()
{
   renkesi();
   if(nite == 13)
   {
      kihon[100 + nite + 1] = 9;
      this.gotoAndPlay("インカレ１");
   }
   else if(kihon[6] < 17)
   {
      if(nite == 37)
      {
         imakuka = 1;
         kukaan = 8;
         kihon[100 + nite + 1] = 8;
         this.gotoAndPlay("総合１");
      }
      else
      {
         kihon[100 + nite + 1] = 9;
         this.gotoAndPlay("クロカン");
      }
   }
   else if(nite == 37)
   {
      imakuka = 1;
      kukaan = 8;
      kukamo = 18;
      kihon[100 + nite + 1] = 7;
      this.gotoAndPlay("駅伝１");
   }
   else
   {
      kihon[100 + nite + 1] = 8;
      this.gotoAndPlay("クロカン２");
   }
};

//===== frame_24/DoAction.as
function ekidenire(kar1)
{
   karmin = Math.floor(kar1 / 3600);
   karsec = Math.floor((kar1 - karmin * 3600) / 60);
   karss = kar1 - karmin * 3600 - karsec * 60;
   if(karmin > 0)
   {
      if(karsec < 10)
      {
         if(karss < 10)
         {
            kar2 = karmin + "時間0" + karsec + "分0" + karss + "秒";
         }
         else if(karss > 9)
         {
            kar2 = karmin + "時間0" + karsec + "分" + karss + "秒";
         }
      }
      if(karsec > 9)
      {
         if(karss < 10)
         {
            kar2 = karmin + "時間" + karsec + "分0" + karss + "秒";
         }
         else
         {
            kar2 = karmin + "時間" + karsec + "分" + karss + "秒";
         }
      }
   }
   else if(karss < 10)
   {
      kar2 = karsec + "分0" + karss + "秒";
   }
   else if(karss > 9)
   {
      kar2 = karsec + "分" + karss + "秒";
   }
   return kar2;
}
function trackire(kar1)
{
   karmin = Math.floor(kar1 / 6000);
   karsec = Math.floor((kar1 - karmin * 6000) / 100);
   karss = kar1 - karmin * 6000 - karsec * 100;
   if(karsec < 10)
   {
      if(karss < 10)
      {
         kar2 = karmin + "\'0" + karsec + "\'\'0" + karss;
      }
      else if(karss > 9)
      {
         kar2 = karmin + "\'0" + karsec + "\'\'" + karss;
      }
   }
   if(karsec > 9)
   {
      if(karss < 10)
      {
         kar2 = karmin + "\'" + karsec + "\'\'0" + karss;
      }
      else
      {
         kar2 = karmin + "\'" + karsec + "\'\'" + karss;
      }
   }
   return kar2;
}
function roadire(kar1)
{
   karmin = Math.floor(kar1 / 3600);
   karsec = Math.floor((kar1 - karmin * 3600) / 60);
   karss = kar1 - karmin * 3600 - karsec * 60;
   if(karsec < 10)
   {
      if(karss < 10)
      {
         kar2 = karmin + ".0" + karsec + ".0" + karss;
      }
      else if(karss > 9)
      {
         kar2 = karmin + ".0" + karsec + "." + karss;
      }
   }
   if(karsec > 9)
   {
      if(karss < 10)
      {
         kar2 = karmin + "." + karsec + ".0" + karss;
      }
      else
      {
         kar2 = karmin + "." + karsec + "." + karss;
      }
   }
   return kar2;
}
function kiroire(kar1)
{
   kar3 = kar1 * 10;
   if(kar3 % 10 < 0.1)
   {
      kar2 = kar1 + ".0km";
   }
   else if(kar3 % 10 > 9.9)
   {
      kar2 = kar1 + ".0km";
   }
   else
   {
      kar2 = kar1 + "km";
   }
   return kar2;
}
function koukenire(kar1)
{
   moru = kar1 * 10;
   if(moru % 1 < 0.01)
   {
      if(kar1 % 1 < 0.01)
      {
         kar2 = kar1 + ".00";
      }
      else
      {
         kar2 = kar1 + "0";
      }
   }
   else
   {
      kar2 = kar1;
   }
   return kar2;
}

//===== frame_25/DoAction.as
this.stop();

//===== frame_26/DoAction.as
kihon[1] = 101;
kihon[2] = 75;
kihon[3] = 0;
kihon[4] = 1;
kihon[5] = "ああああああ大";
kihon[6] = 6;
i = 7;
while(i < 21)
{
   kihon[i] = 0;
   i++;
}
kihon[9] = 1;
kihon[19] = 5;
kihon[21] = 4;
kihon[22] = 6;
kihon[25] = 1;
kihon[26] = 1;
kihon[27] = 1;
kihon[28] = 1;
kihon[29] = 1;
kihon[30] = 1;
kihon[31] = kihon[6];
i = 32;
while(i < 101)
{
   kihon[i] = 0;
   i++;
}
i = 1;
while(i < 36)
{
   tuika[1][i] = 0;
   tuika[2][i] = i;
   tuika[3][i] = i;
   tuika[4][i] = 0;
   i++;
}
tuika[2][6] = 36;
i = 1;
while(i < 17)
{
   tuika[4][tuika[2][i]] = Math.floor(Math.random() * 7);
   i++;
}
i = 21;
while(i < 31)
{
   p = 26;
   while(p < 46)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[21][i] = 599999;
   tuitui[22][i] = 599999;
   tuitui[23][i] = 599999;
   tuitui[24][i] = 599999;
   tuitui[25][i] = 0;
   tuitui[26][i] = 0;
   tuitui[27][i] = 0;
   tuitui[28][i] = 0;
   tuitui[29][i] = 0;
   tuitui[30][i] = 0;
   i++;
}
i = 1;
while(i < 21)
{
   p = 1;
   while(p < 61)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[i][1] = 359999;
   tuitui[i][3] = 99;
   p = 11;
   while(p < 21)
   {
      tuitui[i][p] = 599999;
      p++;
   }
   i++;
}
i = 101;
while(i < 301)
{
   kihon[i] = 3;
   i++;
}
kihon[114] = 2;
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
kihon[140] = 1;
i = 1;
while(i < 25)
{
   buin[i][1] = kouhoname[Math.floor(Math.random() * 400) + 1];
   buin[i][2] = irename[Math.floor(Math.random() * 200) + 1];
   buin[i][3] = Math.floor(Math.random() * 365) + 1;
   buin[i][4] = Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + 157;
   buin[i][5] = Math.floor((Math.random() * 3 + 18) * buin[i][4] * buin[i][4] / 10000);
   buin[i][6] = Math.floor(Math.random() * 47) + 1;
   buin[i][11] = Math.floor(Math.random() * 200) + 300;
   buin[i][12] = Math.floor(Math.random() * 200) + 300;
   buin[i][13] = Math.floor(Math.random() * 200) + 300;
   buin[i][14] = 500;
   buin[i][15] = 500;
   buin[i][16] = 500;
   buin[i][18] = Math.floor(Math.random() * 100) + 20;
   buin[i][19] = 0;
   buin[i][21] = 0;
   buin[i][22] = Math.floor(Math.random() * 50) - 15;
   buin[i][23] = 0;
   buin[i][24] = Math.floor(Math.random() * 5);
   buin[i][26] = Math.floor(Math.random() * 4);
   switch(buin[i][26])
   {
      case 0:
         buin[i][25] = Math.floor(Math.random() * 4) + 1;
         break;
      case 1:
         buin[i][25] = Math.floor(Math.random() * 4);
         break;
      case 2:
         buin[i][25] = Math.floor(Math.random() * 3);
         break;
      case 3:
         buin[i][25] = Math.floor(Math.random() * 2);
   }
   buin[i][25] += 0.5;
   buin[i][26] += 0.5;
   buin[i][28] = 1;
   buin[i][29] = 1;
   buin[i][30] = 1;
   buin[i][31] = 0;
   buin[i][32] = 0;
   buin[i][33] = 599999;
   buin[i][34] = 599999;
   buin[i][35] = 599999;
   buin[i][36] = 35999;
   p = 41;
   while(p < 45)
   {
      buin[i][p] = 21;
      p++;
   }
   p = 51;
   while(p < 101)
   {
      buin[i][p] = 0;
      p++;
   }
   p = 1;
   while(p < 101)
   {
      buin[i][p * 4 + 97] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 13)
{
   buin[i][1] = "ダミー";
   buin[i][2] = "ダミー";
   p = 3;
   while(p < 29)
   {
      buin[i][p] = 0;
      p++;
   }
   i++;
}
daikijo[36][0] = kihon[5];
karino = [];
i = 1;
while(i < 30)
{
   karino[i] = 0;
   i++;
}
saisyoda = 20;
tuduki = 3;
this.gotoAndPlay("練習前");

//===== frame_27/DoAction.as
if(sebi.data.sebuyou1[2][2][1] == undefined)
{
   kometo1 = "　　NO DATA";
   komeo1 = "";
   komeo11 = "";
}
else
{
   kometo1 = sebi.data.sebuyou1[2][31][5];
   if(sebi.data.sebuyou1[2][31][1] < 10)
   {
      komeo1 = "0" + sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   else
   {
      komeo1 = sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   komeo11 = hidukeire(sebi.data.sebuyou1[2][31][2]);
}
if(sebi.data.sebuyou2[2][2][1] == undefined)
{
   kometo2 = "　　NO DATA";
   komeo2 = "";
   komeo12 = "";
}
else
{
   kometo2 = sebi.data.sebuyou2[2][31][5];
   if(sebi.data.sebuyou2[2][31][1] < 10)
   {
      komeo2 = "0" + sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   else
   {
      komeo12 = sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   komeo12 = hidukeire(sebi.data.sebuyou2[2][31][2]);
}
if(sebi.data.sebuyou3[2][2][1] == undefined)
{
   kometo3 = "　　NO DATA";
   komeo3 = "";
   komeo13 = "";
}
else
{
   kometo3 = sebi.data.sebuyou3[2][31][5];
   if(sebi.data.sebuyou3[2][31][1] < 10)
   {
      komeo3 = "0" + sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   else
   {
      komeo3 = sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   komeo13 = hidukeire(sebi.data.sebuyou3[2][31][2]);
}
mamaru1 = "◎";
mamaru2 = "";
kihon[9] = 0;

//===== frame_28/DoAction.as
this.stop();

//===== frame_31/DoAction.as
kihon[1] = 0;
kihon[2] = 91;
kihon[3] = 0;
kihon[4] = 1;
kihon[6] = 36;
i = 7;
while(i < 21)
{
   kihon[i] = 0;
   i++;
}
kihon[19] = 5;
kihon[21] = 4;
kihon[22] = 6;
kihon[25] = 1;
kihon[26] = 1;
kihon[27] = 1;
kihon[28] = 1;
kihon[29] = 1;
kihon[30] = 1;
kihon[31] = kihon[6];
i = 32;
while(i < 101)
{
   kihon[i] = 0;
   i++;
}
i = 1;
while(i < 36)
{
   tuika[1][i] = 0;
   tuika[2][i] = i;
   tuika[3][i] = i;
   tuika[4][i] = 0;
   i++;
}
tuika[2][36] = 36;
i = 1;
while(i < 17)
{
   tuika[4][tuika[2][i]] = Math.floor(Math.random() * 7);
   i++;
}
i = 21;
while(i < 31)
{
   p = 26;
   while(p < 46)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[21][i] = 599999;
   tuitui[22][i] = 599999;
   tuitui[23][i] = 599999;
   tuitui[24][i] = 599999;
   tuitui[25][i] = 0;
   tuitui[26][i] = 0;
   tuitui[27][i] = 0;
   tuitui[28][i] = 0;
   tuitui[29][i] = 0;
   tuitui[30][i] = 0;
   i++;
}
i = 1;
while(i < 21)
{
   p = 1;
   while(p < 61)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[i][1] = 359999;
   tuitui[i][3] = 99;
   p = 11;
   while(p < 21)
   {
      tuitui[i][p] = 599999;
      p++;
   }
   i++;
}
i = 101;
while(i < 301)
{
   kihon[i] = 3;
   i++;
}
kihon[114] = 2;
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
i = 1;
while(i < 25)
{
   buin[i][1] = kouhoname[Math.floor(Math.random() * 400) + 1];
   buin[i][2] = irename[Math.floor(Math.random() * 200) + 1];
   buin[i][3] = Math.floor(Math.random() * 365) + 1;
   buin[i][4] = Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + 157;
   buin[i][5] = Math.floor((Math.random() * 3 + 18) * buin[i][4] * buin[i][4] / 10000);
   buin[i][6] = Math.floor(Math.random() * 47) + 1;
   if(i < 7)
   {
      buin[i][11] = Math.floor(Math.random() * 200) + 30;
      buin[i][12] = Math.floor(Math.random() * 200) + 30;
      buin[i][13] = Math.floor(Math.random() * 200) + 30;
   }
   else
   {
      buin[i][11] = Math.floor(Math.random() * 200);
      buin[i][12] = Math.floor(Math.random() * 200);
      buin[i][13] = Math.floor(Math.random() * 200);
   }
   buin[i][14] = buin[i][11] + Math.floor(Math.random() * 100);
   buin[i][15] = buin[i][12] + Math.floor(Math.random() * 100);
   buin[i][16] = buin[i][13] + Math.floor(Math.random() * 100);
   buin[i][18] = Math.floor(Math.random() * 100) + 20;
   buin[i][19] = 0;
   buin[i][20] = 1;
   buin[i][21] = 0;
   buin[i][22] = Math.floor(Math.random() * 50) - 15;
   buin[i][23] = 0;
   buin[i][24] = Math.floor(Math.random() * 5);
   buin[i][26] = Math.floor(Math.random() * 4);
   switch(buin[i][26])
   {
      case 0:
         buin[i][25] = Math.floor(Math.random() * 4) + 1;
         break;
      case 1:
         buin[i][25] = Math.floor(Math.random() * 4);
         break;
      case 2:
         buin[i][25] = Math.floor(Math.random() * 3);
         break;
      case 3:
         buin[i][25] = Math.floor(Math.random() * 2);
   }
   buin[i][25] += 0.5;
   buin[i][26] += 0.5;
   buin[i][28] = 1;
   buin[i][29] = 1;
   buin[i][30] = 1;
   buin[i][31] = 0;
   buin[i][32] = 0;
   buin[i][33] = 599999;
   buin[i][34] = 599999;
   buin[i][35] = 599999;
   buin[i][36] = 35999;
   p = 41;
   while(p < 45)
   {
      buin[i][p] = 21;
      p++;
   }
   p = 51;
   while(p < 101)
   {
      buin[i][p] = 0;
      p++;
   }
   p = 1;
   while(p < 101)
   {
      buin[i][p * 4 + 97] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 13)
{
   buin[i][1] = "ダミー";
   buin[i][2] = "ダミー";
   p = 3;
   while(p < 29)
   {
      buin[i][p] = 0;
      p++;
   }
   i++;
}
daikijo[36][0] = kihon[5];
karino = [];
i = 1;
while(i < 30)
{
   karino[i] = 0;
   i++;
}
saisyoda = 1;
this.gotoAndStop("スカウト３");

//===== frame_33/DoAction.as
kihon[1] = 17;
kihon[2] = 91;
kihon[3] = 0;
kihon[4] = 1;
kihon[6] = 6;
i = 7;
while(i < 21)
{
   kihon[i] = 0;
   i++;
}
kihon[9] = 1;
kihon[19] = 5;
kihon[21] = 4;
kihon[22] = 6;
kihon[25] = 1;
kihon[26] = 1;
kihon[27] = 1;
kihon[28] = 1;
kihon[29] = 1;
kihon[30] = 1;
kihon[31] = kihon[6];
i = 32;
while(i < 101)
{
   kihon[i] = 0;
   i++;
}
kihon[51] = 800;
kihon[52] = 10;
kihon[53] = 10;
i = 1;
while(i < 36)
{
   tuika[1][i] = 0;
   tuika[2][i] = i;
   tuika[3][i] = i;
   tuika[4][i] = 0;
   i++;
}
i = 36;
while(i > 5)
{
   tuika[2][i] = tuika[2][i - 1];
   i--;
}
tuika[2][6] = 36;
i = 1;
while(i < 17)
{
   tuika[4][tuika[2][i]] = Math.floor(Math.random() * 7);
   i++;
}
i = 21;
while(i < 31)
{
   p = 26;
   while(p < 46)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[21][i] = 599999;
   tuitui[22][i] = 599999;
   tuitui[23][i] = 599999;
   tuitui[24][i] = 599999;
   tuitui[25][i] = 0;
   tuitui[26][i] = 0;
   tuitui[27][i] = 0;
   tuitui[28][i] = 0;
   tuitui[29][i] = 0;
   tuitui[30][i] = 0;
   i++;
}
i = 1;
while(i < 21)
{
   p = 1;
   while(p < 61)
   {
      tuitui[i][p] = 0;
      p++;
   }
   i++;
}
i = 1;
while(i < 21)
{
   tuitui[i][1] = 359999;
   tuitui[i][3] = 99;
   p = 11;
   while(p < 21)
   {
      tuitui[i][p] = 599999;
      p++;
   }
   i++;
}
i = 101;
while(i < 301)
{
   kihon[i] = 3;
   i++;
}
kihon[114] = 2;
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
daikijo[36][0] = kihon[5];
karino = [];
i = 1;
while(i < 30)
{
   karino[i] = 0;
   i++;
}
saisyoda = 5;
this.gotoAndStop("スカウト３");

//===== frame_38/DoAction.as
if(tuduki == 1)
{
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         buin[i][p] = sebi.data.sebuyou1[1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuika[i][p] = sebi.data.sebuyou1[2][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuitui[i][p] = sebi.data.sebuyou1[3][i][p];
         p++;
      }
      i++;
   }
   p = 1;
   while(p < 301)
   {
      kihon[p] = sebi.data.sebuyou1[2][31][p];
      p++;
   }
   p = 1;
   while(p < 121)
   {
      i = 1;
      while(i < 21)
      {
         z = 1;
         while(z < 91)
         {
            sanji[p][i][z] = sebi.data.sebuyou1[p + 3][i][z];
            z++;
         }
         i++;
      }
      p++;
   }
   if(sebi.data.rito1 == 1)
   {
      if(kihon[2] > 77 && kihon[2] < 91)
      {
         kihon[12]++;
         sebi.data.sebuyou1[2][31][12] = kihon[12];
      }
      else
      {
         kihon[13]++;
         if(kihon[9] == 0)
         {
            if(kihon[13] > 2)
            {
               if(kihon[6] < 17)
               {
                  tuika[1][kihon[6]] -= (kihon[13] - 2) * 10;
               }
            }
         }
         sebi.data.sebuyou1[2][31][13] = kihon[13];
         sebi.data.sebuyou1[2][1][kihon[6]] = tuika[1][kihon[6]];
      }
      sebi.data.rito1 = 0;
   }
}
else if(tuduki == 2)
{
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         buin[i][p] = sebi.data.sebuyou2[1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuika[i][p] = sebi.data.sebuyou2[2][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuitui[i][p] = sebi.data.sebuyou2[3][i][p];
         p++;
      }
      i++;
   }
   p = 1;
   while(p < 301)
   {
      kihon[p] = sebi.data.sebuyou2[2][31][p];
      p++;
   }
   p = 1;
   while(p < 121)
   {
      i = 1;
      while(i < 21)
      {
         z = 1;
         while(z < 91)
         {
            sanji[p][i][z] = sebi.data.sebuyou2[p + 3][i][z];
            z++;
         }
         i++;
      }
      p++;
   }
   if(sebi.data.rito2 == 1)
   {
      if(kihon[2] > 77 && kihon[2] < 91)
      {
         kihon[12]++;
         sebi.data.sebuyou2[2][31][12] = kihon[12];
      }
      else
      {
         kihon[13]++;
         if(kihon[9] == 0)
         {
            if(kihon[13] > 2)
            {
               if(kihon[6] < 17)
               {
                  tuika[1][kihon[6]] -= (kihon[13] - 2) * 10;
               }
            }
         }
         sebi.data.sebuyou2[2][31][13] = kihon[13];
         sebi.data.sebuyou2[2][1][kihon[6]] = tuika[1][kihon[6]];
      }
      sebi.data.rito2 = 0;
   }
}
else
{
   i = 1;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         buin[i][p] = sebi.data.sebuyou3[1][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuika[i][p] = sebi.data.sebuyou3[2][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 31)
   {
      p = 1;
      while(p < 101)
      {
         tuitui[i][p] = sebi.data.sebuyou3[3][i][p];
         p++;
      }
      i++;
   }
   p = 1;
   while(p < 301)
   {
      kihon[p] = sebi.data.sebuyou3[2][31][p];
      p++;
   }
   p = 1;
   while(p < 121)
   {
      i = 1;
      while(i < 21)
      {
         z = 1;
         while(z < 91)
         {
            sanji[p][i][z] = sebi.data.sebuyou3[p + 3][i][z];
            z++;
         }
         i++;
      }
      p++;
   }
   if(sebi.data.rito3 == 1)
   {
      if(kihon[2] > 77 && kihon[2] < 91)
      {
         kihon[12]++;
         sebi.data.sebuyou3[2][31][12] = kihon[12];
      }
      else
      {
         kihon[13]++;
         if(kihon[9] == 0)
         {
            if(kihon[13] > 2)
            {
               if(kihon[6] < 17)
               {
                  tuika[1][kihon[6]] -= (kihon[13] - 2) * 10;
               }
            }
         }
         sebi.data.sebuyou3[2][31][13] = kihon[13];
         sebi.data.sebuyou3[2][1][kihon[6]] = tuika[1][kihon[6]];
      }
      sebi.data.rito3 = 0;
   }
}
daikijo[36][0] = kihon[5];
this.gotoAndPlay("練習前");

//===== frame_40/DoAction.as
rentuku();

//===== frame_45/DoAction.as
if(kihon[2] == 366)
{
   kihon[2] = 1;
   kihon[1]++;
}
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
kihon[31] = kihon[6];
surotto = "スロット" + tuduki;
ritorai = "リトライ" + kihon[13];
rumas = "rito" + tuduki;
if(sebi.data[rumas] == 0)
{
   zumi = "済";
}
else
{
   zumi = "";
}
rotehen = kihon[25] + "番　" + menurot[kihon[25 + kihon[25]]];
hiddu = hidukeire(kihon[2]);
tyouseiire();
if(kihon[2] < 92)
{
   i = 29;
   while(i < 40)
   {
      if(nittei[i] < kihon[2])
      {
         nite = i;
      }
      i++;
   }
}
else if(kihon[2] < 106)
{
   kihon[140] = 1;
   nite = 0;
}
else
{
   i = 1;
   while(i < 29)
   {
      if(nittei[i] < kihon[2])
      {
         nite = i;
      }
      i++;
   }
}
rendasi();
if(kihon[2] == nittei[nite + 1])
{
   if(taitai[nite + 1] < 17)
   {
      if(kihon[100 + nite + 1] < 7)
      {
         kukamo = taitai[nite + 1];
         kukaan = ekikuka[taitai[nite + 1]];
         ekitobi();
      }
   }
   else if(taitai[nite + 1] < 50)
   {
      if(kihon[100 + nite + 1] < 7)
      {
         ekitobi2();
      }
   }
   else if(taitai[nite + 1] == 60)
   {
      if(kihon[140] == 1)
      {
         renkesi();
         this.gotoAndPlay("スカ前");
      }
   }
   else if(kihon[100 + nite + 1] == 1)
   {
      kihon[100 + nite + 1] = 4;
      renkesi();
      this.gotoAndPlay("記録会前");
   }
   else
   {
      kihon[100 + nite + 1] = 5;
   }
}
trace([buin[19][21],buin[19][22]]);

//===== frame_46/DoAction.as
this.stop();

//===== frame_47/DoAction.as
renkesi();
this._parent.gotoAndStop("タイトル");
this.gotoAndStop("タイトル下");

//===== frame_51/DoAction.as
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

//===== frame_52/DoAction.as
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

//===== frame_55/DoAction.as
kouka1 = daikijo[otita1][0];
kouka2 = daikijo[otita2][0];
kouka3 = daikijo[otita3][0];
kouka4 = daikijo[otita4][0];
this.stop();

//===== frame_60/DoAction.as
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

//===== frame_61/DoAction.as
this.stop();

//===== frame_65/DoAction.as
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

//===== frame_66/DoAction.as
sekokesi();
this.ton = [];
i = 1;
while(i < 10)
{
   if(nyubu[i][0] == 1)
   {
      ton[i] = i;
   }
   else
   {
      ton[i] = 100;
   }
   i++;
}
ton.sort(Array.NUMERIC);
if(saisyoda == 1)
{
   i = 13;
   while(i < 19)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 13;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 20;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else if(saisyoda == 5)
{
   i = 1;
   while(i < 7)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 1;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 6;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else if(saisyoda == 6)
{
   i = 7;
   while(i < 13)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 7;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 7;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else if(saisyoda == 7)
{
   i = 13;
   while(i < 19)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 13;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 8;
   kihon[1]++;
   this.gotoAndStop("スカウト３");
}
else
{
   i = 19;
   while(i < 25)
   {
      p = 1;
      while(p < 501)
      {
         n = i - 19;
         buin[i][p] = nyubu[ton[n]][p];
         p++;
      }
      i++;
   }
   saisyoda = 20;
   this.gotoAndPlay("スカウト４");
}

//===== frame_70/DoAction.as
if(sebi.data.sebuyou1[2][2][1] == undefined)
{
   kometo1 = "　　NO DATA";
   komeo1 = "";
   komeo11 = "";
}
else
{
   kometo1 = sebi.data.sebuyou1[2][31][5];
   if(sebi.data.sebuyou1[2][31][1] < 10)
   {
      komeo1 = "0" + sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   else
   {
      komeo1 = sebi.data.sebuyou1[2][31][1] + "年 ";
   }
   komeo11 = hidukeire(sebi.data.sebuyou1[2][31][2]);
}
if(sebi.data.sebuyou2[2][2][1] == undefined)
{
   kometo2 = "　　NO DATA";
   komeo2 = "";
   komeo12 = "";
}
else
{
   kometo2 = sebi.data.sebuyou2[2][31][5];
   if(sebi.data.sebuyou2[2][31][1] < 10)
   {
      komeo2 = "0" + sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   else
   {
      komeo2 = sebi.data.sebuyou2[2][31][1] + "年 ";
   }
   komeo12 = hidukeire(sebi.data.sebuyou2[2][31][2]);
}
if(sebi.data.sebuyou3[2][2][1] == undefined)
{
   kometo3 = "　　NO DATA";
   komeo3 = "";
   komeo13 = "";
}
else
{
   kometo3 = sebi.data.sebuyou3[2][31][5];
   if(sebi.data.sebuyou3[2][31][1] < 10)
   {
      komeo3 = "0" + sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   else
   {
      komeo3 = sebi.data.sebuyou3[2][31][1] + "年 ";
   }
   komeo13 = hidukeire(sebi.data.sebuyou3[2][31][2]);
}
gensu = "現在のスロット　" + tuduki;

//===== frame_71/DoAction.as
this.stop();

//===== frame_72/DoAction.as
nite = 0;
rentuku();
this.gotoAndPlay("練習");

//===== frame_73/DoAction.as
i = 19;
while(i < 25)
{
   buin[i][1] = kouhoname[Math.floor(Math.random() * 400) + 1];
   buin[i][2] = irename[Math.floor(Math.random() * 200) + 1];
   buin[i][3] = Math.floor(Math.random() * 365) + 1;
   buin[i][4] = Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + Math.floor(Math.random() * 10) + 157;
   buin[i][5] = Math.floor((Math.random() * 3 + 18) * buin[i][4] * buin[i][4] / 10000);
   buin[i][6] = Math.floor(Math.random() * 47) + 1;
   if(kihon[1] < 12)
   {
      buin[i][11] = Math.floor(Math.random() * 200) + kihon[1] * 20 - 40;
      buin[i][12] = Math.floor(Math.random() * 200) + kihon[1] * 20 - 40;
      buin[i][13] = Math.floor(Math.random() * 200) + kihon[1] * 20 - 40;
   }
   else
   {
      buin[i][11] = Math.floor(Math.random() * 200) + 200;
      buin[i][12] = Math.floor(Math.random() * 200) + 200;
      buin[i][13] = Math.floor(Math.random() * 200) + 200;
   }
   buin[i][14] = buin[i][11] + Math.floor(Math.random() * 100);
   buin[i][15] = buin[i][12] + Math.floor(Math.random() * 100);
   buin[i][16] = buin[i][13] + Math.floor(Math.random() * 100);
   buin[i][18] = Math.floor(Math.random() * 100) + 20;
   buin[i][19] = 0;
   buin[i][20] = 1;
   buin[i][21] = 0;
   buin[i][22] = Math.floor(Math.random() * 50) - 15;
   buin[i][23] = 0;
   buin[i][24] = Math.floor(Math.random() * 5);
   buin[i][26] = Math.floor(Math.random() * 4);
   switch(buin[i][26])
   {
      case 0:
         buin[i][25] = Math.floor(Math.random() * 4) + 1;
         break;
      case 1:
         buin[i][25] = Math.floor(Math.random() * 4);
         break;
      case 2:
         buin[i][25] = Math.floor(Math.random() * 3);
         break;
      case 3:
         buin[i][25] = Math.floor(Math.random() * 2);
   }
   buin[i][25] += 0.5;
   buin[i][26] += 0.5;
   buin[i][28] = 1;
   buin[i][29] = 1;
   buin[i][30] = 1;
   buin[i][31] = 0;
   buin[i][32] = 0;
   buin[i][33] = 599999;
   buin[i][34] = 599999;
   buin[i][35] = 599999;
   buin[i][36] = 35999;
   p = 41;
   while(p < 45)
   {
      buin[i][p] = 21;
      p++;
   }
   p = 51;
   while(p < 101)
   {
      buin[i][p] = 0;
      p++;
   }
   p = 1;
   while(p < 101)
   {
      buin[i][p * 4 + 97] = 0;
      p++;
   }
   i++;
}
nite = 0;
rentuku();
this.gotoAndPlay("練習");

//===== frame_75/DoAction.as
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

//===== frame_76/DoAction.as
this.stop();

//===== frame_80/DoAction.as
renkesi();
sekokesi();
trace([buin[irekata][11],buin[irekata][12],buin[irekata][13],buin[irekata][14],buin[irekata][15],buin[irekata][16]]);
mado1 = Math.floor((24 - irekata) / 6) + 1 + "年";
mado2 = buin[irekata][1];
mado3 = buin[irekata][2];
sincho = buin[irekata][4] + "cm";
taiju = buin[irekata][5] + "kg";
syusiin = deken[buin[irekata][6]] + "出身";
tanjou = hidukeire(buin[irekata][3]) + "生まれ";
param1 = hyoka[7 - Math.floor((buin[irekata][11] - 231) / 60)];
param2 = hyoka[7 - Math.floor((buin[irekata][12] - 231) / 60)];
param3 = hyoka[7 - Math.floor((buin[irekata][13] - 231) / 60)];
besu1 = trackire(buin[irekata][33]);
besu2 = trackire(buin[irekata][34]);
besu3 = trackire(buin[irekata][35]);
besu4 = roadire(buin[irekata][36]);
besu5 = hiduke2(buin[irekata][37]);
besu6 = hiduke2(buin[irekata][38]);
besu7 = hiduke2(buin[irekata][39]);
besu8 = hiduke2(buin[irekata][40]);
mado5 = buin[irekata][24];
mado6 = Math.floor(buin[irekata][25]);
mado7 = Math.floor(buin[irekata][26]);
mado21 = buin[irekata][51];
mado22 = kiroire(buin[irekata][52]);
mado23 = buin[irekata][53];
mado24 = buin[irekata][54];
mado71 = sijimoji[buin[irekata][31]];
if(buin[irekata][51] > 0)
{
   mado25 = koukenire(Math.floor(buin[irekata][53] / buin[irekata][52] * 100) / 100);
}
else
{
   mado25 = "---";
}
if(irekata > 1)
{
   mado11 = buin[irekata - 1][1];
   mado12 = buin[irekata - 1][2];
}
else
{
   mado11 = buin[24][1];
   mado12 = buin[24][2];
}
if(irekata < 24)
{
   mado13 = buin[irekata + 1][1];
   mado14 = buin[irekata + 1][2];
}
else
{
   mado13 = buin[1][1];
   mado14 = buin[1][2];
}

//===== frame_81/DoAction.as
this.stop();

//===== frame_85/DoAction.as
i = 1;
while(i < 101)
{
   if(irame == 1)
   {
      this.kojikiclip.attachMovie("kirokko","kiroko" + i,6000 + i);
   }
   mest = "kiroko" + i;
   this.kojikiclip[mest]._x = 20;
   this.kojikiclip[mest]._y = i * 25 + 40;
   this.kojikiclip[mest].gotoAndStop("個人履歴");
   this.kojikiclip[mest].krk1 = "";
   this.kojikiclip[mest].krk2 = "";
   this.kojikiclip[mest].krk3 = "";
   this.kojikiclip[mest].krk4 = "";
   this.kojikiclip[mest].krk5 = "";
   if(buin[irekata][i * 4 + 97] > 0)
   {
      this.kojikiclip[mest].krk1 = hiduke2(buin[irekata][i * 4 + 97]);
      switch(buin[irekata][i * 4 + 99])
      {
         case 201:
            this.kojikiclip[mest].krk2 = "記録会　1500m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 202:
            this.kojikiclip[mest].krk2 = "記録会　5000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 203:
            this.kojikiclip[mest].krk2 = "記録会　10000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 204:
            this.kojikiclip[mest].krk2 = "記録会　ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            if(buin[irekata][i * 4 + 100] == 1)
            {
               this.kojikiclip[mest].krk4 = "自己新";
            }
            break;
         case 211:
            this.kojikiclip[mest].krk2 = "インカレ１部1500m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 215:
            this.kojikiclip[mest].krk2 = "インカレ２部1500m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 212:
            this.kojikiclip[mest].krk2 = "インカレ１部5000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 216:
            this.kojikiclip[mest].krk2 = "インカレ２部5000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 213:
            this.kojikiclip[mest].krk2 = "インカレ１部10000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 217:
            this.kojikiclip[mest].krk2 = "インカレ２部10000m";
            this.kojikiclip[mest].krk3 = trackire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 214:
            this.kojikiclip[mest].krk2 = "インカレ１部ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 218:
            this.kojikiclip[mest].krk2 = "インカレ２部ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 219:
            this.kojikiclip[mest].krk2 = "クロカン";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         case 220:
            this.kojikiclip[mest].krk2 = "ハーフ";
            this.kojikiclip[mest].krk3 = roadire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = buin[irekata][i * 4 + 100] + "位";
            break;
         default:
            this.kojikiclip[mest].krk2 = ekinama[Math.floor(buin[irekata][i * 4 + 99] / 10) + 1] + "駅伝";
            this.kojikiclip[mest].krk3 = ekidenire(buin[irekata][i * 4 + 98]);
            this.kojikiclip[mest].krk4 = "区間" + buin[irekata][i * 4 + 100] + "位";
            this.kojikiclip[mest].krk5 = buin[irekata][i * 4 + 99] % 10 + "区";
            if(buin[irekata][i * 4 + 99] == 110)
            {
               this.kojikiclip[mest].krk2 = ekinama[11] + "駅伝";
               this.kojikiclip[mest].krk5 = "10区";
            }
      }
   }
   i++;
}
irame = 0;
mado1 = Math.floor((24 - irekata) / 6) + 1 + "年";
mado2 = buin[irekata][1];
mado3 = buin[irekata][2];
if(irekata > 1)
{
   mado11 = buin[irekata - 1][1];
   mado12 = buin[irekata - 1][2];
}
else
{
   mado11 = buin[24][1];
   mado12 = buin[24][2];
}
if(irekata < 24)
{
   mado13 = buin[irekata + 1][1];
   mado14 = buin[irekata + 1][2];
}
else
{
   mado13 = buin[1][1];
   mado14 = buin[1][2];
}

//===== frame_86/DoAction.as
this.stop();

//===== frame_95/DoAction.as
rentugi = [];
karitime = [];
imabest = [];
derenai = [];
i = 1;
while(i < 25)
{
   derenai[i] = 0;
   imabest[i] = 0;
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].etto = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 300 + 40;
   this[mest]._y = (i - 1) % 12 * 31 + 85;
   this[mest].gotoAndStop("記録選び");
   this[mest].krk2 = buin[i][kihon[4]];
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
   this[mest].krk5.text = "出場";
   this[mest].krk5.textColor = 0;
   if(kihon[14] == 1)
   {
      if(buin[i][18] > 119)
      {
         derenai[i] = 1;
         this[mest].krk5.text = "欠場";
         this[mest].krk5.textColor = 16711680;
      }
   }
   buin[i][32] = buin[i][31];
   this[mest].krk11 = sijimoji[buin[i][32]];
   karikega = Math.floor(buin[i][18] / 30);
   this[mest].krk8.text = kegaaru[karikega];
   this[mest].krk8.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk9 = "";
   }
   else
   {
      this[mest].krk9 = buin[i][19];
   }
   marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
   i++;
}
switch(taitai[nite + 1])
{
   case 101:
      takiai = "記録会　　　1500m";
      break;
   case 102:
      takiai = "記録会　　　5000m";
      break;
   case 103:
      takiai = "記録会　　　10000m";
      break;
   case 104:
      takiai = "記録会　　　ハーフ";
}
sitei1 = sijimoji[0];
sitei2 = sijimoji[1];
sitei3 = sijimoji[2];
sitei4 = sijimoji[3];

//===== frame_96/DoAction.as
this.stop();

//===== frame_100/DoAction.as
i = 1;
while(i < 25)
{
   mest = "kiroko" + i;
   this[mest].gotoAndStop("記録会");
   this[mest]._y -= 30;
   if(derenai[i] == 1)
   {
      this[mest].krk3 = "---";
      karitime[i] = 599999;
   }
   else
   {
      if(buin[i][21] > 20)
      {
         karihiro = (buin[i][21] - 20) * 2;
      }
      else
      {
         karihiro = 0;
      }
      karisupi = buin[i][11] - karihiro;
      karisuta = buin[i][12] - karihiro;
      karisesi = buin[i][13] - karihiro;
      switch(taitai[nite + 1])
      {
         case 101:
            takiai = "記録会　　　1500m";
            berus2 = Math.floor(21250 + (500 - karisesi) * 1 + (500 - karisuta) * 1.5 + (500 - karisupi) * 5);
            if(buin[i][11] > 300)
            {
               berus2 += Math.floor(buin[i][11] - 300) * 2;
            }
            kariben = [i];
            imaakyo = 1.5;
            imareki = 21;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = trackire(karitime[i]);
            break;
         case 102:
            takiai = "記録会　　　5000m";
            berus2 = Math.floor(78000 + (500 - karisesi) * 6 + (500 - karisuta) * 7 + (500 - karisupi) * 14);
            kariben = [i];
            imaakyo = 5;
            imareki = 22;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = trackire(karitime[i]);
            break;
         case 103:
            takiai = "記録会　　　10000m";
            berus2 = Math.floor(162000 + (500 - karisesi) * 20 + (500 - karisuta) * 20 + (500 - karisupi) * 20);
            kariben = [i];
            imaakyo = 10;
            imareki = 23;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = trackire(karitime[i]);
            break;
         case 104:
            takiai = "記録会　　　ハーフ";
            berus2 = Math.floor(3580 + (500 - karisesi) * 0.5 + (500 - karisuta) * 0.45 + (500 - karisupi) * 0.3);
            kariben = [i];
            imaakyo = 21.1;
            imareki = 24;
            sijiire();
            karitime[i] = berus3;
            this[mest].krk3 = roadire(karitime[i]);
      }
      this[mest].krk4 = "";
      if(karitime[i] < buin[i][taitai[nite + 1] - 68])
      {
         buin[i][taitai[nite + 1] - 68] = karitime[i];
         buin[i][taitai[nite + 1] - 64] = kihon[1] * 1000 + kihon[2];
         this[mest].krk4 = "◎";
         buin[i][22] -= 3;
         imabest[i] = 1;
         rekidaiire();
      }
      p = 100;
      while(p > 1)
      {
         buin[i][p * 4 + 97] = buin[i][p * 4 + 93];
         buin[i][p * 4 + 98] = buin[i][p * 4 + 94];
         buin[i][p * 4 + 99] = buin[i][p * 4 + 95];
         buin[i][p * 4 + 100] = buin[i][p * 4 + 96];
         p--;
      }
      buin[i][101] = kihon[1] * 1000 + kihon[2];
      buin[i][102] = karitime[i];
      buin[i][103] = taitai[nite + 1] + 100;
      buin[i][104] = imabest[i];
   }
   if(nite + 1 < 14)
   {
      sanji[19][nite + 1][i] = karitime[i];
      sanji[19][nite + 1][i + 24] = buin[i][1];
      sanji[19][nite + 1][i + 48] = buin[i][2];
   }
   else if(nite + 1 < 22)
   {
      sanji[19][nite - 5][i] = karitime[i];
      sanji[19][nite - 5][i + 24] = buin[i][1];
      sanji[19][nite - 5][i + 48] = buin[i][2];
   }
   else if(nite + 1 < 29)
   {
      sanji[19][nite - 10][i] = karitime[i];
      sanji[19][nite - 10][i + 24] = buin[i][1];
      sanji[19][nite - 10][i + 48] = buin[i][2];
   }
   else if(nite + 1 == 31)
   {
      sanji[19][18][i] = karitime[i];
      sanji[19][18][i + 24] = buin[i][1];
      sanji[19][18][i + 48] = buin[i][2];
   }
   else
   {
      sanji[19][19][i] = karitime[i];
      sanji[19][19][i + 24] = buin[i][1];
      sanji[19][19][i + 48] = buin[i][2];
   }
   i++;
}
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
hiddu = hidukeire(kihon[2]);

//===== frame_101/DoAction.as
this.stop();

//===== frame_105/DoAction.as
sub = [];
seizon = [];
eins = [];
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
   mest = "kiroko" + i;
   p = 1;
   while(p < 25)
   {
      if(seizon[p] == 1)
      {
         if(karitime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = karitime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   this[mest].krk2 = buin[eins[i]][kihon[4]];
   if(eins[i] < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(eins[i] < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(eins[i] < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   if(derenai[eins[i]] == 1)
   {
      this[mest].krk3 = "---";
      this[mest].krk4 = "";
   }
   else
   {
      if(imabest[eins[i]] == 1)
      {
         this[mest].krk4 = "◎";
      }
      else
      {
         this[mest].krk4 = "";
      }
      if(taitai[nite + 1] == 104)
      {
         this[mest].krk3 = roadire(karitime[eins[i]]);
      }
      else
      {
         this[mest].krk3 = trackire(karitime[eins[i]]);
      }
   }
   i++;
}

//===== frame_106/DoAction.as
this.stop();

//===== frame_110/DoAction.as
i = 1;
while(i < 25)
{
   mest = "kiroko" + i;
   if(derenai[i] == 1)
   {
      this[mest].krk3 = "---";
      this[mest].krk4 = "";
   }
   else
   {
      if(imabest[i] == 1)
      {
         this[mest].krk4 = "◎";
      }
      else
      {
         this[mest].krk4 = "";
      }
      if(taitai[nite + 1] == 104)
      {
         this[mest].krk3 = roadire(karitime[i]);
      }
      else
      {
         this[mest].krk3 = trackire(karitime[i]);
      }
   }
   this[mest].krk2 = buin[i][kihon[4]];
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
   i++;
}

//===== frame_111/DoAction.as
this.stop();

//===== frame_115/DoAction.as
kukan = [];
hag = [];
imanin = 0;
i = 1;
while(i < 25)
{
   kukan[i] = 0;
   i++;
}
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,6100 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("クロ選び");
   this[mest].kahen.text = "不参加";
   this[mest].kahen.textColor = 16711680;
   this[mest].kariku = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 320 + 10;
   this[mest]._y = (i - 1) % 12 * 31 + 90;
   this[mest].krk2 = buin[i][kihon[4]];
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
   karikega = Math.floor(buin[i][18] / 30);
   this[mest].krk6.text = kegaaru[karikega];
   this[mest].krk6.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk7 = "";
   }
   else
   {
      this[mest].krk7 = buin[i][19];
   }
   marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
   i++;
}
yosenkai = "参加する部員を５人選んでください";
if(nite + 1 == 32)
{
   ekina = "クロカン";
}
else
{
   ekina = "ハーフ";
}
nokori = "";
this.yosenok.gotoAndStop("だめ");
imanank = "あと5人";
maedasi = kihon[19];

//===== frame_116/DoAction.as
i = 1;
while(i < 25)
{
   tekf1 = "";
   tekf2 = "";
   mest = "kiroko" + i;
   switch(maedasi)
   {
      case 1:
         this[mest].krk3.text = trackire(buin[i][33]);
         break;
      case 2:
         this[mest].krk3.text = trackire(buin[i][34]);
         break;
      case 3:
         this[mest].krk3.text = trackire(buin[i][35]);
         break;
      case 4:
         this[mest].krk3.text = roadire(buin[i][36]);
         break;
      case 5:
         this[mest].krk3.text = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
         break;
      case 6:
         tekf1 = new TextFormat();
         tekf1.color = 16711680;
         this[mest].krk3.text = buin[i][24] + " / " + Math.floor(buin[i][25]) + " / " + Math.floor(buin[i][26]);
         this[mest].krk3.setTextFormat(3,6,tekf1);
         tekf2 = new TextFormat();
         tekf2.color = 255;
         this[mest].krk3.setTextFormat(7,10,tekf2);
   }
   i++;
}

//===== frame_117/DoAction.as
this.stop();

//===== frame_120/DoAction.as
i = 1;
while(i < 6)
{
   this.attachMovie("kirokko","kiroko" + i,6400 + i);
   mest = "kiroko" + i;
   this[mest]._x = 20;
   this[mest]._y = i * 35 + 120;
   if(nite + 1 == 32)
   {
      this[mest].gotoAndStop("駅伝区別");
   }
   else
   {
      this[mest].gotoAndStop("イン区別");
   }
   i++;
}
i = 1;
p = 1;
while(p < 25)
{
   if(kukan[p] == 1)
   {
      hag[i] = p;
      this[mest].etto = hag[i];
      mest = "kiroko" + i;
      i++;
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      if(nite + 1 == 32)
      {
         this[mest].krk2 = "クロカン";
         this[mest].krk3 = "[ 8.0km";
         this[mest].krk4 = "上り6";
         this[mest].krk5 = "下り6";
         this[mest].krk6 = "]";
      }
      else
      {
         this[mest].krk2 = "ハーフ";
         this[mest].krk3 = "";
         this[mest].krk4 = "";
         this[mest].krk5 = "";
         this[mest].krk6 = "";
      }
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
   }
   p++;
}
sitei1 = sijimoji[0];
sitei2 = sijimoji[1];
sitei3 = sijimoji[2];
sitei4 = sijimoji[3];

//===== frame_121/DoAction.as
this.stop();

//===== frame_125/DoAction.as
kurotime = [];
ikatime = [];
sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 81)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   karisou[i] = 0;
   if(nite + 1 == 32)
   {
      if(Math.random() < 0.2)
      {
         kurotime[i] = 1380 + Math.floor((i - 1) / 5) * 3 + (i - 1) % 5 * 30 + Math.floor(Math.random() * 100);
      }
      else
      {
         kurotime[i] = 1440 + Math.floor((i - 1) / 5) * 2 + (i - 1) % 5 * 18 + Math.floor(Math.random() * 50);
      }
   }
   else
   {
      kurotime[i] = 3590 + Math.floor((i - 1) / 5) * 9 + (i - 1) % 5 * 40 + Math.floor(Math.random() * 120);
   }
   i++;
}
if(kihon[6] < 17)
{
   i = 1;
   while(i < 6)
   {
      if(buin[hag[i]][21] > 20)
      {
         karihiro = (buin[hag[i]][21] - 20) * 2;
      }
      else
      {
         karihiro = 0;
      }
      karisupi = buin[hag[i]][11] - karihiro;
      karisuta = buin[hag[i]][12] - karihiro;
      karisesi = buin[hag[i]][13] - karihiro;
      if(nite + 1 == 32)
      {
         berus = Math.floor(1390 + (500 - karisupi) * 0.2 + (500 - karisuta) * 0.16 + (500 - karisesi) * 0.2);
         berus2 = berus + (6 - Math.floor(buin[hag[i]][25])) * 6 + (6 - Math.floor(buin[hag[i]][26])) * 3;
      }
      else
      {
         berus2 = Math.floor(3590 + (500 - karisupi) * 0.3 + (500 - karisuta) * 0.45 + (500 - karisesi) * 0.5);
      }
      kariben = hag[i];
      if(nite + 1 == 32)
      {
         imaakyo = 12;
      }
      else
      {
         imaakyo = 21.1;
      }
      sijiire();
      kurotime[(kihon[6] - 1) * 5 + i] = berus3;
      i++;
   }
}
i = 1;
while(i < 81)
{
   p = 1;
   while(p < 81)
   {
      if(seizon[p] == 1)
      {
         if(kurotime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = kurotime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 81)
{
   p = 1;
   while(p < 6)
   {
      if(eins[i] == (kihon[6] - 1) * 5 + p)
      {
         if(nite > 32)
         {
            imareki = 24;
            if(kurotime[eins[i]] < buin[hag[p]][36])
            {
               buin[hag[p]][36] = kurotime[eins[i]];
               buin[hag[p]][40] = kihon[1] * 1000 + kihon[2];
               ikatime[eins[i]] = kurotime[eins[i]];
               rekiinka();
            }
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = kurotime[eins[i]];
         if(nite + 1 == 32)
         {
            buin[hag[p]][103] = 219;
            if(i == 1)
            {
               kihon[62]++;
            }
         }
         else
         {
            buin[hag[p]][103] = 220;
            if(i == 1)
            {
               kihon[63]++;
            }
         }
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 81)
{
   if(nite + 1 == 32)
   {
      sanji[21][1][i] = Math.floor((eins[i] - 1) / 5) + 1;
      sanji[21][2][i] = kurotime[eins[i]];
      if(i < 21)
      {
         tuika[1][sanji[21][1][i]] += kuropt[i];
      }
   }
   else
   {
      sanji[21][3][i] = Math.floor((eins[i] - 1) / 5) + 1;
      sanji[21][4][i] = kurotime[eins[i]];
      if(i < 21)
      {
         tuika[1][sanji[21][3][i]] += kuropt[i];
      }
   }
   i++;
}
if(kihon[6] < 17)
{
   i = 1;
   while(i < 81)
   {
      this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
      mest = "ekiko" + i;
      this.kukanclip[mest]._x = 0;
      this.kukanclip[mest]._y = i * 30 + 120;
      this.kukanclip[mest].gotoAndStop(4);
      i++;
   }
   nextFrame();
}
else
{
   rentuku();
   this.gotoAndPlay("練習");
}

//===== frame_126/DoAction.as
i = 1;
while(i < 81)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(nite + 1 == 32)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][1][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[21][2][i]);
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][3][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[21][4][i]);
   }
   if(i < 21)
   {
      this.kukanclip[mest].kohi5 = "+" + kuropt[i] + "pt";
   }
   else
   {
      this.kukanclip[mest].kohi5 = "";
   }
   i++;
}
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
hiddu = hidukeire(kihon[2]);
if(nite + 1 == 32)
{
   ekina = "クロカン";
}
else
{
   ekina = "ハーフ";
}

//===== frame_127/DoAction.as
this.stop();

//===== frame_130/DoAction.as
kukan = [];
hag = [];
jiku = [];
i = 1;
while(i < 25)
{
   kukan[i] = 0;
   i++;
}
i = 1;
while(i < 13)
{
   jiku[i] = 0;
   i++;
}
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,6100 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("イカ選び");
   this[mest].kahen.text = "不参加";
   this[mest].kahen.textColor = 16711680;
   this[mest].kariku = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 320 + 10;
   this[mest]._y = (i - 1) % 12 * 31 + 90;
   this[mest].krk2 = buin[i][kihon[4]];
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
   karikega = Math.floor(buin[i][18] / 30);
   this[mest].krk6.text = kegaaru[karikega];
   this[mest].krk6.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk7 = "";
   }
   else
   {
      this[mest].krk7 = buin[i][19];
   }
   marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
   i++;
}
yosenkai = "参加する部員を各種目３人ずつ選んでください";
if(kihon[6] < 17)
{
   ekina = "インカレ　１部";
}
else
{
   ekina = "インカレ　２部";
}
nokori = "";
this.yosenok.gotoAndStop("だめ");
boosa3 = function()
{
   bansr = 0;
   p = 1;
   while(p < 5)
   {
      if(jiku[p] < 3)
      {
         imanoku = p;
         if(imanoku == 1)
         {
            imanank = "1500m?";
         }
         else if(imanoku == 2)
         {
            imanank = "5000m?";
         }
         else if(imanoku == 3)
         {
            imanank = "10000m?";
         }
         else
         {
            imanank = "ハーフ?";
         }
         bansr = 1;
         break;
      }
      p++;
   }
   if(bansr == 0)
   {
      imanank = "";
      imanoku = 0;
   }
   trace(jiku);
};
maedasi = kihon[19];
boosa3();

//===== frame_131/DoAction.as
i = 1;
while(i < 25)
{
   tekf1 = "";
   tekf2 = "";
   mest = "kiroko" + i;
   switch(maedasi)
   {
      case 1:
         this[mest].krk3.text = trackire(buin[i][33]);
         break;
      case 2:
         this[mest].krk3.text = trackire(buin[i][34]);
         break;
      case 3:
         this[mest].krk3.text = trackire(buin[i][35]);
         break;
      case 4:
         this[mest].krk3.text = roadire(buin[i][36]);
         break;
      case 5:
         this[mest].krk3.text = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
         break;
      case 6:
         tekf1 = new TextFormat();
         tekf1.color = 16711680;
         this[mest].krk3.text = buin[i][24] + " / " + Math.floor(buin[i][25]) + " / " + Math.floor(buin[i][26]);
         this[mest].krk3.setTextFormat(3,6,tekf1);
         tekf2 = new TextFormat();
         tekf2.color = 255;
         this[mest].krk3.setTextFormat(7,10,tekf2);
   }
   i++;
}

//===== frame_132/DoAction.as
this.stop();

//===== frame_135/DoAction.as
i = 1;
while(i < 13)
{
   this.attachMovie("kirokko","kiroko" + i,6400 + i);
   mest = "kiroko" + i;
   this[mest]._x = 20;
   this[mest]._y = i * 30 + 30;
   this[mest].gotoAndStop("イン区別");
   trace(kukan[i]);
   i++;
}
deron = 1;
p = 1;
while(p < 25)
{
   if(kukan[p] == 1)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "1500m";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
p = 1;
while(p < 25)
{
   if(kukan[p] == 2)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "5000m";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
p = 1;
while(p < 25)
{
   if(kukan[p] == 3)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "10000m";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
p = 1;
while(p < 25)
{
   if(kukan[p] == 4)
   {
      mest = "kiroko" + deron;
      hag[deron] = p;
      this[mest].etto = hag[deron];
      if(p < 7)
      {
         this[mest].krk1 = "４年";
      }
      else if(p < 13)
      {
         this[mest].krk1 = "３年";
      }
      else if(p < 19)
      {
         this[mest].krk1 = "２年";
      }
      else
      {
         this[mest].krk1 = "１年";
      }
      this[mest].krk2 = "ハーフ";
      this[mest].krk3 = "";
      this[mest].krk4 = "";
      this[mest].krk5 = "";
      this[mest].krk6 = "";
      this[mest].krk7 = buin[p][kihon[4]];
      buin[p][32] = buin[p][31];
      this[mest].krk11 = sijimoji[buin[p][32]];
      karikega = Math.floor(buin[p][18] / 30);
      this[mest].krk8.text = kegaaru[karikega];
      this[mest].krk8.textColor = kegairo[karikega];
      if(karikega < 4)
      {
         this[mest].krk9 = "";
      }
      else
      {
         this[mest].krk9 = buin[p][19];
      }
      marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
      if(marusuk < -51)
      {
         marusuk = -51;
      }
      this[mest].baa.clear();
      this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
      this[mest].baa.moveTo(-61,0);
      this[mest].baa.lineTo(marusuk,0);
      deron++;
   }
   p++;
}
sitei1 = sijimoji[0];
sitei2 = sijimoji[1];
sitei3 = sijimoji[2];
sitei4 = sijimoji[3];

//===== frame_136/DoAction.as
this.stop();

//===== frame_140/DoAction.as
ikatime = [];
sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 21200 + Math.floor((i - 1) / 3) * 50 + (i - 1) % 3 * 600 + Math.floor(Math.random() * 2000);
   }
   else
   {
      ikatime[i] = 22000 + Math.floor((i - 1) / 3) * 20 + (i - 1) % 3 * 450 + Math.floor(Math.random() * 800);
   }
   i++;
}
i = 1;
while(i < 21)
{
   sanji[21][20][i] = 0;
   i++;
}
i = 1;
while(i < 4)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(21250 + (500 - karisesi) * 1 + (500 - karisuta) * 1.5 + (500 - karisupi) * 5);
   if(buin[hag[i]][11] > 300)
   {
      berus2 += Math.floor(buin[hag[i]][11] - 300) * 2;
   }
   kariben = hag[i];
   imaakyo = 1.5;
   imareki = 21;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 7;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 4)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p)
      {
         if(ikatime[eins[i]] < buin[hag[p]][33])
         {
            buin[hag[p]][33] = ikatime[eins[i]];
            buin[hag[p]][37] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 211;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][11][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][12][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 77000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 2700 + Math.floor(Math.random() * 7000);
   }
   else
   {
      ikatime[i] = 80000 + Math.floor((i - 1) / 3) * 100 + (i - 1) % 3 * 1500 + Math.floor(Math.random() * 2000);
   }
   i++;
}
i = 4;
while(i < 7)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(78000 + (500 - karisesi) * 6 + (500 - karisuta) * 7 + (500 - karisupi) * 14);
   kariben = hag[i];
   imaakyo = 5;
   imareki = 22;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 3] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 4;
   while(p < 7)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 3)
      {
         if(ikatime[eins[i]] < buin[hag[p]][34])
         {
            buin[hag[p]][34] = ikatime[eins[i]];
            buin[hag[p]][38] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 212;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][13][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][14][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 161000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 4800 + Math.floor(Math.random() * 10500);
   }
   else
   {
      ikatime[i] = 165000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 1800 + Math.floor(Math.random() * 5000);
   }
   i++;
}
i = 7;
while(i < 10)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(162000 + (500 - karisesi) * 20 + (500 - karisuta) * 20 + (500 - karisupi) * 20);
   kariben = hag[i];
   imaakyo = 10;
   imareki = 23;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 6] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i];
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 7;
   while(p < 10)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 6)
      {
         if(ikatime[eins[i]] < buin[hag[p]][35])
         {
            buin[hag[p]][35] = ikatime[eins[i]];
            buin[hag[p]][39] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 213;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][15][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][16][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 49)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 3570 + Math.floor((i - 1) / 3) * 5 + (i - 1) % 3 * 150 + Math.floor(Math.random() * 200);
   }
   else
   {
      ikatime[i] = 3690 + Math.floor((i - 1) / 3) * 3 + (i - 1) % 3 * 90 + Math.floor(Math.random() * 120);
   }
   i++;
}
i = 10;
while(i < 13)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(3580 + (500 - karisesi) * 0.5 + (500 - karisuta) * 0.45 + (500 - karisupi) * 0.3);
   kariben = hag[i];
   imaakyo = 21.1;
   imareki = 24;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 9] = berus3;
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 40;
   i++;
}
i = 1;
while(i < 49)
{
   p = 1;
   while(p < 49)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 49)
{
   p = 10;
   while(p < 13)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 9)
      {
         if(ikatime[eins[i]] < buin[hag[p]][36])
         {
            buin[hag[p]][36] = ikatime[eins[i]];
            buin[hag[p]][40] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 214;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 49)
{
   sanji[21][17][i] = Math.floor((eins[i] - 1) / 3) + 1;
   sanji[21][18][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 17)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   i++;
}
i = 1;
while(i < 17)
{
   p = 1;
   while(p < 17)
   {
      if(seizon[p] == 1)
      {
         if(sanji[21][20][p] < sub[i])
         {
            eins[i] = p;
            sub[i] = sanji[21][20][p];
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
   sanji[21][19][i] = eins[i];
   sanji[21][20][i] = 210000 - Math.floor(sanji[21][20][i] / 10);
   i++;
}
if(sanji[21][20][kihon[6]] > kihon[61])
{
   kihon[61] = sanji[21][20][kihon[6]];
}
i = 1;
while(i < 17)
{
   tuika[3][i] = sanji[21][19][i];
   i++;
}
i = 1;
while(i < 49)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   i++;
}
ikaima = 1;

//===== frame_141/DoAction.as
i = 1;
while(i < 49)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(ikaima < 5)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][ikaima * 2 + 9][i]]][0];
      this.kukanclip[mest].kohi3 = trackire(sanji[21][ikaima * 2 + 10][i]);
      if(ikaima == 4)
      {
         this.kukanclip[mest].kohi3 = roadire(sanji[21][ikaima * 2 + 10][i]);
      }
   }
   else if(i < 17)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][19][i]]][0];
      this.kukanclip[mest].kohi3 = Math.floor(sanji[21][20][sanji[21][19][i]] / 10);
   }
   else
   {
      this.kukanclip[mest].kohi2 = "---";
      this.kukanclip[mest].kohi3 = "---";
   }
   i++;
}
switch(ikaima)
{
   case 1:
      inkana = "1500m";
      break;
   case 2:
      inkana = "5000m";
      break;
   case 3:
      inkana = "10000m";
      break;
   case 4:
      inkana = "ハーフ";
      break;
   case 5:
      inkana = "総合スコア";
}

//===== frame_142/DoAction.as
this.stop();

//===== frame_145/DoAction.as
ikatime = [];
sub = [];
seizon = [];
eins = [];
i = 1;
while(i < 61)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 21500 + Math.floor((i - 1) / 3) * 20 + (i - 1) % 3 * 600 + Math.floor(Math.random() * 2500);
   }
   else
   {
      ikatime[i] = 22200 + Math.floor((i - 1) / 3) * 60 + (i - 1) % 3 * 600 + Math.floor(Math.random() * 1200);
   }
   i++;
}
i = 1;
while(i < 21)
{
   sanji[21][20][i] = 0;
   i++;
}
i = 1;
while(i < 4)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(21250 + (500 - karisesi) * 1 + (500 - karisuta) * 1.5 + (500 - karisupi) * 5);
   if(buin[hag[i]][11] > 300)
   {
      berus2 += Math.floor(buin[hag[i]][11] - 300) * 2;
   }
   kariben = hag[i];
   imaakyo = 1.5;
   imareki = 21;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 48] = berus3;
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 7;
   i++;
}
i = 1;
while(i < 61)
{
   p = 1;
   while(p < 61)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 61)
{
   p = 1;
   while(p < 4)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 48)
      {
         if(ikatime[eins[i]] < buin[hag[p]][33])
         {
            buin[hag[p]][33] = ikatime[eins[i]];
            buin[hag[p]][37] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 215;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][11][i] = Math.floor((eins[i] - 1) / 3) + 17;
   sanji[21][12][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 61)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 78000 + Math.floor((i - 1) / 3) * 100 + (i - 1) % 3 * 2700 + Math.floor(Math.random() * 9000);
   }
   else
   {
      ikatime[i] = 82000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 1500 + Math.floor(Math.random() * 6000);
   }
   i++;
}
i = 4;
while(i < 7)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(78000 + (500 - karisesi) * 6 + (500 - karisuta) * 7 + (500 - karisupi) * 14);
   kariben = hag[i];
   imaakyo = 5;
   imareki = 22;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 51] = berus3;
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 2;
   i++;
}
i = 1;
while(i < 61)
{
   p = 1;
   while(p < 61)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 61)
{
   p = 4;
   while(p < 7)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 51)
      {
         if(ikatime[eins[i]] < buin[hag[p]][34])
         {
            buin[hag[p]][34] = ikatime[eins[i]];
            buin[hag[p]][38] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 216;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][13][i] = Math.floor((eins[i] - 1) / 3) + 17;
   sanji[21][14][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 61)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 163000 + Math.floor((i - 1) / 3) * 200 + (i - 1) % 3 * 4800 + Math.floor(Math.random() * 15000);
   }
   else
   {
      ikatime[i] = 170000 + Math.floor((i - 1) / 3) * 400 + (i - 1) % 3 * 3000 + Math.floor(Math.random() * 9000);
   }
   i++;
}
i = 7;
while(i < 10)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(162000 + (500 - karisesi) * 20 + (500 - karisuta) * 20 + (500 - karisupi) * 20);
   kariben = hag[i];
   imaakyo = 10;
   imareki = 23;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 54] = berus3;
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i];
   i++;
}
i = 1;
while(i < 61)
{
   p = 1;
   while(p < 61)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 61)
{
   p = 7;
   while(p < 10)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 54)
      {
         if(ikatime[eins[i]] < buin[hag[p]][35])
         {
            buin[hag[p]][35] = ikatime[eins[i]];
            buin[hag[p]][39] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 217;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][15][i] = Math.floor((eins[i] - 1) / 3) + 17;
   sanji[21][16][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 61)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   if(Math.random() < 0.2)
   {
      ikatime[i] = 3610 + Math.floor((i - 1) / 3) * 4 + (i - 1) % 3 * 180 + Math.floor(Math.random() * 300);
   }
   else
   {
      ikatime[i] = 3720 + Math.floor((i - 1) / 3) * 8 + (i - 1) % 3 * 90 + Math.floor(Math.random() * 200);
   }
   i++;
}
i = 10;
while(i < 13)
{
   if(buin[hag[i]][21] > 20)
   {
      karihiro = (buin[hag[i]][21] - 20) * 2;
   }
   else
   {
      karihiro = 0;
   }
   karihiro = karihiro + buin[hag[i]][22] + buin[hag[i]][23];
   karisupi = buin[hag[i]][11] - karihiro;
   karisuta = buin[hag[i]][12] - karihiro;
   karisesi = buin[hag[i]][13] - karihiro;
   berus2 = Math.floor(3580 + (500 - karisesi) * 0.5 + (500 - karisuta) * 0.45 + (500 - karisupi) * 0.3);
   kariben = hag[i];
   imaakyo = 21.1;
   imareki = 24;
   sijiire();
   ikatime[(kihon[6] - 1) * 3 + i - 57] = berus3;
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][20][Math.floor((i + 2) / 3)] = sanji[21][20][Math.floor((i + 2) / 3)] + ikatime[i] * 40;
   i++;
}
i = 1;
while(i < 61)
{
   p = 1;
   while(p < 61)
   {
      if(seizon[p] == 1)
      {
         if(ikatime[p] < sub[i])
         {
            eins[i] = p;
            sub[i] = ikatime[p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 61)
{
   p = 10;
   while(p < 13)
   {
      if(eins[i] == (kihon[6] - 1) * 3 + p - 57)
      {
         if(ikatime[eins[i]] < buin[hag[p]][36])
         {
            buin[hag[p]][36] = ikatime[eins[i]];
            buin[hag[p]][40] = kihon[1] * 1000 + kihon[2];
            rekiinka();
         }
         z = 100;
         while(z > 1)
         {
            buin[hag[p]][z * 4 + 97] = buin[hag[p]][z * 4 + 93];
            buin[hag[p]][z * 4 + 98] = buin[hag[p]][z * 4 + 94];
            buin[hag[p]][z * 4 + 99] = buin[hag[p]][z * 4 + 95];
            buin[hag[p]][z * 4 + 100] = buin[hag[p]][z * 4 + 96];
            z--;
         }
         buin[hag[p]][101] = kihon[1] * 1000 + kihon[2];
         buin[hag[p]][102] = ikatime[eins[i]];
         buin[hag[p]][103] = 218;
         buin[hag[p]][104] = i;
      }
      p++;
   }
   i++;
}
i = 1;
while(i < 61)
{
   sanji[21][17][i] = Math.floor((eins[i] - 1) / 3) + 17;
   sanji[21][18][i] = ikatime[eins[i]];
   i++;
}
i = 1;
while(i < 21)
{
   sub[i] = 20000000;
   seizon[i] = 1;
   eins[i] = 0;
   i++;
}
i = 1;
while(i < 21)
{
   p = 1;
   while(p < 21)
   {
      if(seizon[p] == 1)
      {
         if(sanji[21][20][p] < sub[i])
         {
            eins[i] = p;
            sub[i] = sanji[21][20][p];
         }
      }
      p++;
   }
   seizon[eins[i]] = 2;
   i++;
}
i = 1;
while(i < 21)
{
   sanji[21][19][i] = eins[i] + 16;
   sanji[21][20][i] = 210000 - Math.floor(sanji[21][20][i] / 10);
   i++;
}
if(sanji[21][20][kihon[6] - 16] > kihon[61])
{
   kihon[61] = sanji[21][20][kihon[6] - 16];
}
i = 1;
while(i < 61)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   i++;
}
ikaima = 1;

//===== frame_146/DoAction.as
i = 1;
while(i < 61)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(ikaima < 5)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][ikaima * 2 + 9][i]]][0];
      this.kukanclip[mest].kohi3 = trackire(sanji[21][ikaima * 2 + 10][i]);
      if(ikaima == 4)
      {
         this.kukanclip[mest].kohi3 = roadire(sanji[21][ikaima * 2 + 10][i]);
      }
   }
   else if(i < 21)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[21][19][i]]][0];
      this.kukanclip[mest].kohi3 = Math.floor(sanji[21][20][sanji[21][19][i] - 16] / 10);
   }
   else
   {
      this.kukanclip[mest].kohi2 = "---";
      this.kukanclip[mest].kohi3 = "---";
   }
   i++;
}
switch(ikaima)
{
   case 1:
      inkana = "1500m";
      break;
   case 2:
      inkana = "5000m";
      break;
   case 3:
      inkana = "10000m";
      break;
   case 4:
      inkana = "ハーフ";
      break;
   case 5:
      inkana = "総合スコア";
}

//===== frame_147/DoAction.as
this.stop();

//===== frame_155/DoAction.as
kukan = [];
jiku = [];
hag = [];
i = 1;
while(i < 11)
{
   jiku[i] = 1;
   i++;
}
i = 1;
while(i < 25)
{
   kukan[i] = 0;
   i++;
}
i = 1;
while(i <= kukaan)
{
   jiku[i] = 0;
   i++;
}
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,6100 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("駅伝選び");
   this[mest].kahen.text = "不参加";
   this[mest].kahen.textColor = 16711680;
   this[mest].kariku = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 320 + 10;
   this[mest]._y = (i - 1) % 12 * 31 + 90;
   this[mest].krk2 = buin[i][kihon[4]];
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
   karikega = Math.floor(buin[i][18] / 30);
   this[mest].krk6.text = kegaaru[karikega];
   this[mest].krk6.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk7 = "";
   }
   else
   {
      this[mest].krk7 = buin[i][19];
   }
   this[mest].krk3.text = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
   marusuk = (100 - buin[i][21] - buin[i][23]) / 2 - buin[i][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
   i++;
}
yosenkai = "区間オーダーを決めてください";
ekina = ekinama[kukamo] + "駅伝";
nokori = "全" + kukaan + "区間";
this.yosenok.gotoAndStop("だめ");
boosa = function()
{
   bansr = 0;
   p = 1;
   while(p <= kukaan)
   {
      if(jiku[p] < 1)
      {
         imanoku = p;
         imanank = imanoku + "区？";
         bansr = 1;
         break;
      }
      p++;
   }
   if(bansr == 0)
   {
      imanank = "";
      imanoku = 0;
   }
};
boosa();
maedasi = kihon[19];

//===== frame_156/DoAction.as
i = 1;
while(i < 25)
{
   tekf1 = "";
   tekf2 = "";
   mest = "kiroko" + i;
   switch(maedasi)
   {
      case 1:
         this[mest].krk3.text = trackire(buin[i][33]);
         break;
      case 2:
         this[mest].krk3.text = trackire(buin[i][34]);
         break;
      case 3:
         this[mest].krk3.text = trackire(buin[i][35]);
         break;
      case 4:
         this[mest].krk3.text = roadire(buin[i][36]);
         break;
      case 5:
         this[mest].krk3.text = hyoka[7 - Math.floor((buin[i][11] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][12] - 231) / 60)] + "　" + hyoka[7 - Math.floor((buin[i][13] - 231) / 60)];
         break;
      case 6:
         tekf1 = new TextFormat();
         tekf1.color = 16711680;
         this[mest].krk3.text = buin[i][24] + " / " + Math.floor(buin[i][25]) + " / " + Math.floor(buin[i][26]);
         this[mest].krk3.setTextFormat(3,6,tekf1);
         tekf2 = new TextFormat();
         tekf2.color = 255;
         this[mest].krk3.setTextFormat(7,10,tekf2);
   }
   i++;
}

//===== frame_157/DoAction.as
this.stop();

//===== frame_160/DoAction.as
i = 1;
while(i <= kukaan)
{
   this.attachMovie("kirokko","kiroko" + i,6400 + i);
   mest = "kiroko" + i;
   this[mest]._x = 20;
   this[mest]._y = i * 35 + 40;
   this[mest].gotoAndStop("駅伝区別");
   i++;
}
p = 1;
while(p < 25)
{
   i = 1;
   while(i < 11)
   {
      if(kukan[p] == i)
      {
         mest = "kiroko" + i;
         hag[i] = p;
         this[mest].etto = hag[i];
         if(p < 7)
         {
            this[mest].krk1 = "４年";
         }
         else if(p < 13)
         {
            this[mest].krk1 = "３年";
         }
         else if(p < 19)
         {
            this[mest].krk1 = "２年";
         }
         else
         {
            this[mest].krk1 = "１年";
         }
         this[mest].krk2 = i + "区";
         if(nite + 1 == 38)
         {
            this[mest].krk3 = "[ 12.0km";
            this[mest].krk4 = "上り0";
            this[mest].krk5 = "下り0";
         }
         else
         {
            this[mest].krk3 = "[ " + kiroire(kukajo[(kukamo - 1) * 10 + i][7]);
            this[mest].krk4 = "上り" + kukajo[(kukamo - 1) * 10 + i][4];
            this[mest].krk5 = "下り" + kukajo[(kukamo - 1) * 10 + i][5];
         }
         this[mest].krk6 = "]";
         this[mest].krk7 = buin[p][kihon[4]];
         buin[p][32] = buin[p][31];
         this[mest].krk11 = sijimoji[buin[p][32]];
         karikega = Math.floor(buin[p][18] / 30);
         this[mest].krk8.text = kegaaru[karikega];
         this[mest].krk8.textColor = kegairo[karikega];
         if(karikega < 4)
         {
            this[mest].krk9 = "";
         }
         else
         {
            this[mest].krk9 = buin[p][19];
         }
         marusuk = (100 - buin[p][21] - buin[p][23]) / 2 - buin[p][22] + 5;
         if(marusuk < -51)
         {
            marusuk = -51;
         }
         this[mest].baa.clear();
         this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
         this[mest].baa.moveTo(-61,0);
         this[mest].baa.lineTo(marusuk,0);
      }
      i++;
   }
   p++;
}
sitei1 = sijimoji[0];
sitei2 = sijimoji[1];
sitei3 = sijimoji[2];
sitei4 = sijimoji[3];

//===== frame_161/DoAction.as
this.stop();

//===== frame_164/DoAction.as
karitime = [];
karisou = [];
sub = [];
seizon = [];
eins = [];
if(taitai[nite + 1] < 17)
{
   dres = (kukamo - 1) * 10 + imakuka;
   i = 1;
   while(i < 17)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      karisou[i] = 0;
      if(kihon[6] == i)
      {
         if(buin[hag[imakuka]][21] > 20)
         {
            karihiro = (buin[hag[imakuka]][21] - 20) * 2;
         }
         else
         {
            karihiro = 0;
         }
         karihiro = karihiro + buin[hag[imakuka]][22] + buin[hag[imakuka]][23];
         karisupi = buin[hag[imakuka]][11] - karihiro;
         karisuta = buin[hag[imakuka]][12] - karihiro;
         karisesi = buin[hag[imakuka]][13] - karihiro;
         berus = Math.floor(kukajo[dres][0] + (500 - karisupi) * kukajo[dres][1] + (500 - karisuta) * kukajo[dres][2] + (500 - karisesi) * kukajo[dres][3]);
         berus2 = Math.floor(berus + (6 - Math.floor(buin[hag[imakuka]][25])) * kukajo[dres][4] + (6 - Math.floor(buin[hag[imakuka]][26])) * kukajo[dres][5] * 0.5);
         kariben = hag[imakuka];
         imaakyo = kukajo[dres][7];
         sijiire();
         karitime[kihon[6]] = berus3;
         sanji[kukamo + 1][i][imakuka] = karitime[kihon[6]];
         if(karitime[kihon[6]] < tuitui[kukamo][imakuka + 10])
         {
            tuitui[kukamo][imakuka + 10] = karitime[kihon[6]];
            tuitui[kukamo][imakuka + 20] = kihon[1];
            tuitui[kukamo][imakuka + 30] = buin[hag[imakuka]][1];
            tuitui[kukamo][imakuka + 40] = buin[hag[imakuka]][2];
         }
         sanji[22][kukamo][imakuka] = buin[hag[imakuka]][1];
         sanji[22][kukamo][imakuka + 10] = buin[hag[imakuka]][2];
      }
      else
      {
         karitime[i] = kukajo[dres][0] * ((daikijo[tuika[2][i]][kukajo[dres][6] * 2 - 1] + tuika[4][tuika[2][i]] * 0.3 + (i - 1) * 0.25) * 0.01) + kukajo[dres][0];
         sanji[kukamo + 1][i][imakuka] = Math.floor(Math.random() * 0.02 * daikijo[tuika[2][i]][kukajo[dres][6] * 2] * karitime[i] + karitime[i] * (1 - 0.01 * daikijo[tuika[2][i]][kukajo[dres][6] * 2]));
      }
      p = 1;
      while(p <= imakuka)
      {
         karisou[i] += sanji[kukamo + 1][i][p];
         p++;
      }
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
            if(karisou[tuika[3][p]] < sub[i])
            {
               eins[i] = tuika[3][p];
               sub[i] = karisou[tuika[3][p]];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[kukamo + 1][i][imakuka + 30] = karisou[i];
      sanji[kukamo + 1][i][imakuka + 40] = eins[i];
      sanji[kukamo + 1][eins[i]][imakuka + 50] = i;
      i++;
   }
   i = 1;
   while(i < 17)
   {
      sub[i] = 20000000;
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
            if(sanji[kukamo + 1][tuika[3][p]][imakuka] < sub[i])
            {
               eins[i] = tuika[3][p];
               sub[i] = sanji[kukamo + 1][tuika[3][p]][imakuka];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[kukamo + 1][i][imakuka + 10] = eins[i];
      sanji[kukamo + 1][eins[i]][imakuka + 20] = i;
      i++;
   }
   if(sanji[kukamo + 1][kihon[6]][imakuka + 20] == 1)
   {
      tuitui[kukamo][imakuka + 50]++;
      kihon[58]++;
   }
   gppoiire();
   if(imakuka == kukaan)
   {
      i = 1;
      while(i < 11)
      {
         tuika[1][sanji[kukamo + 1][i][imakuka + 40]] += ekipoi[kukamo][i];
         i++;
      }
      i = 1;
      while(i < 17)
      {
         sanji[1][i][kukamo] = tuika[1][i];
         i++;
      }
      if(kihon[6] < 17)
      {
         tuitui[kukamo][4]++;
         if(sanji[kukamo + 1][kihon[6]][imakuka + 50] == 1)
         {
            tuitui[kukamo][5]++;
            kihon[55]++;
            kihon[57]++;
         }
         if(sanji[kukamo + 1][kihon[6]][imakuka + 50] < tuitui[kukamo][3])
         {
            tuitui[kukamo][3] = sanji[kukamo + 1][kihon[6]][imakuka + 50];
         }
         if(sanji[kukamo + 1][kihon[6]][imakuka + 30] < tuitui[kukamo][1])
         {
            tuitui[kukamo][1] = sanji[kukamo + 1][kihon[6]][imakuka + 30];
            tuitui[kukamo][2] = kihon[1];
         }
         if(sanji[kukamo + 1][kihon[6]][imakuka + 50] <= kihon[31])
         {
            i = 1;
            while(i < 25)
            {
               buin[i][22] -= Math.floor(Math.random() * 8);
               i++;
            }
         }
         else
         {
            i = 1;
            while(i < 25)
            {
               buin[i][22] += Math.floor(Math.random() * 8);
               i++;
            }
         }
      }
   }
   kukanptire();
   imakuka++;
   if(kihon[6] < 17)
   {
      i = 1;
      while(i < 17)
      {
         this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
         mest = "ekiko" + i;
         this.kukanclip[mest]._x = 0;
         this.kukanclip[mest]._y = i * 35 + 40;
         this.kukanclip[mest].gotoAndStop(1);
         if(kihon[6] == i)
         {
            p = 100;
            while(p > 1)
            {
               buin[hag[imakuka - 1]][p * 4 + 97] = buin[hag[imakuka - 1]][p * 4 + 93];
               buin[hag[imakuka - 1]][p * 4 + 98] = buin[hag[imakuka - 1]][p * 4 + 94];
               buin[hag[imakuka - 1]][p * 4 + 99] = buin[hag[imakuka - 1]][p * 4 + 95];
               buin[hag[imakuka - 1]][p * 4 + 100] = buin[hag[imakuka - 1]][p * 4 + 96];
               p--;
            }
            buin[hag[imakuka - 1]][101] = kihon[1] * 1000 + kihon[2];
            buin[hag[imakuka - 1]][102] = karitime[i];
            buin[hag[imakuka - 1]][103] = dres;
            buin[hag[imakuka - 1]][104] = sanji[kukamo + 1][i][imakuka + 19];
            buin[hag[imakuka - 1]][51]++;
            buin[hag[imakuka - 1]][52] += kukajo[dres][7];
            if(karitime[i] < kukajo[dres][8])
            {
               buin[hag[imakuka - 1]][53] += kukajo[dres][8] - karitime[i];
            }
            if(sanji[kukamo + 1][i][imakuka + 19] == 1)
            {
               buin[hag[imakuka - 1]][54]++;
            }
         }
         i++;
      }
      nextFrame();
   }
}
else
{
   i = 1;
   while(i < 21)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      karisou[i] = 0;
      if(kihon[6] == i + 16)
      {
         if(buin[hag[imakuka]][21] > 20)
         {
            karihiro = (buin[hag[imakuka]][21] - 20) * 2;
         }
         else
         {
            karihiro = 0;
         }
         karihiro = karihiro + buin[hag[imakuka]][22] + buin[hag[imakuka]][23];
         karisupi = buin[hag[imakuka]][11] - karihiro;
         karisuta = buin[hag[imakuka]][12] - karihiro;
         karisesi = buin[hag[imakuka]][13] - karihiro;
         berus = Math.floor(1970 + (500 - karisupi) * 0.24 + (500 - karisuta) * 0.25 + (500 - karisesi) * 0.24);
         berus2 = Math.floor(berus);
         kariben = hag[imakuka];
         imaakyo = 12;
         sijiire();
         karitime[kihon[6] - 16] = berus3;
         sanji[20][i][imakuka] = karitime[kihon[6] - 16];
         if(karitime[kihon[6] - 16] < tuitui[kukamo][imakuka + 10])
         {
            tuitui[kukamo][imakuka + 10] = karitime[kihon[6] - 16];
            tuitui[kukamo][imakuka + 20] = kihon[1];
            tuitui[kukamo][imakuka + 30] = buin[hag[imakuka]][1];
            tuitui[kukamo][imakuka + 40] = buin[hag[imakuka]][2];
         }
         sanji[22][kukamo][imakuka] = buin[hag[imakuka]][1];
         sanji[22][kukamo][imakuka + 10] = buin[hag[imakuka]][2];
      }
      else
      {
         karitime[i] = 1970 * ((daikijo[tuika[2][i + 16]][(imakuka + 7) * 2 - 1] + (i + 15) * (0.15 + i * 0.01)) * 0.01) + 1970 + Math.random() * 40;
         sanji[20][i][imakuka] = Math.floor(Math.random() * 0.02 * daikijo[tuika[2][i + 16]][(imakuka + 7) * 2] * karitime[i] + karitime[i] * (1 - 0.01 * daikijo[tuika[2][i + 16]][(imakuka + 7) * 2]));
      }
      p = 1;
      while(p <= imakuka)
      {
         karisou[i] += sanji[20][i][p];
         p++;
      }
      i++;
   }
   i = 1;
   while(i < 21)
   {
      p = 1;
      while(p < 21)
      {
         if(seizon[p] == 1)
         {
            if(karisou[p] < sub[i])
            {
               eins[i] = p;
               sub[i] = karisou[p];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[20][i][imakuka + 30] = karisou[i];
      sanji[20][i][imakuka + 40] = eins[i];
      sanji[20][eins[i]][imakuka + 50] = i;
      i++;
   }
   i = 1;
   while(i < 21)
   {
      sub[i] = 20000000;
      seizon[i] = 1;
      i++;
   }
   i = 1;
   while(i < 21)
   {
      p = 1;
      while(p < 21)
      {
         if(seizon[p] == 1)
         {
            if(sanji[20][p][imakuka] < sub[i])
            {
               eins[i] = p;
               sub[i] = sanji[20][p][imakuka];
            }
         }
         p++;
      }
      seizon[eins[i]] = 2;
      sanji[20][i][imakuka + 10] = eins[i];
      sanji[20][eins[i]][imakuka + 20] = i;
      i++;
   }
   if(sanji[20][kihon[6] - 16][imakuka + 20] == 1)
   {
      tuitui[kukamo][imakuka + 50]++;
   }
   if(imakuka == kukaan)
   {
      i = 1;
      while(i < 21)
      {
         tuika[1][i + 16] = tuika[2][sanji[20][i][imakuka + 40] + 16];
         i++;
      }
      if(kihon[6] > 16)
      {
         tuitui[kukamo][4]++;
         if(sanji[20][kihon[6] - 16][imakuka + 50] == 1)
         {
            tuitui[kukamo][5]++;
         }
         if(sanji[20][kihon[6] - 16][imakuka + 50] < tuitui[kukamo][3])
         {
            tuitui[kukamo][3] = sanji[20][kihon[6] - 16][imakuka + 50];
         }
         if(sanji[20][kihon[6] - 16][imakuka + 30] < tuitui[kukamo][1])
         {
            tuitui[kukamo][1] = sanji[20][kihon[6] - 16][imakuka + 30];
            tuitui[kukamo][2] = kihon[1];
         }
      }
   }
   imakuka++;
   if(kihon[6] > 16)
   {
      i = 1;
      while(i < 21)
      {
         this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
         mest = "ekiko" + i;
         this.kukanclip[mest]._x = 0;
         this.kukanclip[mest]._y = i * 35 + 40;
         this.kukanclip[mest].gotoAndStop(1);
         if(kihon[6] == i + 16)
         {
            p = 100;
            while(p > 1)
            {
               buin[hag[imakuka - 1]][p * 4 + 97] = buin[hag[imakuka - 1]][p * 4 + 93];
               buin[hag[imakuka - 1]][p * 4 + 98] = buin[hag[imakuka - 1]][p * 4 + 94];
               buin[hag[imakuka - 1]][p * 4 + 99] = buin[hag[imakuka - 1]][p * 4 + 95];
               buin[hag[imakuka - 1]][p * 4 + 100] = buin[hag[imakuka - 1]][p * 4 + 96];
               p--;
            }
            buin[hag[imakuka - 1]][101] = kihon[1] * 1000 + kihon[2];
            buin[hag[imakuka - 1]][102] = sanji[20][i][imakuka - 1];
            buin[hag[imakuka - 1]][103] = imakuka + 170;
            buin[hag[imakuka - 1]][104] = sanji[20][i][imakuka + 19];
            buin[hag[imakuka - 1]][51]++;
            buin[hag[imakuka - 1]][52] += 12;
            if(karitime[i] < 2189)
            {
               buin[hag[imakuka - 1]][53] += 2189 - karitime[i];
            }
            if(sanji[20][i][imakuka + 19] == 1)
            {
               buin[hag[imakuka - 1]][54]++;
            }
         }
         i++;
      }
      this.gotoAndStop("追加２");
   }
}

//===== frame_165/DoAction.as
if(nite != 37)
{
   if(kihon[6] > 16)
   {
      if(imakuka > kukaan)
      {
         rentuku();
         this.gotoAndPlay("練習");
      }
      else
      {
         this.gotoAndPlay("総合１");
      }
   }
}
else if(kihon[6] < 17)
{
   if(imakuka > kukaan)
   {
      rentuku();
      this.gotoAndPlay("練習");
   }
   else
   {
      this.gotoAndPlay("総合１");
   }
}
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
hiddu = hidukeire(kihon[2]);
ekina = ekinama[kukamo] + "駅伝";
ekinaku = imakuka - 1 + "区";
kyorih1 = kiroire(kukajo[dres][7]);
mepo = 0;
i = 1;
while(i < imakuka)
{
   mepo += kukajo[kukamo * 10 - 10 + i][7];
   i++;
}
kyorih2 = "計　" + kiroire(mepo);
samin = [];
sasec = [];
i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[kukamo + 1][i][imakuka + 39]]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 29]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[kukamo + 1][sanji[kukamo + 1][1][imakuka + 39]][imakuka + 29] - sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 29]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[kukamo + 1][sanji[kukamo + 1][1][imakuka + 39]][imakuka + 29] - sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 29]) - samin[i] * 60);
      if(sasec[i] < 10)
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + ".0" + sasec[i];
      }
      else
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + "." + sasec[i];
      }
   }
   else
   {
      this.kukanclip[mest].kohi4 = "";
   }
   if(imakuka == 2)
   {
      this.kukanclip[mest].kohi6.text = "";
   }
   else if(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 49] > sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↓";
      this.kukanclip[mest].kohi6.textColor = 255;
   }
   else if(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 49] < sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↑";
      this.kukanclip[mest].kohi6.textColor = 16711680;
   }
   else
   {
      this.kukanclip[mest].kohi6.text = "-";
      this.kukanclip[mest].kohi6.textColor = 16763955;
   }
   i++;
}
if(imakuka - 1 == kukaan)
{
   i = 1;
   while(i < 11)
   {
      mest = "ekiko" + i;
      if(ekipoi[kukamo][i] > 0)
      {
         this.kukanclip[mest].kohi5 = "+" + ekipoi[kukamo][i] + "pt";
      }
      i++;
   }
}
if(kukamo > 6 && kukamo < 11)
{
   eebo2.gotoAndStop("じーぴー");
}
if(kukamo == 11)
{
   if(imakuka > 6)
   {
      eebo2.gotoAndStop("復路");
   }
}
if(imakuka == 6)
{
   if(kukamo == 11)
   {
      this.kukanclip.ekiko1.kohi5 = "+60pt";
      this.kukanclip.ekiko2.kohi5 = "+40pt";
      this.kukanclip.ekiko3.kohi5 = "+30pt";
      this.kukanclip.ekiko4.kohi5 = "+20pt";
      this.kukanclip.ekiko5.kohi5 = "+10pt";
   }
}
mest = "dest";
if(imakuka > kukaan)
{
   this[mest].gotoAndStop("なし");
}
else
{
   this[mest].gotoAndStop("区間の上");
   if(hag[imakuka] < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(hag[imakuka] < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(hag[imakuka] < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   this[mest].tuugi = "次走者";
   this[mest].krk2 = buin[hag[imakuka]][kihon[4]];
   this[mest].krk11 = sijimoji[buin[hag[imakuka]][32]];
   karikega = Math.floor(buin[hag[imakuka]][18] / 30);
   this[mest].krk8.text = kegaaru[karikega];
   this[mest].krk8.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk9 = "";
   }
   else
   {
      this[mest].krk9 = buin[hag[imakuka]][19];
   }
   marusuk = (100 - buin[hag[imakuka]][21] - buin[hag[imakuka]][23]) / 2 - buin[hag[imakuka]][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
}

//===== frame_170/DoAction.as
i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(tuika[2][sanji[kukamo + 1][i][imakuka + 9]] == 36)
   {
      this.kukanclip[mest].kohi2 = buin[hag[imakuka - 1]][kihon[4]];
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[kukamo + 1][i][imakuka + 9]]][0];
   }
   this.kukanclip[mest].kohi3 = ekidenire(sanji[kukamo + 1][sanji[kukamo + 1][i][imakuka + 9]][imakuka - 1]);
   this.kukanclip[mest].kohi4 = "";
   this.kukanclip[mest].kohi5 = "";
   this.kukanclip[mest].kohi6.text = "";
   i++;
}
switch(kukamo)
{
   case 1:
   case 3:
   case 4:
   case 12:
   case 13:
   case 14:
   case 15:
      this.kukanclip.ekiko1.kohi4 = "+5pt　";
      break;
   case 2:
   case 6:
   case 7:
   case 8:
   case 9:
   case 10:
   case 16:
      this.kukanclip.ekiko1.kohi4 = "+7pt　";
      break;
   case 11:
      this.kukanclip.ekiko1.kohi4 = "+10pt　";
      this.kukanclip.ekiko2.kohi4 = "+5pt　";
      this.kukanclip.ekiko3.kohi4 = "+2pt　";
      break;
   case 5:
      this.kukanclip.ekiko1.kohi4 = "+12pt　";
      this.kukanclip.ekiko2.kohi4 = "+9pt　";
      this.kukanclip.ekiko3.kohi4 = "+6pt　";
      this.kukanclip.ekiko4.kohi4 = "+4pt　";
      this.kukanclip.ekiko5.kohi4 = "+2pt　";
}

//===== frame_175/DoAction.as
i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[18][i][kukamo + 10]]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[18][sanji[18][i][kukamo + 10]][kukamo]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[18][sanji[18][1][kukamo + 10]][kukamo] - sanji[18][sanji[18][i][kukamo + 10]][kukamo]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[18][sanji[18][1][kukamo + 10]][kukamo] - sanji[18][sanji[18][i][kukamo + 10]][kukamo]) - samin[i] * 60);
      if(sasec[i] < 10)
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + ".0" + sasec[i];
      }
      else
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + "." + sasec[i];
      }
   }
   else
   {
      this.kukanclip[mest].kohi4 = "";
   }
   this.kukanclip[mest].kohi5 = "";
   this.kukanclip[mest].kohi6.text = "";
   if(imakuka == 8)
   {
      if(kukamo == 10)
      {
         this.kukanclip.ekiko1.kohi5 = "+100pt";
         this.kukanclip.ekiko2.kohi5 = "+60pt";
         this.kukanclip.ekiko3.kohi5 = "+40pt";
         this.kukanclip.ekiko4.kohi5 = "+30pt";
         this.kukanclip.ekiko5.kohi5 = "+20pt";
         this.kukanclip.ekiko6.kohi5 = "+10pt";
      }
   }
   i++;
}

//===== frame_180/DoAction.as
i = 1;
while(i < 17)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[18][i][imakuka + 39]]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[18][sanji[18][i][imakuka + 39]][imakuka + 29]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[18][sanji[18][1][imakuka + 39]][imakuka + 29] - sanji[18][sanji[18][i][imakuka + 39]][imakuka + 29]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[18][sanji[18][1][imakuka + 39]][imakuka + 29] - sanji[18][sanji[18][i][imakuka + 39]][imakuka + 29]) - samin[i] * 60);
      if(sasec[i] < 10)
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + ".0" + sasec[i];
      }
      else
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + "." + sasec[i];
      }
   }
   else
   {
      this.kukanclip[mest].kohi4 = "";
   }
   this.kukanclip[mest].kohi5 = "";
   this.kukanclip[mest].kohi6.text = "";
   i++;
}
if(imakuka == 11)
{
   this.kukanclip.ekiko1.kohi5 = "+60pt";
   this.kukanclip.ekiko2.kohi5 = "+40pt";
   this.kukanclip.ekiko3.kohi5 = "+30pt";
   this.kukanclip.ekiko4.kohi5 = "+20pt";
   this.kukanclip.ekiko5.kohi5 = "+10pt";
}

//===== frame_185/DoAction.as
if(kihon[1] < 10)
{
   yearh = "0" + kihon[1] + "年";
}
else
{
   yearh = kihon[1] + "年";
}
hiddu = hidukeire(kihon[2]);
ekina = ekinama[18] + "駅伝";
ekinaku = imakuka - 1 + "区";
kyorih1 = "12.0km";
mepo = 12 * (imakuka - 1);
kyorih2 = "計　" + kiroire(mepo);
samin = [];
sasec = [];
i = 1;
while(i < 21)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[20][i][imakuka + 39] + 16]][0];
   this.kukanclip[mest].kohi3 = ekidenire(sanji[20][sanji[20][i][imakuka + 39]][imakuka + 29]);
   if(i > 1)
   {
      samin[i] = Math.floor(-1 * (sanji[20][sanji[20][1][imakuka + 39]][imakuka + 29] - sanji[20][sanji[20][i][imakuka + 39]][imakuka + 29]) / 60);
      sasec[i] = Math.floor(-1 * (sanji[20][sanji[20][1][imakuka + 39]][imakuka + 29] - sanji[20][sanji[20][i][imakuka + 39]][imakuka + 29]) - samin[i] * 60);
      if(sasec[i] < 10)
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + ".0" + sasec[i];
      }
      else
      {
         this.kukanclip[mest].kohi4 = "+" + samin[i] + "." + sasec[i];
      }
   }
   else
   {
      this.kukanclip[mest].kohi4 = "";
   }
   if(imakuka == 2)
   {
      this.kukanclip[mest].kohi6.text = "";
   }
   else if(sanji[20][sanji[20][i][imakuka + 39]][imakuka + 49] > sanji[20][sanji[20][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↓";
      this.kukanclip[mest].kohi6.textColor = 255;
   }
   else if(sanji[20][sanji[20][i][imakuka + 39]][imakuka + 49] < sanji[20][sanji[20][i][imakuka + 39]][imakuka + 48])
   {
      this.kukanclip[mest].kohi6.text = "↑";
      this.kukanclip[mest].kohi6.textColor = 16711680;
   }
   else
   {
      this.kukanclip[mest].kohi6.text = "-";
      this.kukanclip[mest].kohi6.textColor = 16763955;
   }
   i++;
}
mest = "dest";
if(imakuka > kukaan)
{
   this[mest].gotoAndStop("なし");
}
else
{
   this[mest].gotoAndStop("区間の上");
   if(hag[imakuka] < 7)
   {
      this[mest].krk1 = "４年";
   }
   else if(hag[imakuka] < 13)
   {
      this[mest].krk1 = "３年";
   }
   else if(hag[imakuka] < 19)
   {
      this[mest].krk1 = "２年";
   }
   else
   {
      this[mest].krk1 = "１年";
   }
   this[mest].tuugi = "次走者";
   this[mest].krk2 = buin[hag[imakuka]][kihon[4]];
   this[mest].krk11 = sijimoji[buin[hag[imakuka]][32]];
   karikega = Math.floor(buin[hag[imakuka]][18] / 30);
   this[mest].krk8.text = kegaaru[karikega];
   this[mest].krk8.textColor = kegairo[karikega];
   if(karikega < 4)
   {
      this[mest].krk9 = "";
   }
   else
   {
      this[mest].krk9 = buin[hag[imakuka]][19];
   }
   marusuk = (100 - buin[hag[imakuka]][21] - buin[hag[imakuka]][23]) / 2 - buin[hag[imakuka]][22] + 5;
   if(marusuk < -61)
   {
      marusuk = -61;
   }
   this[mest].baa.clear();
   this[mest].baa.lineStyle(4,16751103,120,false,"normal","square");
   this[mest].baa.moveTo(-61,0);
   this[mest].baa.lineTo(marusuk,0);
}

//===== frame_190/DoAction.as
i = 1;
while(i < 21)
{
   mest = "ekiko" + i;
   this.kukanclip[mest].kohi1 = i + "位";
   if(tuika[2][sanji[20][i][imakuka + 9] + 16] == 36)
   {
      this.kukanclip[mest].kohi2 = buin[hag[imakuka - 1]][kihon[4]];
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[2][sanji[20][i][imakuka + 9] + 16]][0];
   }
   this.kukanclip[mest].kohi3 = ekidenire(sanji[20][sanji[20][i][imakuka + 9]][imakuka - 1]);
   this.kukanclip[mest].kohi4 = "";
   this.kukanclip[mest].kohi5 = "";
   this.kukanclip[mest].kohi6.text = "";
   i++;
}

//===== frame_195/DoAction.as
ede1 = kihon[1] - 1 + "年度　総合優勝";
ede2 = kihon[5] + "学";
ede3 = edohan2 + "pt";
if(kihon[9] == 0)
{
   edamame = "おめでとー";
}
else
{
   edamame = "イージーだけどおめでとー";
}

//===== frame_205/DoAction.as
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
if(sune < 10)
{
   ekina = "0" + sune + "年度";
}
else
{
   ekina = sune + "年度";
}
ekinaku = "pt一覧";
if(sune2 == 1)
{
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
      this.attachMovie("kirokko","kiroko" + i,6000 + i);
      mest = "kiroko" + i;
      this[mest]._x = Math.floor((i - 1) / 10) * 300 + 50;
      this[mest]._y = (i - 1) % 10 * 30 + 60;
      this[mest].gotoAndStop("ポ表示");
      this[mest].krk1 = i + "位";
      this[mest].krk2 = daikijo[tuika[2][eins[i]]][0];
      this[mest].krk3 = tuika[1][eins[i]] + "pt";
      i++;
   }
   buiti = "";
   buni = "";
}
else
{
   buiti = "１部";
   buni = "２部";
   i = 1;
   while(i < 17)
   {
      this.attachMovie("kirokko","kiroko" + i,6000 + i);
      mest = "kiroko" + i;
      this[mest]._x = Math.floor((i - 1) / 10) + 50;
      this[mest]._y = i * 20 + 45;
      this[mest].gotoAndStop("ポ表示２");
      this[mest].krk1 = i + "位";
      this[mest].pono2 = "";
      this[mest].krk2 = daikijo[tuika[sune2 + 3][i]][0];
      if(i < 15)
      {
         this[mest].pono1 = "";
      }
      else
      {
         this[mest].pono1 = "↓";
      }
      this[mest].krk3 = tuika[sune2 + 3][57 - i] + "pt";
      i++;
   }
   i = 17;
   while(i < 37)
   {
      this.attachMovie("kirokko","kiroko" + i,6000 + i);
      mest = "kiroko" + i;
      this[mest]._x = Math.floor((i - 1) / 10) + 380;
      this[mest]._y = i * 20 - 275;
      this[mest].gotoAndStop("ポ表示２");
      this[mest].krk1 = i - 16 + "位";
      this[mest].pono1 = "";
      this[mest].krk2 = daikijo[tuika[sune2 + 3][i]][0];
      if(i < 19)
      {
         this[mest].pono2 = "↑";
      }
      else
      {
         this[mest].pono2 = "";
      }
      this[mest].krk3 = "";
      i++;
   }
}

//===== frame_206/DoAction.as
this.stop();

//===== frame_210/DoAction.as
if(sune < 10)
{
   ankene = "0" + sune + "年度　スケジュール";
}
else
{
   ankene = sune + "年度　スケジュール";
}
i = 1;
while(i < 40)
{
   this.sukejuru.attachMovie("suhhyo","suhyo" + i,6000 + i);
   mest = "suhyo" + i;
   this.sukejuru[mest]._x = 0;
   this.sukejuru[mest]._y = i * 28 - 62;
   switch(kihon[60 + sune2 * 40 + i])
   {
      case 1:
         this.sukejuru[mest].gotoAndStop("記録会");
         this.sukejuru[mest].suuh4.textColor = 10066329;
         this.sukejuru[mest].suuh3.textColor = 255;
         break;
      case 2:
         this.sukejuru[mest].gotoAndStop("２部");
         break;
      case 3:
         this.sukejuru[mest].gotoAndStop("記録会");
         this.sukejuru[mest].suuh3.textColor = 10066329;
         this.sukejuru[mest].suuh4.textColor = 16711680;
         break;
      case 4:
         this.sukejuru[mest].gotoAndStop("３部");
         break;
      case 5:
         this.sukejuru[mest].gotoAndStop("４部");
         break;
      case 6:
         this.sukejuru[mest].gotoAndStop("４部");
         break;
      case 7:
         this.sukejuru[mest].gotoAndStop("１部");
         if(i == 38)
         {
            this.sukejuru[mest].suuh4 = sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][58] + "位";
         }
         else
         {
            this.sukejuru[mest].suuh4 = sanji[sune2 * 24 + taitai[i] - 23][kihon[30 + sune2]][ekikuka[taitai[i]] + 50] + "位";
         }
         break;
      case 8:
         this.sukejuru[mest].gotoAndStop("５部");
         break;
      case 9:
         this.sukejuru[mest].gotoAndStop("６部");
   }
   this.sukejuru[mest].taba = i;
   this.sukejuru[mest].suuh1 = hidukeire(nittei[i]);
   if(i == 29)
   {
      this.sukejuru[mest].suuh1 = "1月2,3日";
   }
   switch(taitai[i])
   {
      case 101:
         this.sukejuru[mest].suuh2 = "記録会　1500m";
         break;
      case 102:
         this.sukejuru[mest].suuh2 = "記録会　5000m";
         break;
      case 103:
         this.sukejuru[mest].suuh2 = "記録会　10000m";
         break;
      case 104:
         this.sukejuru[mest].suuh2 = "記録会　ハーフ";
         break;
      case 31:
         this.sukejuru[mest].suuh2 = "インカレ";
         break;
      case 24:
         this.sukejuru[mest].suuh2 = "クロカン";
         break;
      case 25:
         this.sukejuru[mest].suuh2 = "ハーフ";
         break;
      case 19:
         this.sukejuru[mest].suuh2 = "２部　駅伝";
         break;
      default:
         this.sukejuru[mest].suuh2 = ekinama[taitai[i]] + "駅伝";
   }
   i++;
}

//===== frame_211/DoAction.as
this.stop();

//===== frame_215/DoAction.as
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

//===== frame_216/DoAction.as
this.stop();

//===== frame_220/DoAction.as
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

//===== frame_221/DoAction.as
this.stop();

//===== frame_225/DoAction.as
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

//===== frame_226/DoAction.as
this.stop();

//===== frame_230/DoAction.as
if(kihon[52] == 0)
{
   senaka1 = "---";
   serepo1 = 0;
}
else
{
   senaka1 = kihon[52] + "年";
   serepo1 = 50;
}
senaka2 = kihon[53] + "年";
if(kihon[53] > 50)
{
   serepo2 = 50;
}
else
{
   serepo2 = kihon[53];
}
senaka3 = kihon[51] + "pt";
if(kihon[51] > 2500)
{
   serepo3 = 250;
}
else
{
   serepo3 = Math.floor(kihon[51] / 10);
}
senaka4 = kihon[54] + "回";
if(kihon[54] > 10)
{
   serepo4 = 100;
}
else
{
   serepo4 = kihon[54] * 10;
}
senaka5 = kihon[55] + "勝";
if(kihon[55] > 100)
{
   serepo5 = 200;
}
else
{
   serepo5 = kihon[55] * 2;
}
senaka6 = kihon[56] + "勝";
serepo6 = kihon[56] * 3;
senaka7 = kihon[58] + "回";
if(kihon[58] > 300)
{
   serepo7 = 100;
}
else
{
   serepo7 = Math.floor(kihon[58] / 3);
}
karinono = 0;
i = 1;
while(i < 17)
{
   p = 1;
   while(p < 11)
   {
      if(tuitui[i][p + 50] > 0)
      {
         karinono++;
      }
      p++;
   }
   i++;
}
senaka8 = karinono + "区間";
serepo8 = karinono;
senaka9 = Math.floor(kihon[61] / 10);
if(kihon[61] > 19000)
{
   serepo9 = 45;
}
else if(kihon[61] < 10000)
{
   serepo9 = 0;
}
else
{
   serepo9 = Math.floor((kihon[61] - 10000) / 200);
}
senaka10 = kihon[62] + "回";
if(kihon[62] > 0)
{
   serepo10 = 20;
}
else
{
   serepo10 = 0;
}
senaka11 = kihon[63] + "回";
if(kihon[63] > 0)
{
   serepo11 = 20;
}
else
{
   serepo11 = 0;
}
sekken = 0;
i = 1;
while(i < 12)
{
   terr = "serepo" + i;
   tery = "semigi" + i;
   wakara1 = Math.floor(this[terr] / 10);
   wakara2 = this[terr] - wakara1 * 10;
   this[tery] = wakara1 + "." + wakara2;
   sekken += this[terr];
   i++;
}
sekken1 = Math.floor(sekken / 10);
sekken2 = sekken - sekken1 * 10;
segoke = sekken1 + "." + sekken2;
if(kihon[9] == 0)
{
   nomae = "ノーマルモード";
}
else
{
   nomae = "イージーモード";
}

//===== frame_231/DoAction.as
this.stop();

//===== frame_236/DoAction.as
this.stop();

//===== frame_245/DoAction.as
if(kiromi < 14)
{
   kiromi2 = kiromi;
}
else if(kiromi < 22)
{
   kiromi2 = kiromi - 6;
}
else if(kiromi < 29)
{
   kiromi2 = kiromi - 11;
}
else if(kiromi == 31)
{
   kiromi2 = 18;
}
else
{
   kiromi2 = 19;
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
i = 1;
while(i < 25)
{
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].etto = i;
   this[mest]._x = Math.floor((i - 1) / 12) * 300 + 40;
   this[mest]._y = (i - 1) % 12 * 31 + 85;
   this[mest].gotoAndStop("記録会");
   if(kihon[4] == 1)
   {
      this[mest].krk2 = sanji[sune2 * 24 - 5][kiromi2][i + 24];
   }
   else
   {
      this[mest].krk2 = sanji[sune2 * 24 - 5][kiromi2][i + 48];
   }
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
   if(sanji[sune2 * 24 - 5][kiromi2][i] == 599999)
   {
      this[mest].krk3 = "---";
   }
   else
   {
      switch(taitai[kiromi])
      {
         case 101:
            ankene = "記録会　1500m";
            this[mest].krk3 = trackire(sanji[sune2 * 24 - 5][kiromi2][i]);
            break;
         case 102:
            ankene = "記録会　5000m";
            this[mest].krk3 = trackire(sanji[sune2 * 24 - 5][kiromi2][i]);
            break;
         case 103:
            ankene = "記録会　10000m";
            this[mest].krk3 = trackire(sanji[sune2 * 24 - 5][kiromi2][i]);
            break;
         case 104:
            ankene = "ハーフ";
            this[mest].krk3 = roadire(sanji[sune2 * 24 - 5][kiromi2][i]);
      }
   }
   i++;
}

//===== frame_246/DoAction.as
this.stop();

//===== frame_250/DoAction.as
i = 1;
while(i < 49)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   this.kukanclip[mest].kohi1 = i + "位";
   if(ikaima < 5)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][ikaima * 2 + 9][i]]][0];
      this.kukanclip[mest].kohi3 = trackire(sanji[sune2 * 24 - 3][ikaima * 2 + 10][i]);
      if(ikaima == 4)
      {
         this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][ikaima * 2 + 10][i]);
      }
   }
   else if(i < 17)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][19][i]]][0];
      this.kukanclip[mest].kohi3 = Math.floor(sanji[sune2 * 24 - 3][20][sanji[sune2 * 24 - 3][19][i]] / 10);
   }
   else
   {
      this.kukanclip[mest].kohi2 = "---";
      this.kukanclip[mest].kohi3 = "---";
   }
   i++;
}
switch(ikaima)
{
   case 1:
      inkana = "1500m";
      break;
   case 2:
      inkana = "5000m";
      break;
   case 3:
      inkana = "10000m";
      break;
   case 4:
      inkana = "ハーフ";
      break;
   case 5:
      inkana = "総合スコア";
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
kareue = "インカレ１部";

//===== frame_251/DoAction.as
this.stop();

//===== frame_255/DoAction.as
i = 1;
while(i < 61)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   this.kukanclip[mest].kohi1 = i + "位";
   if(ikaima < 5)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][ikaima * 2 + 9][i]]][0];
      this.kukanclip[mest].kohi3 = trackire(sanji[sune2 * 24 - 3][ikaima * 2 + 10][i]);
      if(ikaima == 4)
      {
         this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][ikaima * 2 + 10][i]);
      }
   }
   else if(i < 21)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][19][i]]][0];
      this.kukanclip[mest].kohi3 = Math.floor(sanji[sune2 * 24 - 3][20][sanji[sune2 * 24 - 3][19][i] - 16] / 10);
   }
   else
   {
      this.kukanclip[mest].kohi2 = "---";
      this.kukanclip[mest].kohi3 = "---";
   }
   i++;
}
switch(ikaima)
{
   case 1:
      inkana = "1500m";
      break;
   case 2:
      inkana = "5000m";
      break;
   case 3:
      inkana = "10000m";
      break;
   case 4:
      inkana = "ハーフ";
      break;
   case 5:
      inkana = "総合スコア";
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
kareue = "インカレ２部";

//===== frame_256/DoAction.as
this.stop();

//===== frame_260/DoAction.as
i = 1;
while(i < 81)
{
   this.kukanclip.attachMovie("ekikoh","ekiko" + i,6000 + i);
   mest = "ekiko" + i;
   this.kukanclip[mest]._x = 0;
   this.kukanclip[mest]._y = i * 30 + 120;
   this.kukanclip[mest].gotoAndStop(4);
   this.kukanclip[mest].kohi1 = i + "位";
   if(kiromi == 32)
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][1][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][2][i]);
   }
   else
   {
      this.kukanclip[mest].kohi2 = daikijo[tuika[sune2 * 4 - 2][sanji[sune2 * 24 - 3][3][i]]][0];
      this.kukanclip[mest].kohi3 = roadire(sanji[sune2 * 24 - 3][4][i]);
   }
   if(i < 21)
   {
      this.kukanclip[mest].kohi5 = "+" + kuropt[i] + "pt";
   }
   else
   {
      this.kukanclip[mest].kohi5 = "";
   }
   i++;
}
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
if(kiromi == 32)
{
   ekina = "クロカン";
}
else
{
   ekina = "ハーフ";
}

//===== frame_261/DoAction.as
this.stop();

//===== frame_265/DoAction.as
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
if(kiromi == 38)
{
   ekina = ekinama[18] + "駅伝";
   erer1 = sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][58] + "位";
   erer2 = ekidenire(sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][38]);
}
else
{
   ekina = ekinama[taitai[kiromi]] + "駅伝";
   erer1 = sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][ekikuka[taitai[kiromi]] + 50] + "位";
   erer2 = ekidenire(sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][ekikuka[taitai[kiromi]] + 30]);
}
trace(kiromi);
i = 1;
while(i < 11)
{
   this.attachMovie("kirokko","kiroko" + i,5200 + i);
   mest = "kiroko" + i;
   this[mest].gotoAndStop("記録駅区");
   this[mest]._x = 0;
   this[mest]._y = i * 27 + 175;
   if(taitai[kiromi] < 17)
   {
      if(i <= ekikuka[taitai[kiromi]])
      {
         this[mest].krk1 = i + "区";
         this[mest].krk8 = kiroire(kukajo[taitai[kiromi] * 10 + i - 10][7]);
         this[mest].krk2 = sanji[sune2 * 24 - 2][taitai[kiromi]][i];
         this[mest].krk3 = sanji[sune2 * 24 - 2][taitai[kiromi]][i + 10];
         this[mest].krk5 = ekidenire(sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][i]);
         this[mest].krk4 = "区間" + sanji[sune2 * 24 + taitai[kiromi] - 23][kihon[30 + sune2]][i + 20] + "位";
      }
   }
   else if(i < 9)
   {
      this[mest].krk1 = i + "区";
      this[mest].krk8 = "12.0km";
      this[mest].krk2 = sanji[sune2 * 24 - 2][18][i];
      this[mest].krk3 = sanji[sune2 * 24 - 2][18][i + 10];
      this[mest].krk5 = ekidenire(sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][i]);
      this[mest].krk4 = "区間" + sanji[sune2 * 24 - 4][kihon[30 + sune2] - 16][i + 20] + "位";
   }
   i++;
}

//===== frame_266/DoAction.as
this.stop();

//===== frame_270/DoAction.as
hiduke4();
hiddu = hidukeire(nittei[kiromi]);
if(taitai[kiromi] < 18)
{
   derw = taitai[kiromi] - 23;
   merer = 0;
   i = 1;
   while(i <= ekikuka[taitai[kiromi]])
   {
      merer += kukajo[taitai[kiromi] * 10 - 10 + i][7];
      i++;
   }
   ekina = ekinama[taitai[kiromi]] + "駅伝";
   syoue0 = kiroire(merer);
   i = 1;
   while(i < 11)
   {
      mett = "syoue" + i;
      mett3 = "syoue1" + i;
      if(i <= ekikuka[taitai[kiromi]])
      {
         this[mett] = i + "区";
         this[mett3] = kiroire(kukajo[taitai[kiromi] * 10 - 10 + i][7]);
      }
      else
      {
         this[mett] = "";
         this[mett3] = "";
      }
      i++;
   }
   i = 1;
   while(i < 17)
   {
      this.attachMovie("kirokko","kiroko" + i,5200 + i);
      mest = "kiroko" + i;
      this[mest].gotoAndStop("詳細１");
      this[mest]._x = 0;
      this[mest]._y = i * 20 + 20;
      muta = sanji[sune2 * 24 + derw][i][ekikuka[taitai[kiromi]] + 40];
      this[mest].kobe1 = i;
      if(muta < 15)
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta]][0];
      }
      else
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta + 2]][0];
      }
      this[mest].kobe3 = ekidenire(sanji[sune2 * 24 + derw][muta][ekikuka[taitai[kiromi]] + 30]);
      p = 1;
      while(p < 11)
      {
         mest1 = "kobe1" + p;
         mest2 = "kobe2" + p;
         mest3 = "kobe3" + p;
         mest4 = "kobe4" + p;
         if(p <= ekikuka[taitai[kiromi]])
         {
            this[mest][mest1] = sanji[sune2 * 24 + derw][muta][p + 20];
            this[mest][mest2] = sanji[sune2 * 24 + derw][muta][p + 50];
            this[mest][mest3].text = ekidenire(sanji[sune2 * 24 + derw][muta][p + 0]);
            this[mest][mest4] = ekidenire(sanji[sune2 * 24 + derw][muta][p + 30]);
            if(sanji[sune2 * 24 + derw][muta][p + 20] == 1)
            {
               tekf6 = new TextFormat();
               tekf6.bold = true;
               tekf6.color = 16711680;
               this[mest][mest3].setTextFormat(0,10,tekf6);
            }
         }
         else
         {
            this[mest][mest1] = "";
            this[mest][mest2] = "";
            this[mest][mest3] = "";
            this[mest][mest4] = "";
         }
         p++;
      }
      i++;
   }
}
else
{
   derw = -4;
   ekina = ekinama[18] + "駅伝";
   syoue0 = "96.0km";
   i = 1;
   while(i < 11)
   {
      mett = "syoue" + i;
      mett3 = "syoue1" + i;
      if(i <= 8)
      {
         this[mett] = i + "区";
         this[mett3] = "12.0km";
      }
      else
      {
         this[mett] = "";
         this[mett3] = "";
      }
      i++;
   }
   i = 1;
   while(i < 21)
   {
      this.attachMovie("kirokko","kiroko" + i,5200 + i);
      mest = "kiroko" + i;
      this[mest].gotoAndStop("詳細１");
      this[mest]._x = 0;
      this[mest]._y = i * 20 + 20;
      muta = sanji[sune2 * 24 + derw][i][48];
      this[mest].kobe1 = i;
      if(muta > 2)
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta + 16]][0];
      }
      else
      {
         this[mest].kobe2 = daikijo[tuika[4 + sune2][muta + 14]][0];
      }
      this[mest].kobe3 = ekidenire(sanji[sune2 * 24 + derw][muta][38]);
      p = 1;
      while(p < 11)
      {
         mest1 = "kobe1" + p;
         mest2 = "kobe2" + p;
         mest3 = "kobe3" + p;
         mest4 = "kobe4" + p;
         if(p <= 8)
         {
            this[mest][mest1] = sanji[sune2 * 24 + derw][muta][p + 20];
            this[mest][mest2] = sanji[sune2 * 24 + derw][muta][p + 50];
            this[mest][mest3].text = ekidenire(sanji[sune2 * 24 + derw][muta][p + 0]);
            this[mest][mest4] = ekidenire(sanji[sune2 * 24 + derw][muta][p + 30]);
            if(sanji[sune2 * 24 + derw][muta][p + 20] == 1)
            {
               tekf6 = new TextFormat();
               tekf6.bold = true;
               tekf6.color = 16711680;
               this[mest][mest3].setTextFormat(0,10,tekf6);
            }
         }
         else
         {
            this[mest][mest1] = "";
            this[mest][mest2] = "";
            this[mest][mest3] = "";
            this[mest][mest4] = "";
         }
         p++;
      }
      i++;
   }
}

//===== frame_271/DoAction.as
this.stop();

