
/* =====================================
   1. ESTADO DEL JUEGO
===================================== */

// Puntuaciones de cada jugador.
let humanScore = 0;
let computerScore = 0;

// Indica si la partida ha terminado.
let gameOver = false;

// Puntuación necesaria para ganar.
const winningScore = 5;


/* =====================================
   2. SELECCIONAR ELEMENTOS DEL DOM
===================================== */

// Seleccionamos los tres botones de elección.
const choiceButtons = document.querySelectorAll(".choice");

// Elementos donde mostraremos las puntuaciones.
const humanScoreDisplay = document.querySelector("#human-score");
const computerScoreDisplay = document.querySelector("#computer-score");

// Elementos donde mostraremos los resultados.
const roundResult = document.querySelector("#round-result");
const gameResult = document.querySelector("#game-result");

// Botón para reiniciar la partida.
const resetButton = document.querySelector("#reset-button");


/* =====================================
   3. ELECCIÓN DE LA COMPUTADORA
===================================== */

function getComputerChoice() {
    // Opciones disponibles.
    const options = ["rock", "paper", "scissors"];

    // Devolvemos una opción aleatoria.
    return options[Math.floor(Math.random() * options.length)];
}


/* =====================================
   4. EJECUTAR UNA RONDA
===================================== */

function playRound(humanChoice, computerChoice) {
    // Eliminamos el estado visual de la ronda anterior.
    roundResult.classList.remove("win", "lose", "tie");


    // Comparamos las elecciones.
    if (humanChoice === computerChoice) {

        roundResult.textContent = "It's a tie!";
        roundResult.classList.add("tie");

    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {

        // Gana el jugador.
        humanScore++;
        roundResult.textContent =
            `You win! ${humanChoice} beats ${computerChoice}!`;
        roundResult.classList.add("win");

    } else {

        // Gana la computadora.
        computerScore++;
        roundResult.textContent =
            `Computer wins! ${computerChoice} beats ${humanChoice}!`;
        roundResult.classList.add("lose");
    }

    // Actualizamos los marcadores en el HTML.
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;

    // Comprobamos si alguien ha ganado la partida.
    if (humanScore === winningScore || computerScore === winningScore) {

        gameOver = true;

        // Mostramos el ganador.
        if (humanScore === winningScore) {
            gameResult.textContent = "Congratulations! You won the game!";
        } else {
            gameResult.textContent = "Computer wins the game!";
        }
        // Desactivamos los botones al terminar.
        choiceButtons.forEach(button => {
            button.disabled = true;
        });
    }
}


/* =====================================
   5. EVENTOS DE LOS BOTONES DE ELECCIÓN
===================================== */

// Recorremos los tres botones y escuchamos sus clics.
choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Si la partida terminó, no permitimos otra ronda.
        if (gameOver) return;

        // Obtenemos la elección del jugador desde data-choice.
        const humanChoice = button.dataset.choice;

        // Obtenemos la elección aleatoria de la computadora.
        const computerChoice = getComputerChoice();

        // Ejecutamos la ronda.
        playRound(humanChoice, computerChoice);
    });
});


/* =====================================
   6. REINICIAR LA PARTIDA
===================================== */

function resetGame() {

    // Reiniciamos las puntuaciones.
    humanScore = 0;
    computerScore = 0;

    // Permitimos comenzar una nueva partida.
    gameOver = false;
    // Reactivamos los botones al reiniciar.
    choiceButtons.forEach(button => {
        button.disabled = false;
    });
    // Actualizamos los marcadores.
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;

    // Restauramos los mensajes iniciales.
    roundResult.textContent = "Choose your move to start!";
    gameResult.textContent = "";
    //Eliminar el color anterior al reiniciar:
    roundResult.classList.remove("win", "lose", "tie");

}

// Escuchamos el clic del botón de reinicio.
resetButton.addEventListener("click", resetGame);
