var correct = [false, false, false];
var locked = [false, false, false];
var total = 3;

function right(id) {
    var index = parseInt(id.charAt(1)) - 1;
    if (locked[index]) {
        return;
    }
    locked[index] = true;
    correct[index] = true;

    var fb = document.getElementById(id);
    fb.innerHTML = "Correct";
    fb.className = "correct";
}

function wrong(id, answer) {
    var index = parseInt(id.charAt(1)) - 1;
    if (locked[index]) {
        return;
    }
    locked[index] = true;
    correct[index] = false;

    var fb = document.getElementById(id);
    fb.innerHTML = "Wrong. The answer is " + answer + ".";
    fb.className = "wrong";
}

function seeResult() {
    var score = 0;
    for (var i = 0; i < total; i++) {
        if (correct[i]) {
            score = score + 1;
        }
    }
    document.getElementById("score").innerHTML = "Score: " + score + " / " + total;

    var msg = document.getElementById("finalMessage");
    if (score === total) {
        msg.innerHTML = "Well done, all correct.";
    } else if (score >= 2) {
        msg.innerHTML = "Almost there. Check the wrong ones.";
    } else {
        msg.innerHTML = "Read the examples again, then try once more.";
    }
}

function startAgain() {
    correct = [false, false, false];
    locked = [false, false, false];

    for (var i = 1; i <= total; i++) {
        var fb = document.getElementById("q" + i + "result");
        fb.innerHTML = "";
        fb.className = "";
    }

    document.getElementById("score").innerHTML = "Score: 0 / " + total;
    document.getElementById("finalMessage").innerHTML = "";
}