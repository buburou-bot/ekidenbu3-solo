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
