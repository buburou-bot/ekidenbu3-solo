on(release){
   this._parent._parent.kiromi = taba;
   if(taba == 14)
   {
      this._parent._parent.ikaima = 1;
      if(this._parent._parent.kihon[30 + this._parent._parent.sune2] < 17)
      {
         this._parent._parent.gotoAndPlay("記録２");
      }
      else
      {
         this._parent._parent.gotoAndPlay("記録３");
      }
   }
   else if(taba == 32)
   {
      this._parent._parent.gotoAndPlay("記録４");
   }
   else if(taba == 37)
   {
      this._parent._parent.gotoAndPlay("記録４");
   }
   else
   {
      this._parent._parent.gotoAndPlay("記録６");
   }
}
