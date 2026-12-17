let userScore = 0;
let compScore = 0;


const choices = document.querySelectorAll(".choise");
const msg = document.querySelector("#msg");

const userSc = document.querySelector("#user-sc");
const compSc = document.querySelector("#comp-sc");

const genCompChoice = () => {
    //rock paper scissors
    let option = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return option[randIdx]
}

const drawGame = () => {
    msg.innerText = "GAME WAS DRAW.PLAY AGAIN!";
    msg.style.backgroundColor = "#081b31";
}

const showWin = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userSc.innerText = userScore;
        msg.innerText = "YOU ARE WINNER!";
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compSc.innerText = compScore;
        msg.innerText = "YOU ARE LOSE!";
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("user choice=", userChoice);//user
    //computer choice
    const compChoice = genCompChoice();
    console.log("comp choice=", compChoice);//comp

    if (userChoice === compChoice) {
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //scissors, paper;
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock ,scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //rock,paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWin(userWin, userChoice, compChoice);
    }

}


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});