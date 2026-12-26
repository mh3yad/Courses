let generateBtn = document.getElementById("myButton");

let label1 = document.getElementById("label1");
let label2 = document.getElementById("label2");
let label3 = document.getElementById("label3");

let max = 100;

generateBtn.addEventListener(
    'click',
    function () { 
        let random = Math.floor(Math.random() * max + 1);
        label1.textContent = random;

        random = Math.floor(Math.random() * max + 1);
        label2.textContent = random;


        random = Math.floor(Math.random() * max + 1);
        label3.textContent = random;
    }
)