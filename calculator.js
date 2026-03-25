let history = [];

// Function to add calculation to history
function addToHistory(num1, num2, operator, result) {
    let record = {
        operand1: num1,
        operand2: num2,
        operator: operator,
        result: result
    };

    history.push(record);
}
// Addition
function add(a, b) {
    let result = a + b;
    addToHistory(a, b, "+", result);
    return result;
}

// Subtraction
function subtract(a, b) {
    let result = a - b;
    addToHistory(a, b, "-", result);
    return result;
}

// Multiplication
function multiply(a, b) {
    let result = a * b;
    addToHistory(a, b, "*", result);
    return result;
}

// Division
function divide(a, b) {
    if (b === 0) {
        console.log("Error: Cannot divide by zero");
        return null;
    }

    let result = a / b;
    addToHistory(a, b, "/", result);
    return result;
}


// To show History


function showHistory() {
    if (history.length === 0) {
        console.log("No calculations yet.");
        return;
    }

    console.log("Calculation History:");

    history.forEach((item, index) => {
        console.log(
            `${index + 1}: ${item.operand1} ${item.operator} ${item.operand2} = ${item.result}`
        );
    });
}

// To Clear History


function clearHistory() {
    history = [];
    console.log("History cleared.");
}

// Testing the Calculator

console.log("Results:");
console.log(add(5, 10));
console.log(subtract(100, 40));
console.log(multiply(50, 60));
console.log(divide(125, 2));

console.log("\n");

showHistory();
