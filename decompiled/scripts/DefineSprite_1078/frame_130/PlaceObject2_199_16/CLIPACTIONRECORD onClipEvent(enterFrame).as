onClipEvent(enterFrame){
   if(this._parent.jiku[1] == 3)
   {
      if(this._parent.jiku[2] == 3)
      {
         if(this._parent.jiku[3] == 3)
         {
            if(this._parent.jiku[4] == 3)
            {
               this.gotoAndStop("OK");
            }
            else
            {
               this.gotoAndStop("だめ");
            }
         }
         else
         {
            this.gotoAndStop("だめ");
         }
      }
      else
      {
         this.gotoAndStop("だめ");
      }
   }
   else
   {
      this.gotoAndStop("だめ");
   }
}
