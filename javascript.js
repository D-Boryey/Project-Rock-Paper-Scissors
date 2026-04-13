const min = -1;
const max = 1;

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

let humanScore = 0;
let computerScore = 0;

function playRound(humanPlay,computerPlay) {
    if (humanPlay === computerPlay) return "It's a tie!";
    if (
        (humanPlay === "rock" && computerPlay === "scissors") ||
        (humanPlay === "paper" && computerPlay === "rock") ||
        (humanPlay === "scissors" && computerPlay === "paper")
    ) {
        humanScore++;
        return "Player Wins!";
    } else {
        computerScore++;
        return "Computer Wins!"
    }       
}

console.log(playRound(humanPlay, computerPlay));