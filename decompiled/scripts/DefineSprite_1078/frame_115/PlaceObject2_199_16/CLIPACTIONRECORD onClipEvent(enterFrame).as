onClipEvent(enterFrame){
   if(this._parent.imanin == 5)
   {
      this.gotoAndStop("OK");
   }
   else
   {
      this.gotoAndStop("だめ");
   }
}
