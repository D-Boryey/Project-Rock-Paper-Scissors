const min = -1;
const max = 1;
let humanScore = 0;
let computerScore = 0;
let humanPlay;
let computerPlay;
let tie = 0;
let win = 0;
let loss = 0;
let result = "";
let resultSubtext = "";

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

        function resetChoiceClasses() {
        const pChoice = document.querySelector("#p-choice");
        const cChoice = document.querySelector("#c-choice");
        const scoreboard = document.querySelector(".scoreboard");
        const h1 = document.querySelector(".h1");
        pChoice.classList.remove("tie", "p-win", "p-loss");
        cChoice.classList.remove("tie", "c-win", "c-loss");
        scoreboard.classList.remove("tie", "scoreboard-win", "scoreboard-loss");
        h1.classList.remove("tie", "h1-win", "h1-loss");
        }

        function playRound(humanPlay,computerPlay) {
            resetChoiceClasses();

            if (humanPlay === computerPlay) {
                tie++; 
                document.querySelector("#c-choice").classList.toggle("tie");
                document.querySelector("#p-choice").classList.toggle("tie");
                document.querySelector(".scoreboard").classList.toggle("tie");
                return {
                    result: ("It's a tie!"),
                    resultSubtext: ("Both played the Same")
                }
            }
            if (
                (humanPlay === "rock" && computerPlay === "scissors") ||
                (humanPlay === "paper" && computerPlay === "rock") ||
                (humanPlay === "scissors" && computerPlay === "paper")
            ) {
                humanScore++;
                win++;
                document.querySelector("#c-choice").classList.toggle("c-loss");
                document.querySelector("#p-choice").classList.toggle("p-win");
                document.querySelector(".scoreboard").classList.toggle("scoreboard-win");
                document.querySelector(".h1").classList.toggle("h1-win");
                return { 
                    result: ("Player Won!"),
                    resultSubtext: (humanPlay + " beats " + computerPlay)
                }
            } else {
                computerScore++;
                loss++;
                document.querySelector("#c-choice").classList.toggle("c-win");
                document.querySelector("#p-choice").classList.toggle("p-loss");
                document.querySelector(".scoreboard").classList.toggle("scoreboard-loss");
                document.querySelector(".h1").classList.toggle("h1-loss");
                return {
                    result: ("Computer Won!"),
                    resultSubtext: (computerPlay + " beats " + humanPlay)
                }
            }       
        }
        const roundResult = playRound(humanPlay, computerPlay);
        result = roundResult.result;
        resultSubtext = roundResult.resultSubtext;
    
    if (humanPlay === "rock") {document.querySelector("#p-choice").textContent = ("🪨");}
    if (humanPlay === "paper") {document.querySelector("#p-choice").textContent = ("📄");}
    if (humanPlay === "scissors") {document.querySelector("#p-choice").textContent = ("✂️");}

    if (computerPlay === "rock") {document.querySelector("#c-choice").textContent = ("🪨");}
    if (computerPlay === "paper") {document.querySelector("#c-choice").textContent = ("📄");}
    if (computerPlay === "scissors") {document.querySelector("#c-choice").textContent = ("✂️");}

    document.querySelector("#p-score").textContent = (humanScore);
    document.querySelector("#c-score").textContent = (computerScore);

    document.querySelector("#stat-win").textContent = (win + " wins");
    document.querySelector("#stat-draw").textContent = (tie + " draws");
    document.querySelector("#stat-loss").textContent = (loss + " losses");

    document.querySelector("#result-subtext").textContent = (resultSubtext);
    document.querySelector("#result-text").textContent = (result);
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

function resetGame() {

    humanScore = 0;
    computerScore = 0;
    win = 0;
    loss = 0;
    tie = 0;
    result = "";
    resultSubtext = "";

    document.querySelector("#p-score").textContent = "0";
    document.querySelector("#c-score").textContent = "0";

    document.querySelector("#stat-win").textContent = "0 wins";
    document.querySelector("#stat-draw").textContent = "0 draws";
    document.querySelector("#stat-loss").textContent = "0 losses";

    document.querySelector("#result-text").textContent = "-";
    document.querySelector("#result-subtext").textContent = "Make your choice";

    document.querySelector("#p-choice").textContent = "🤜";
    document.querySelector("#c-choice").textContent = "🤜";

    const pChoice = document.querySelector("#p-choice");
    const cChoice = document.querySelector("#c-choice");
    const scoreboard = document.querySelector(".scoreboard");
    const h1 = document.querySelector(".h1");

    pChoice.classList.remove("tie", "p-win", "p-loss");
    cChoice.classList.remove("tie", "c-win", "c-loss");
    scoreboard.classList.remove("tie", "scoreboard-win", "scoreboard-loss");
    h1.classList.remove("tie", "h1-win", "h1-loss");
}

document.querySelector(".restart").addEventListener("click", resetGame);
