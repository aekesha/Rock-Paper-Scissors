let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function getHumanChoice() {
    const choice = prompt("What is your choice?");
    return choice;
}

function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    if (human === computer) {
        return "Draw";
    }

    if (
        (human === "rock" && computer === "scissors") ||
        (human === "scissors" && computer === "paper") ||
        (human === "paper" && computer === "rock")
    ) {
        humanScore++;
        return "Human Wins";
    }
    computerScore++;
    return "Computer Wins"
}

function playGame() {
    for (let i = 1; i <= 5; i++){
    console.log(`Round ${i}`);

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    const result = playRound(humanSelection, computerSelection);
    console.log(result);
    console.log(`Current score - Human: ${humanScore} | Computer: ${computerScore}`);
}

    console.log("GAME OVER");
    if (humanScore > computerScore) {
        console.log("Congratulations You Won The Game!");
    } else if (computerScore > humanScore) {
        console.log("The loser lost to the computer");
    } else {
        console.log("The loser drew with the computer");
    }
}
playGame();