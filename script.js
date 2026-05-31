function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "Error: /0";
    return a / b;
}

let firstNumber = "";
let operator = "";
let secondNumber = "";

function operate(op, a, b) {
    a = Number(a);
    b = Number(b);
    switch (op) {
        case "+": return add(a, b);
        case "-": return subtract(a, b);
        case "*": return multiply(a, b);
        case "/": return divide(a, b);
        default: return null;
    }
}

const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");

let shouldResetDisplay = false;

// decimal rounding function
function roundResult(number) {
    return Math.round(number * 1000) / 1000;
}

// Handling when pressing number buttons
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (display.textContent === "0" || shouldResetDisplay) {
            display.textContent = "";
            shouldResetDisplay = false;
        }
        
        if (button.value === "." && display.textContent.includes(".")) return;
        
        display.textContent += button.value;
    });
});

// Handling when operator buttons are pressed (+, -, *, /)
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (operator !== "" && !shouldResetDisplay) {
            secondNumber = display.textContent;
            let result = operate(operator, firstNumber, secondNumber);
            display.textContent = roundResult(result);
            firstNumber = display.textContent;
        } else {
            firstNumber = display.textContent;
        }
        
        operator = button.value;
        shouldResetDisplay = true;
    });
});

// Handling when a button is pressed '='
equalsButton.addEventListener("click", () => {
    if (operator === "" || shouldResetDisplay) return;

    secondNumber = display.textContent;
    let result = operate(operator, firstNumber, secondNumber);

    if (typeof result === "number") {
        display.textContent = roundResult(result);
    } else {
        dispplay.textContent = result;
    }

    firstNumber = display.textContent;
    operator = "";
    shouldResetDisplay = true;
});

// Clear button (C) - Deletes all data
clearButton.addEventListener("click", () => {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    display.textContent = "0";
    shouldResetDisplay = false;
});

const backspaceButton = document.querySelector(".backspace");
backspaceButton.addEventListener("click", () => {
    if (shouldResetDisplay) return;
    display.textContent = display.textContent.slice(0, -1);
    if (display.textContent === "") display.textContent = "0";
});

window.addEventListener("keydown", (e) => {
    if (e.key >= 0 && e.key <= 9 || e.key === ".") {
        const btn = Array.from(numberButtons).find(b => b.value === e.key);
        if (btn) btn.click();
    }
    if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
        const btn = Array.from(operatorButtons).find(b => b.value === e.key);
        if (btn) btn.click();
    }
    if (e.key === "Enter" || e.key === "=") {
        equalsButton.click();
    }
    if (e.key === "Backspace") {
        backspaceButton.click();
    }
    if (e.key === "Escape") {
        clearButton.click();
    }
});