const min = -1;
const max = 1;
let humanScore = 0;
let computerScore = 0;
let humanPlay;
let computerPlay;

function PlayGame() {
        function getComputerChoice(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
        }

        const ComputerChoice = getComputerChoice(min, max);

        if (ComputerChoice < 0) {
            computerPlay = "rock";
        } else if (ComputerChoice === 0) {
            computerPlay = "paper";
        } else {
            computerPlay = "scissors";
        }

        function playRound(humanPlay,computerPlay) {
            if (humanPlay === computerPlay) return "It's a tie!";
            if (
                (humanPlay === "rock" && computerPlay === "scissors") ||
                (humanPlay === "paper" && computerPlay === "rock") ||
                (humanPlay === "scissors" && computerPlay === "paper")
            ) {
                humanScore++;
                return "Player Wins! ";
            } else {
                computerScore++;
                return "Computer Wins!"
            }       
        }
        console.log(playRound(humanPlay, computerPlay));
    
    console.log("Player Points: " + humanScore + "  Computer Points: " + computerScore);
    if (humanScore === computerScore) {
        console.log("The game is a tie!");
    } else if (humanScore > computerScore) {
        console.log("Player Won the Game!");
    } else console.log("Computer Won the Game!"); 

    if (humanScore === 5) {
        document.querySelector("#gameResult").textContent = ("Player Won!");
    } else if (computerScore === 5) {
        document.querySelector("#gameResult").textContent = ("Computer Won!");
    }
    
    document.querySelector("#gameRound").textContent = ("You played: " + humanPlay + " and Computer played: " + computerPlay);
    document.querySelector("#humanScore").textContent = ("Player Points: " + humanScore);
    document.querySelector("#computerScore").textContent = ("Computer Points: " + computerScore);
}

document.querySelector("#rock").addEventListener("click", () => {
    humanPlay = "rock"
    PlayGame();
});

    document.querySelector("#paper").addEventListener("click", () => {
    humanPlay = "paper"
    PlayGame();
});

    document.querySelector("#scissors").addEventListener("click", () => {
    humanPlay = "scissors"
    PlayGame();
});




    
