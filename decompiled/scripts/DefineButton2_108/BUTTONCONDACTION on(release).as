on(release){
   if(this._parent.kukan[kariku] == 1)
   {
      this._parent.kukan[kariku] = 0;
      this._parent.imanin--;
      kahen.text = "不参加";
      kahen.textColor = 16711680;
   }
   else
   {
      this._parent.kukan[kariku] = 1;
      this._parent.imanin++;
      kahen.text = "参加";
      kahen.textColor = 0;
   }
   this._parent.imanank = "あと" + (5 - this._parent.imanin) + "人";
}
