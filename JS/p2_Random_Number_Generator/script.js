// RANDOM NUMBER GENERATOR

const myButton = document.getElementById("myButton");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");

const min = 1;
const max = 114;

let randomNum1;
let randomNum2;
let randomNum3;


let randomNum;
let sowar = [];

myButton.onclick = function () {
    randomNum = Math.floor(Math.random() * max) + min;
    while (sowar.includes(randomNum)) {
        randomNum = Math.floor(Math.random() * max) + min;
    }
    randomNum1 = randomNum;
    sowar.push(randomNum);

    randomNum = Math.floor(Math.random() * max) + min;
    while (sowar.includes(randomNum)) {
        randomNum = Math.floor(Math.random() * max) + min;
    }
    randomNum2 = randomNum;
    sowar.push(randomNum);


    randomNum = Math.floor(Math.random() * max) + min;
    while (sowar.includes(randomNum)) {
        randomNum = Math.floor(Math.random() * max) + min;
    }

    randomNum3 = randomNum;
    sowar.push(randomNum);

    label1.textContent = randomNum1;
    label2.textContent = randomNum2;
    label3.textContent = randomNum3;
    console.log(sowar);
}

