let target = [];
let bkgrnd = [];

let numChoices = 5;
let choices = [];

let correct;
let distance;

let targetDisc = document.getElementById("target");
let answers = document.getElementById("answers");

let score = 0;

function setColors() {
    clear();
    correct = Math.floor(Math.random() * numChoices);

    for (let i = 0; i < 3; i++) {
        target.push(Math.round(Math.random() * 255));
        bkgrnd.push(Math.round(Math.random() * 255));
    };
    
    targetDisc.style.background = "rgb(" + target[0] + "," + target[1] + "," + target[2] + ")";
    document.getElementById("bkgrnd").style.background = "rgb(" + bkgrnd[0] + "," + bkgrnd[1] + "," + bkgrnd[2] + ")";

    for (let j = 0; j < numChoices; j++) {
        let c = [];
        for (let i = 0; i < 3; i++) {
            let offset;
            if (j == correct) {
                offset = 0
            } else {
                offset = (2 * Math.random() - 1) + (30 * Math.random() + 20)
            }
            c.push(
                Math.round(target[i] + offset)
            );
        }
        choices.push(c);
        let disc = document.createElement("div");
        disc.className = "disc";
        disc.id = "c" + j;
        disc.onclick = function() {
            distance = colorDistance(c, target);
            reveal(j)
        };
        disc.style.background = "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
        answers.appendChild(disc)
    }
}


function reveal(j) {
    let result = document.getElementById("result");
    let sc = document.getElementById("score");
    score += Number(distance);
    if (j == correct) {
        result.innerHTML = "<b>correct!</b>&nbsp;distance: " + distance;

        document.getElementById("target").innerText = target;
        for (let i = 0; i < numChoices; i++) {
            let disc = document.getElementById("c" + i);
            disc.innerText = choices[i];
        }

    } else {
        result.innerHTML = "not quite.&nbsp;distance: " + distance;
    };
    sc.innerHTML = "score: " + score;
}


function clear() {
    answers.innerHTML = "";
    result.innerHTML = "";
    targetDisc.innerHTML = "";
    target = [];
    bkgrnd = [];
    choices = [];
}

function colorDistance(c1, c2) {
    let res = Math.sqrt( ((c2[0] - c1[0]) ** 2) + ((c2[1] - c1[1]) ** 2) + ((c2[2] - c1[2]) ** 2) );
    return res.toPrecision(3);
}

document.addEventListener("DOMContentLoaded", () => {
	setColors()
})