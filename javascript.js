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
    computerPlay = "Rock";
} else if (ComputerChoice === 0) {
    computerPlay = "Paper";
} else {
    computerPlay = "Scissors";
}

console.log(computerPlay);