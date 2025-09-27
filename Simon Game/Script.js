let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

let btns = ["red", "green", "yellow", "purple"];

let h2 = document.querySelector("h2")

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game is started");
        started = true;

        levelUp();
    }
});


function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    }, 500);
}


function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash")
    }, 500);
}



function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    
    let btnIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[btnIdx];

    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor)
    console.log(gameSeq)
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        // If user completed the whole sequence
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game is over! Your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {  
            document.querySelector("body").style.backgroundColor = "white";
        }, 150)
        reset();
    }
}


function btnPress(){ 
    let btn = this;
    userFlash(btn);
    
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns){
    btn.addEventListener("click", btnPress);
}
 
 
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}