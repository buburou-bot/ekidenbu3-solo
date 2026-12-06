on(release){
   if(this._parent.kukan[kariku] == 1)
   {
      this._parent.kukan[kariku]--;
      this._parent.jiku[1]--;
      kahen.text = "不参加";
      kahen.textColor = 16711680;
   }
   else if(this._parent.kukan[kariku] == 0)
   {
      this._parent.kukan[kariku] = 4;
      this._parent.jiku[4]++;
      kahen.text = this._parent.ikamena[this._parent.kukan[kariku]];
      kahen.textColor = 0;
   }
   else
   {
      this._parent.kukan[kariku]--;
      this._parent.jiku[this._parent.kukan[kariku] + 1]--;
      this._parent.jiku[this._parent.kukan[kariku]]++;
      kahen.text = this._parent.ikamena[this._parent.kukan[kariku]];
      kahen.textColor = 0;
   }
   this._parent.boosa3();
}
