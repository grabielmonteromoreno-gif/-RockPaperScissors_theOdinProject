
let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];


    return options[Math.floor(Math.random() * options.length)];
}

function getHumanChoice() {
    let result;
    do {
        const message = "write one of the following words: rock, paper, scissors "
        result = prompt(message, "rock");


        if (result === null) return null;
        result = result.trim().toLowerCase();
    }
    while (result === "" || (result !== "rock" && result !== "paper"
        && result !== "scissors"))

    return result;
}

function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    console.log("Human:", human);
    console.log("Computer:", computer);

    if (human === computer) {

        console.log("It's a tie!");
    } else if ((human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")) {

        humanScore++;

        console.log(`You win! the ${human} beats ${computer}!`);
    } else {
        computerScore++;

        console.log(`Computer's Win! the ${computer} beats ${human}!`);
    }


}
function playGame() {
    humanScore = 0;
    computerScore = 0;
    for (let i = 0; i < 5; i++) {

        console.log(`--- Round ${i + 1} ---`);

        const humanChoice = getHumanChoice();

        if (humanChoice === null) {
            console.log("Game cancelled by player");
            return;
        }

        const computerChoice = getComputerChoice();



        playRound(humanChoice, computerChoice);
    }

    console.log("Final score:");
    console.log(`Human: ${humanScore}`);
    console.log(`Computer: ${computerScore}`);

    if (humanScore === computerScore) {
        console.log("It's a tie!");
    } else if (humanScore < computerScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("You win the game!");
    }
}
