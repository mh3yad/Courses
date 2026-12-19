//domcument

let countVar = 0;
document.getElementById("increase").addEventListener(
    "click",
    function () {
        countVar++;
        document.getElementById("counter").textContent = countVar;
    }
)