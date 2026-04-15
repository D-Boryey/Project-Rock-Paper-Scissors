const min = -1;
const max = 1;
let humanScore = 0;
let computerScore = 0;

function PlayGame() {
    for (let i = 0; i<=4; i++) {
        function getComputerChoice(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
        }

        const ComputerChoice = getComputerChoice(min, max);

        let computerPlay;

        if (ComputerChoice < 0) {
            computerPlay = "rock";
        } else if (ComputerChoice === 0) {
            computerPlay = "paper";
        } else {
            computerPlay = "scissors";
        }

        function getHumanChoice() {
            let humanPlay = window.prompt("Write your play: Rock, Paper or Scissors", "");
            return humanPlay.toLowerCase();
        }

        let humanPlay = getHumanChoice();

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
    }
    console.log("Player Points: " + humanScore + "  Computer Points: " + computerScore);
    if (humanScore === computerScore) {
        console.log("The game is a tie!");
    } else if (humanScore > computerScore) {
        console.log("Player Won the Game!");
    } else console.log("Computer Won the Game!");    
}

console.log(PlayGame());

