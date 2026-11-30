// js-basics.js - the Try it buttons on js-basics.html
// Each function runs the same code that is shown in its example box.
// alert and prompt (Ch6 slides 18-31), parseInt (Ch6 slides 32-34),
// functions (ch9 slides 3-9), click and load events (ch10 slides 6 and 11)

// Example 2: a pop-up message
function example2()
{
   window.alert( "Welcome to\nJavaScript\nProgramming!" );
}

// Example 3: asking for input
function example3()
{
   var name;
   name = window.prompt( "Please enter your name" );
   window.alert( "Hello, " + name + "!" );
}

// Example 4: adding two numbers
function example4()
{
   var first = window.prompt( "First number" );
   var second = window.prompt( "Second number" );
   var sum = parseInt( first ) + parseInt( second );
   window.alert( "The sum is " + sum );
}

// connects each Try it button to its example when the page loads
function start()
{
   document.getElementById( "try2" ).addEventListener( "click", example2, false );
   document.getElementById( "try3" ).addEventListener( "click", example3, false );
   document.getElementById( "try4" ).addEventListener( "click", example4, false );
}

window.addEventListener( "load", start, false );
