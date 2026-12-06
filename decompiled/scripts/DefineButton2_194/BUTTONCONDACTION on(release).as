on(release){
   if(this._parent.imanoku > 0)
   {
      if(this._parent.kukan[kariku] > 0)
      {
         this._parent.jiku[this._parent.kukan[kariku]]--;
      }
      this._parent.kukan[kariku] = this._parent.imanoku;
      this._parent.jiku[this._parent.imanoku]++;
      this._parent.kkn[kariku] = this._parent.kukan[kariku];
      kahen.text = this._parent.ikamenba[this._parent.kukan[kariku]];
      kahen.textColor = 0;
   }
   else
   {
      if(this._parent.kukan[kariku] > 0)
      {
         this._parent.jiku[this._parent.kukan[kariku]]--;
         this._parent.kukan[kariku] = 0;
      }
      kahen.text = "不参加";
      kahen.textColor = 16711680;
   }
   this._parent.boosa3();
}
