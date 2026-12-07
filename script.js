const choices = ["rock", "paper", "scissors"];
const readline = require("readline");

let humanScore = 0;
let computerScore = 0;
let score = 0;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function prompt(question) {
    return new Promise(resolve => {
        rl.question(question, answer => {
            resolve(answer);
        });
    });
}

function getComputerChoice() {
    let choice = choices[Math.floor(Math.random() * choices.length)];
    return choice;
}

async function getUserChoice() {
    console.log("Choose one of the following:");
    for (let choice of choices) {
        console.log("-" + choice);
    }
    let choice = await prompt("--> ");
    choice = choice.toLowerCase().trim()
    return choice;
}

function checkWinner(userChoice, computerChoice) {
    if (userChoice == "rock") {
        if (computerChoice == "rock") {
                console.log("That's a tie😐");
                console.log("The score is still the same");
        } else if (computerChoice == "paper") {
                console.log("You lose😞");
                computerScore++;
        } else {
                console.log("You WIN🎉🎉🎊");
                humanScore++;
        }
    } else if (userChoice == "paper") {
        if (computerChoice == "rock") {
                console.log("You WIN🎉🎉🎊");
                humanScore++;
        } else if (computerChoice == "paper") {
                console.log("That's a tie😐");
                console.log("The score is still the same");
        } else {
                console.log("You lose😞");
                computerScore++;
        }
    } else if (userChoice == "scissors") {
        if (computerChoice == "rock") {
            console.log("You lose😞");
            computerScore++;
        } else if (computerChoice == "paper") {
            console.log("You WIN🎉🎉🎊");
            humanScore++;
        } else {
            console.log("That's a tie😐");
            console.log("The score is still the same");
        }
    } else {
        console.log("Invalid Choice!");
    }
}

async function resetScore() {
    if (humanScore > computerScore) {
        score = humanScore;
    } else {
        score = computerScore;
    }
    if (score >= 5 && humanScore + computerScore % 2 != 0) {
        let answer = await prompt("Do you want to reset score? (y/n) ");
        if (answer == "y") {
            humanScore = 0;
            computerScore = 0;
            console.log("Score reset successfully!")
        }
    }
}

async function game() {
    let userChoice = await getUserChoice();
    let computerChoice = getComputerChoice();
    console.log("You chose: " + userChoice);
    console.log("Computer chose: " + computerChoice);
    checkWinner(userChoice, computerChoice);
    console.log("Your score: " + humanScore);
    console.log("Computer's score: " + computerScore);
    await resetScore();
}

async function main(){
    while (true) {
        await game();
        for (let i = 0; i < 3; i++) {
            console.log("");
        }
        let answer = await prompt("Do you want to play again? (y/n) ");
        if (answer.toLowerCase().trim() == "n") {
            break;
        }
    }
    rl.close()
    console.log("Thanks for playing!");
}

main()