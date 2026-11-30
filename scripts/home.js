var hour = new Date().getHours();
var greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.innerHTML = "Good morning!";
} else if (hour < 18) {
    greeting.innerHTML = "Good afternoon!";
} else {
    greeting.innerHTML = "Good evening!";
}

var tips = [
    "parseInt changes text into a whole number.",
    "Every page starts with <!DOCTYPE html>.",
    "margin is outside the border; padding is inside it.",
    "ul makes a bullet list and ol makes a numbered list.",
    "getElementById finds an element so you can change it.",
    "if...else chooses between two paths.",
    "border-collapse joins the borders of a table."
];

var tip = document.getElementById("tip");
var button = document.getElementById("newTip");

function showTip() {
    var index = Math.floor(Math.random() * tips.length);
    tip.innerHTML = tips[index];
}

button.onclick = showTip;
showTip();