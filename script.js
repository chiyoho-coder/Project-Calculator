function add(a, b) {
    return a + b;
}

function add(a, b) {
    return a - b 
}

function add(a, b) {
    return a * b
}

function add(a, b) {
    if (b === 0) return ERROR /0;
    return a / b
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