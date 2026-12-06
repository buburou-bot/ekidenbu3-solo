on(release){
   if(this._parent.derenai[etto] == 0)
   {
      this._parent.derenai[etto] = 1;
      krk5.text = "欠場";
      krk5.textColor = 16711680;
   }
   else
   {
      this._parent.derenai[etto] = 0;
      krk5.text = "出場";
      krk5.textColor = 0;
   }
}
