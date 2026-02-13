let slide = document.querySelector("#slide");
let won = document.querySelector("#won");
let btns = document.querySelectorAll(".btns");
let restart = document.querySelector(".restart");
let wonHeading = document.querySelector("#wonHeading");
let wonButton = document.querySelector("#wonButton");

let turnX = true;
let countTrack = 0;

let anybodyWon = false;

let winPattern = [
    [0, 1, 2],
    [0, 4, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

let isBtnClicked = [false, false, false, false, false, false, false, false, false];

function checkTurn(){
    if( countTrack % 2 === 0){
        turnX = true;
    } else {
        turnX = false;
    }
    if(turnX === true){
        return "X";
    } else {
        return "O";
    }
};

function winChecker(){

    for(let pattern of winPattern){
        let pos1Val = btns[pattern[0]].innerText;
        let pos2Val = btns[pattern[1]].innerText;
        let pos3Val = btns[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                anybodyWon = true;
                gameWon();
            }
        }
    }

}

function gameWon(){
    for (const btn of btns) {
        btn.disabled = true;
    }

    slide.classList.add("blur");
    slide.style.pointerEvents = "none";

    won.style.display = "flex";
    wonHeading.innerHTML = checkTurn() + " won the game!";
}

const resetGame = () => {
    turnX = 0;
    countTrack = 0;
    anybodyWon = false;

    let i = 0;
    for (const btn of btns) {
        btn.disabled = false;
        btn.innerHTML = "";
        btn.style.color = "rgba(128, 128, 128, 0.271)";

        isBtnClicked[i++] = false;
    }

    slide.classList.remove("blur");
    slide.style.pointerEvents = "auto";

    won.style.display = "none";

}

btns.forEach(
   
    (btn,index) => {

        btn.addEventListener("mouseover",
            () => {
                if(!isBtnClicked[index] && !anybodyWon){
                    btn.innerText = checkTurn();
                }               
            }
        );

        btn.addEventListener("mouseleave", 
            function() {
                if(!isBtnClicked[index] && !anybodyWon){
                    btn.innerText = "";
                }  
            }
        );

        btn.addEventListener("click",
            () => {
                btn.innerText = checkTurn();
                btn.style.color = "white";
                btn.disabled = true;
                isBtnClicked[index] = true;

                if(countTrack > 2){
                    winChecker();
                }

                countTrack++;
            }
        );

    }

);

restart.addEventListener("click", resetGame);
wonButton.addEventListener("click", resetGame);