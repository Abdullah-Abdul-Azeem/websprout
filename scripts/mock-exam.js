// mock-exam.js - the 9 questions on mock-exam.html
// prompt (Ch6 slides 22-31), comparisons (Ch6 slides 43-45), if...else (Ch7 slides 5-8),
// while and counters (Ch7 slides 9-10), += and ++ (Ch7 slides 20-22),
// && (ch8 slides 30-31), functions with return (ch9 slides 3-12),
// getElementById, innerHTML, click and load (ch10 slides 6 and 11)

// asks one question; gives back 1 if the answer is right and 0 if it is wrong
function ask( number, question, correct )
{
   var text = "Question " + number + " of 9\n\n" + question + "\n\nType 1, 2 or 3";
   var answer = window.prompt( text );
   var tries = 1;

   // Cancel (null), an empty answer or anything that is not 1, 2 or 3 is not accepted.
   // The question is asked again, up to 3 tries in total.
   while ( answer != "1" && answer != "2" && answer != "3" && tries < 3 )
   {
      answer = window.prompt( "Please type only 1, 2 or 3.\n\n" + text );
      tries++;
   }

   if ( answer == correct )
      return 1;
   else
      return 0;
}

// shows the scores and what to revise
function showResults( html, css, js )
{
   var total = html + css + js;

   document.getElementById( "htmlScore" ).innerHTML = html + " / 3";
   document.getElementById( "cssScore" ).innerHTML = css + " / 3";
   document.getElementById( "jsScore" ).innerHTML = js + " / 3";
   document.getElementById( "totalScore" ).innerHTML = "<strong>" + total + " / 9</strong>";

   // a message for the total score
   var message;
   if ( total == 9 )
      message = "Excellent! You got 9 / 9.";
   else if ( total >= 6 )
      message = "Good work: " + total + " / 9.";
   else
      message = "You got " + total + " / 9. You need more revision.";
   document.getElementById( "message" ).innerHTML = message;

   // find the lowest subject score
   var lowest = html;
   if ( css < lowest )
      lowest = css;
   if ( js < lowest )
      lowest = js;

   // list every subject with the lowest score (more than one if they tie)
   var revise = "";
   if ( lowest == 3 )
      revise = "<li>No weak subject. Try the <a href=\"mistake-clinic.html\">Mistake Clinic</a> for more practice.</li>";
   else
   {
      if ( html == lowest )
         revise += "<li>HTML (" + html + " / 3): read <a href=\"html-basics.html\">HTML Basics</a> and <a href=\"html-forms.html\">HTML Forms</a> again.</li>";
      if ( css == lowest )
         revise += "<li>CSS (" + css + " / 3): read <a href=\"css-basics.html\">CSS Basics</a> and <a href=\"css-layout.html\">CSS Layout</a> again.</li>";
      if ( js == lowest )
         revise += "<li>JavaScript (" + js + " / 3): read <a href=\"js-basics.html\">JS Basics</a> and <a href=\"js-conditions.html\">JS Conditions</a> again.</li>";
   }
   document.getElementById( "revise" ).innerHTML = revise;
}

// the exam: 3 HTML, 3 CSS and 3 JavaScript questions
function runExam()
{
   var html = 0;
   var css = 0;
   var js = 0;

   html += ask( 1, "Which element makes the biggest heading?\n1) <h6>\n2) <h1>\n3) <head>", "2" );
   html += ask( 2, "Which attribute gives the text shown when an image cannot load?\n1) src\n2) title\n3) alt", "3" );
   html += ask( 3, "Which link jumps to the element with id=\"top\" on the same page?\n1) <a href=\"#top\">\n2) <a href=\"top.html\">\n3) <a id=\"top\">", "1" );

   css += ask( 4, "Which selector chooses every element with class=\"note\"?\n1) note\n2) .note\n3) class.note", "2" );
   css += ask( 5, "Which property adds space inside the border?\n1) padding\n2) margin\n3) spacing", "1" );
   css += ask( 6, "Which rule hides the nav only when the page is printed?\n1) nav:hover { display: none; }\n2) @media screen { nav { display: none; } }\n3) @media print { nav { display: none; } }", "3" );

   js += ask( 7, "You type 5 into window.prompt. What does prompt give back?\n1) the number 5\n2) the text \"5\"\n3) nothing", "2" );
   js += ask( 8, "Which operator checks if two values are equal?\n1) =\n2) +=\n3) ==", "3" );
   js += ask( 9, "var x = 10;\nif ( x > 5 ) window.alert( \"Big\" );\nelse window.alert( \"Small\" );\n\nWhat is shown?\n1) Big\n2) Small\n3) Nothing", "1" );

   showResults( html, css, js );
}

function start()
{
   document.getElementById( "startExam" ).addEventListener( "click", runExam, false );
}

window.addEventListener( "load", start, false );
