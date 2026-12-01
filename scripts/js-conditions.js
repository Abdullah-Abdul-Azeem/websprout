// js-conditions.js - the pass or fail checker on js-conditions.html
// prompt and parseInt (Ch6 slides 22-34), comparisons (Ch6 slides 43-45),
// if...else (Ch7 slides 5-8), && (ch8 slides 30-31),
// getElementById, innerHTML, setAttribute, click (ch10 slides 6 and 11)

// writes the result on the page and gives it a colour (class)
function showResult( text, style )
{
   document.getElementById( "markResult" ).innerHTML = text;
   document.getElementById( "markResult" ).setAttribute( "class", style );
}

function checkMark()
{
   var input = window.prompt( "Enter a mark from 0 to 100" );

   // 1. check the input before comparing
   if ( input == null )
      showResult( "You clicked Cancel. Click the button and type a mark.", "warning" );
   else if ( input.trim() == "" )
      showResult( "You did not type anything. Please type a mark.", "warning" );
   else
   {
      var mark = Number( input );

      // 2. the mark must be a number from 0 to 100
      if ( mark >= 0 && mark <= 100 )
      {
         // 3. now decide
         if ( mark >= 60 )
            showResult( "Mark " + mark + ": Pass, because " + mark + " >= 60 is true.", "right" );
         else
            showResult( "Mark " + mark + ": Fail, because " + mark + " >= 60 is false.", "wrong" );
      }
      else
         showResult( "That is not a mark from 0 to 100. Please try again.", "warning" );
   }
}

function start()
{
   document.getElementById( "checkMark" ).addEventListener( "click", checkMark, false );
}

window.addEventListener( "load", start, false );
