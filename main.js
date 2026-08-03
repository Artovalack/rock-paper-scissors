let choices = [];
let humanScore = 0;
let computerScore = 0;
let total = 5;

function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3);
        switch (computerChoice) {
            case 0:
                return 'rock'
            case 1:
                return 'paper'
            case 2:
                return 'scissors'
        }
}

function getHumanChoice() {
    return prompt('rock, paper, or scissors?:').toLowerCase();

}

function playRound(humanChoice, computerChoice) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    choices.push(humanChoice);
    choices.push(computerChoice);
    let winner;
    let winOrLose;
    let comment;

    console.log(humanChoice, computerChoice);
    console.log(choices);
    
    switch (true) {
        case (choices.includes('rock') && choices.includes('paper')):
            winner = 'paper'
            console.log('paper');
            break;
        case (choices.includes('paper') && choices.includes('scissors')):
            winner = 'scissors'
            console.log('scissors');
            break;
        case (choices.includes('scissors') && choices.includes ('rock')):
            winner = 'rock'
            console.log('rock');
            break;
        default:
            console.log('Tie')
            return;
    }

    switch (true) {
        case (humanChoice === winner):
            console.log(`You Win! ${choices[0]} beats ${choices[1]}!`);
            humanScore++;
            break;
        case (humanChoice === winner && computerChoice === winner):
            console.log(`The game is a Draw!`);
            break;
        default:
            console.log(`You Lose! ${choices[1]} beats ${choices[0]}!`);
            computerScore++;
            break;
    }

}

function playGame() {
    let i = 0;

    while (i < total) {
        playRound();
        console.log(`Human Score: ${humanScore}, Computer Score: ${computerScore}`)
        choices.splice(0, 2);
        i++;
    }

}

playGame();