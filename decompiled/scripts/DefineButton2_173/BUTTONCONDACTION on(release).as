on(release){
   if(this._parent.nyubu[saiyo][0] == 0)
   {
      this._parent.nyubu[saiyo][0] = 1;
      this._parent.sukanoko--;
      this._parent.atonan = "あと" + this._parent.sukanoko + "人";
      sususu11 = "選ぶ";
   }
   else
   {
      this._parent.nyubu[saiyo][0] = 0;
      this._parent.sukanoko++;
      this._parent.atonan = "あと" + this._parent.sukanoko + "人";
      sususu11 = "---";
   }
}
