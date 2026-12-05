// COUNTER PROGRAM
const counterLabel = document.getElementById('countLabel');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');



let count = 0;

increaseBtn.addEventListener("click",

    function ()
    {
        count++;
        counterLabel.textContent = count;
    }

);

decreaseBtn.addEventListener("click",

    function ()
    {
        count--;
        counterLabel.textContent = count;
    }
)

resetBtn.addEventListener("click",
    function ()
    {
        count = 0;
        counterLabel.textContent = count;
    }
)