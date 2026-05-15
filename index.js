let btnd = document.querySelector(".darkmode");
let btnl = document.querySelector(".Lightmode");
let body = document.querySelector("body");

if (localStorage.getItem("theme") == "light") {
    body.className = "Lightmode";
}

if (btnl) {
    btnl.onclick = function() {
        body.className = "Lightmode";
        localStorage.setItem("theme", "light");
    };
}

if (btnd) {
    btnd.onclick = function() {
        body.className = "";
        localStorage.setItem("theme", "dark");
    };
}

let btn = document.getElementById("play1");
let btn2 = document.getElementById("play2");
let game1 = document.getElementById("game1");
let game2 = document.getElementById("game2");
let games = document.getElementById("games");
let back = document.getElementById("back1");
let restart = document.getElementById("restart");

if (btn) {
    btn.onclick = function () {
        game1.style.display = 'block';
        games.style.display = 'none';
    };
}

if (btn2) {
    btn2.onclick = function () {
        game2.style.display = 'block';
        games.style.display = 'none';
    };
}

function check() {
    let randomNumber = Math.floor(Math.random() * 20) + 1;
    let usernum = document.getElementById("unum").value;
    let resultat = document.getElementById("res");

    if (usernum != "") {
        if (usernum == randomNumber) {
            resultat.innerText = "You won!";
            game1.style.backgroundColor = "green";
            restart.style.display = 'block';
        } else if (usernum > randomNumber) {
            resultat.innerText = "Lower!"; 
            game1.style.backgroundColor = "#E03F4F";
        } else {
            resultat.innerText = "Higher!";
            game1.style.backgroundColor = "#F59E0B";
        }
    } else {
        resultat.innerText = "Please enter a number.";
    }
}

if (back) {
    back.onclick = function () {
        window.location.href = "index.html";
    };
}

if (restart) {
    restart.onclick = function () {
        document.getElementById("unum").value = "";
        document.getElementById("res").innerText = "";
        game1.style.backgroundColor = "black";
        restart.style.display = 'none';
    };
}



let dino = document.getElementById("dino");
let cactus = document.getElementById("cactus");
let startBtn = document.getElementById("startBtn");
let scoreDisplay = document.getElementById("score");
let howpaly = document.getElementById("howpaly");
let back2 = document.getElementById("back2");


let score = 0;
let isPlaying = false;

function startGame() {
    score = 0;
    isPlaying = true;
    startBtn.style.display = "none";
    howpaly.style.display = "none";
    cactus.style.display = "block";
    cactus.className = "cactus-move";
}

document.onkeydown = function() {
    if (dino.className != "animate-jump") {
        dino.className = "animate-jump";
        setTimeout(function() {
            dino.className = "";
        }, 500);
    }
};

setInterval(function() {
    if (isPlaying != true) {
        return;
    }

    score = score + 1;
    scoreDisplay.innerText = "Score: " + score;

    let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));
    let cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));

    if (cactusLeft < 50 && cactusLeft > 0 && dinoTop >= 150) {
        let best = localStorage.getItem("dinoBestScore");
        
        if (best == null || score > best) {
            localStorage.setItem("dinoBestScore", score);
        }

        
        isPlaying = false;
        cactus.style.display = "none";
        cactus.className = "";
        startBtn.style.display = "block";
        howpaly.style.display = "block";
        scoreDisplay.innerText = "Score: 0";
    }
}, 100);


let display = document.getElementById("highScore");

if (display != null) {
    let savedBest = localStorage.getItem("dinoBestScore");

    if (savedBest != null) {
        display.innerText = savedBest;
    } else {
        display.innerText = "0";
    }
}
if (back2) {
    back2.onclick = function () {
        window.location.href = "index.html";
    };
}

