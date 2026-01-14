let runningTotal = 0;
let buffer = "0";
let previousOperator = null;

const screen = document.querySelector(".screen");

function buttonClick(value) {
    if (!isNaN(value) || value === ".") {
        handleNumber(value);
    } else {
        handleSymbol(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case "C":
            buffer = "0";
            runningTotal = 0;
            previousOperator = null;
            break;

        case "=":
            if (previousOperator === null) return;
            flushOperation(parseFloat(buffer));
            buffer = String(runningTotal);
            runningTotal = 0;
            previousOperator = null;
            break;

        case "←":
            if (buffer.length === 1) {
                buffer = "0";
            } else {
                buffer = buffer.slice(0, -1);
            }
            break;

        case "+":
        case "−":
        case "×":
        case "÷":
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    if (buffer === "0") return;

    const number = parseFloat(buffer);

    if (runningTotal === 0) {
        runningTotal = number;
    } else {
        flushOperation(number);
    }

    previousOperator = symbol;
    buffer = "0";
}

function flushOperation(number) {
    switch (previousOperator) {
        case "+":
            runningTotal += number;
            break;
        case "−":
            runningTotal -= number;
            break;
        case "×":
            runningTotal *= number;
            break;
        case "÷":
            runningTotal /= number;
            break;
    }
}

function handleNumber(value) {
    if (value === ".") {
        if (buffer.includes(".")) return; 
        buffer += ".";
        return;
    }

    if (buffer === "0") {
        buffer = value;
    } else {
        buffer += value;
    }
}

function init() {
    document
        .querySelector(".calc-buttons")
        .addEventListener("click", function (event) {
            buttonClick(event.target.innerText.trim());
        });
}

init();
