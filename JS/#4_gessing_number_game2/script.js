// The game starts when the Play button is clicked
const playBtn = document.getElementById("playBtn");
playBtn.addEventListener("click", playGame);

function playGame(){

    const minNum = 1;
    const maxNum = 100;
    const maxAttempts = 10;
    const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

    let won = false;

    for(let attempt = 1; attempt <= maxAttempts; attempt++){

        let guess = window.prompt(`Attempt ${attempt} of ${maxAttempts}\nGuess a number between ${minNum} - ${maxNum}`);
        guess = Number(guess);

        // continue: skip the rest of this round (the attempt is lost)
        if(isNaN(guess) || guess < minNum || guess > maxNum){
            window.alert("Not a valid number! You lost this attempt");
            continue;
        }

        if(guess < answer){
            window.alert("TOO LOW!");
        }
        else if(guess > answer){
            window.alert("TOO HIGH!");
        }
        else{
            window.alert(`CORRECT! The answer was ${answer}. It took you ${attempt} attempts`);
            won = true;
            break; // break: stop the loop, the game is finished
        }
    }

    if(won === false){
        window.alert(`GAME OVER! The answer was ${answer}`);
    }
}