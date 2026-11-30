function init()
{
    var e1a = document.getElementById("e1a");
    var e1b = document.getElementById("e1b");
    var e1c = document.getElementById("e1c");
    var e2a = document.getElementById("e2a");
    var e2b = document.getElementById("e2b");
    var e2c = document.getElementById("e2c");
    var e3a = document.getElementById("e3a");
    var e3b = document.getElementById("e3b");
    var e3c = document.getElementById("e3c");
    var e4a = document.getElementById("e4a");
    var e4b = document.getElementById("e4b");
    var e4c = document.getElementById("e4c");
    var e5a = document.getElementById("e5a");
    var e5b = document.getElementById("e5b");
    var e5c = document.getElementById("e5c");
    var e6a = document.getElementById("e6a");
    var e6b = document.getElementById("e6b");
    var e6c = document.getElementById("e6c");
    var reset = document.getElementById("reset");

    e1a.addEventListener("click", display1_correct, false);
    e1b.addEventListener("click", display1_wrong, false);
    e1c.addEventListener("click", display1_wrong, false);
    e2a.addEventListener("click", display2_wrong, false);
    e2b.addEventListener("click", display2_correct, false);
    e2c.addEventListener("click", display2_wrong, false);
    e3a.addEventListener("click", display3_correct, false);
    e3b.addEventListener("click", display3_wrong, false);
    e3c.addEventListener("click", display3_wrong, false);
    e4a.addEventListener("click", display4_wrong, false);
    e4b.addEventListener("click", display4_wrong, false);
    e4c.addEventListener("click", display4_correct, false);
    e5a.addEventListener("click", display5_wrong, false);
    e5b.addEventListener("click", display5_correct, false);
    e5c.addEventListener("click", display5_wrong, false);
    e6a.addEventListener("click", display6_wrong, false);
    e6b.addEventListener("click", display6_wrong, false);
    e6c.addEventListener("click", display6_correct, false);
    reset.addEventListener("click", clear, false);
}
function display1_correct() 
{
    var screen_display1 = document.getElementById("screen_display1");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);
    screen_display1.style.color = "#AAFF00";
    screen_display1.innerHTML = "Correct! Without &lt;/h1&gt; the paragraph also becomes part of the heading.";
    e1a.removeEventListener("click", display1_correct, false);
    e1b.removeEventListener("click", display1_wrong, false);
    e1c.removeEventListener("click", display1_wrong, false);
    scoreValue += 1;
    score.innerHTML = scoreValue;

}
function display1_wrong() 
{
    var screen_display1 = document.getElementById("screen_display1");
    screen_display1.style.color = "red";
    screen_display1.innerHTML = "Wrong. The answer is: the h1 has no closing tag.";
    e1a.removeEventListener("click", display1_correct, false);
    e1b.removeEventListener("click", display1_wrong, false);
    e1c.removeEventListener("click", display1_wrong, false);
}
function display2_correct() 
{
    var screen_display2 = document.getElementById("screen_display2");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);
    screen_display2.style.color = "#AAFF00";
    screen_display2.innerHTML = "Correct! Every img needs alt text, shown if the picture cannot load.";
    e2a.removeEventListener("click", display2_wrong, false);
    e2b.removeEventListener("click", display2_correct, false);
    e2c.removeEventListener("click", display2_wrong, false);
    scoreValue += 1;
    score.innerHTML = scoreValue;
}
function display2_wrong() 
{
    var screen_display2 = document.getElementById("screen_display2");
    screen_display2.style.color = "red";
    screen_display2.innerHTML = "Wrong. The answer is: the alt attribute is missing.";
    e2a.removeEventListener("click", display2_wrong, false);
    e2b.removeEventListener("click", display2_correct, false);
    e2c.removeEventListener("click", display2_wrong, false);
}
function display3_correct() 
{
    var screen_display3 = document.getElementById("screen_display3");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);
    screen_display3.style.color = "#AAFF00";
    screen_display3.innerHTML = "Correct! A class selector starts with a dot, so it should be .card";
    e3a.removeEventListener("click", display3_correct, false);
    e3b.removeEventListener("click", display3_wrong, false);
    e3c.removeEventListener("click", display3_wrong, false);
    scoreValue += 1;
    score.innerHTML = scoreValue;
}
function display3_wrong() 
{
    var screen_display3 = document.getElementById("screen_display3");
    screen_display3.style.color = "red";
    screen_display3.innerHTML = "Wrong. The answer is: the class selector needs a dot (.card).";
    e3a.removeEventListener("click", display3_correct, false);
    e3b.removeEventListener("click", display3_wrong, false);
    e3c.removeEventListener("click", display3_wrong, false);
}
function display4_correct() 
{
    var screen_display4 = document.getElementById("screen_display4");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);
    screen_display4.style.color = "#AAFF00";
    screen_display4.innerHTML = "Correct! Without the semicolon the browser reads both lines as one, so neither of them works.";
    e4a.removeEventListener("click", display4_wrong, false);
    e4b.removeEventListener("click", display4_wrong, false);
    e4c.removeEventListener("click", display4_correct, false);
    scoreValue += 1;
    score.innerHTML = scoreValue;
}
function display4_wrong() 
{
    var screen_display4 = document.getElementById("screen_display4");
    screen_display4.style.color = "red";
    screen_display4.innerHTML = "Wrong. The answer is: a semicolon is missing after red.";
    e4a.removeEventListener("click", display4_wrong, false);
    e4b.removeEventListener("click", display4_wrong, false);
    e4c.removeEventListener("click", display4_correct, false);
}
function display5_correct() 
{
    var screen_display5 = document.getElementById("screen_display5");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);
    screen_display5.style.color = "#AAFF00";
    screen_display5.innerHTML = "Correct! = gives a value; == compares two values.";
    e5a.removeEventListener("click", display5_wrong, false);
    e5b.removeEventListener("click", display5_correct, false);
    e5c.removeEventListener("click", display5_wrong, false);
    scoreValue += 1;
    score.innerHTML = scoreValue;
}
function display5_wrong() 
{
    var screen_display5 = document.getElementById("screen_display5");
    screen_display5.style.color = "red";
    screen_display5.innerHTML = "Wrong. The answer is: the if uses = instead of ==.";
    e5a.removeEventListener("click", display5_wrong, false);
    e5b.removeEventListener("click", display5_correct, false);
    e5c.removeEventListener("click", display5_wrong, false);
}
function display6_correct() 
{
    var screen_display6 = document.getElementById("screen_display6");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);
    screen_display6.style.color = "#AAFF00";
    screen_display6.innerHTML = "Correct! prompt gives text, so 2 + 3 shows 23. Use parseInt first.";
    e6a.removeEventListener("click", display6_wrong, false);
    e6b.removeEventListener("click", display6_wrong, false);
    e6c.removeEventListener("click", display6_correct, false);
    scoreValue += 1;
    score.innerHTML = scoreValue;
}
function display6_wrong() 
{
    var screen_display6 = document.getElementById("screen_display6");
    screen_display6.style.color = "red";
    screen_display6.innerHTML = "Wrong. The answer is: the input was not changed to numbers with parseInt.";
    e6a.removeEventListener("click", display6_wrong, false);
    e6b.removeEventListener("click", display6_wrong, false);
    e6c.removeEventListener("click", display6_correct, false);
}
function clear()
{
    var screen_display1 = document.getElementById("screen_display1");
    var screen_display2 = document.getElementById("screen_display2");
    var screen_display3 = document.getElementById("screen_display3");
    var screen_display4 = document.getElementById("screen_display4");
    var screen_display5 = document.getElementById("screen_display5");
    var screen_display6 = document.getElementById("screen_display6");
    var score = document.getElementById("score");
    var scoreValue = parseInt(document.getElementById("score").textContent);

    screen_display1.innerHTML = "";
    screen_display2.innerHTML = "";
    screen_display3.innerHTML = "";
    screen_display4.innerHTML = "";
    screen_display5.innerHTML = "";
    screen_display6.innerHTML = "";

    screen_display1.style.color = "";
    screen_display2.style.color = "";
    screen_display3.style.color = "";
    screen_display4.style.color = "";
    screen_display5.style.color = "";
    screen_display6.style.color = "";

    scoreValue = 0;
    score.innerHTML = scoreValue;

   init();
}

window.addEventListener("load",init,false);