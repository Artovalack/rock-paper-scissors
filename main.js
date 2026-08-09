const head = document.querySelector('h1');
const humanScoreCount = document.querySelector('#human-score');
const computerScoreCount = document.querySelector('#computer-score');
const humanImage = document.querySelector('#human-image');
const computerImage = document.querySelector('#computer-image');
const rockBtn = document.querySelector('#rock');
const paperBtn = document.querySelector('#paper');
const scissorsBtn = document.querySelector('#scissors');
const container = document.querySelector('#choices-container');

let choices = [];
let humanChoice;
let humanScore = 0;
let computerScore = 0;
let total = 5;
let roundCount = 1;

function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3);
        switch (computerChoice) {
            case 0:
                computerImage.setAttribute('src', 'images/rock.jpg');
                return 'rock';
            case 1:
                computerImage.setAttribute('src', 'images/paper.jpeg');
                return 'paper';
            case 2:
                computerImage.setAttribute('src', 'images/scissors.jpg');
                return 'scissors';
        }
}

container.addEventListener('click', (event) => {
    playRound();
});


function playRound(computerChoice) {
    if (roundCount === 6) {
        head.textContent = 'Game Over';
    } else {
        let target = event.target;
        
        switch (target.id) {
            case 'rock':
                humanChoice = 'rock';
                humanImage.setAttribute('src', 'images/rock.jpg');
                break;
            case 'paper':
                humanChoice = 'paper';
                humanImage.setAttribute('src', 'images/paper.jpeg');
                break;
            case 'scissors':
                humanChoice = 'scissors';
                humanImage.setAttribute('src', 'images/scissors.jpg');
                break;
        }
        
        computerChoice = getComputerChoice();
        choices.push(humanChoice);
        choices.push(computerChoice);
        let winner;
        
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
        }
    
        switch (true) {
            case (humanChoice === winner):
                head.textContent = `You Win! ${choices[0]} beats ${choices[1]}!`;
                console.log('working 1')
                humanScore++;
                break;
            case (computerChoice === winner):
                head.textContent = `You Lose! ${choices[1]} beats ${choices[0]}!`;
                console.log('working 2')
                computerScore++;
                break;
            default:
                console.log('this works')
                head.textContent = `The game is a Draw!`;
                break;
        }
    
        humanScoreCount.textContent = `Score: ${humanScore}`;
        computerScoreCount.textContent = `Score: ${computerScore}`;
        choices.splice(0, 2);
        roundCount++;
    }

}
