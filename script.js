const display = document.getElementById("calc-display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

function updateDisplay() {
    display.value = currentInput;
}

function calculate() {
    try {
        currentInput = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(currentInput);
        currentInput = result.toString();
        updateDisplay();
    } catch {
        currentInput = "Error";
        updateDisplay();
    }
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (value === "AC") {
            currentInput = "";
        } 
        else if (value === "DEL") {
            currentInput = currentInput.slice(0, -1);
        } 
        else if (value === "=") {
            calculate();
        } 
        else {
            currentInput += value;
        }
        updateDisplay();
    });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        currentInput += e.key;
        updateDisplay();
    } 
    else if (e.key === "Enter") {
        calculate();
    } 
    else if (e.key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    } 
    else if (e.key.toLowerCase() === "c") {
        currentInput = "";
        updateDisplay();
    }
});
