onClipEvent(enterFrame){
   if(this._parent.sukanoko == 0)
   {
      this.gotoAndStop("OK");
   }
   else
   {
      this.gotoAndStop("だめ");
   }
}
