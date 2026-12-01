
function example2()
{
   window.alert( "Welcome to\nJavaScript\nProgramming!" );
}


function example3()
{
   var name;
   name = window.prompt( "Please enter your name" );

   if ( name == null )
      return;

   if ( name.trim() == "" )
      window.alert( "Please enter your name." );
   else
      window.alert( "Hello, " + name + "!" );
}

function example4()
{
   var first = window.prompt( "First number" );

   if ( first == null )
      return;

   if ( first.trim() == "" || !isFinite( Number( first ) ) )
   {
      window.alert( "Please enter a valid number." );
      return;
   }

   var second = window.prompt( "Second number" );

   if ( second == null )
      return;

   if ( second.trim() == "" || !isFinite( Number( second ) ) )
   {
      window.alert( "Please enter a valid number." );
      return;
   }

   var sum = Number( first ) + Number( second );
   window.alert( "The sum is " + sum );
}


function start()
{
   document.getElementById( "try2" ).addEventListener( "click", example2, false );
   document.getElementById( "try3" ).addEventListener( "click", example3, false );
   document.getElementById( "try4" ).addEventListener( "click", example4, false );
}

window.addEventListener( "load", start, false );
