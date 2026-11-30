var answers = {
    1: "alt",
    2: "padding",
    3: "innerHTML"
};

var chosen = {};
var locked = {};

function checkAnswer(question, value) {
    if (locked[question]) {
        return;
    }
    locked[question] = true;
    chosen[question] = value;

    var box = document.getElementById("check");
    var buttons = box.querySelectorAll(".question:nth-of-type(" + question + ") button");

    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].innerHTML === answers[question]) {
            buttons[i].className = "correct";
        } else if (buttons[i].innerHTML === value) {
            buttons[i].className = "wrong";
        }
    }
}

function showResults() {
    var score = 0;
    for (var q = 1; q <= 3; q++) {
        if (chosen[q] === answers[q]) {
            score = score + 1;
        }
    }
    document.getElementById("score").innerHTML = score + " / 3";
}

function resetQuiz() {
    chosen = {};
    locked = {};

    var buttons = document.querySelectorAll("#check button");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].className = "";
    }

    document.getElementById("score").innerHTML = "0 / 3";
}