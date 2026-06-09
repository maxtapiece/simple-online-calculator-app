// Get references to DOM elements
const operationDisplay = document.getElementById('operation');
const resultDisplay = document.getElementById('result');
const clearBtn = document.getElementById('clearBtn');
const buttons = document.querySelectorAll('.btn');

// State variables
let currentInput = '0';
let expression = '';
let shouldResetScreen = false;

// Function to update the calculator display
function updateDisplay() {
    operationDisplay.textContent = expression;
    resultDisplay.textContent = currentInput;

    if (expression !== '' && !shouldResetScreen) {
        clearBtn.textContent = 'C';
    } else {
        clearBtn.textContent = 'AC';
    }
}

function handleInput(value) {
    // all calculator logic goes here
    // Handle number buttons
if (!isNaN(value)) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = value;
        shouldResetScreen = false;
    } else {
        currentInput += value;
    }

    updateDisplay();
}

// Handle decimal point
if (value === '.') {
    if (shouldResetScreen) {
        currentInput = '0.';
        shouldResetScreen = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }

    updateDisplay();
}

// Handle clear buttons
if (value === 'AC') {
    currentInput = '0';
    expression = '';
    shouldResetScreen = false;

    updateDisplay();
}

if (value === 'C') {
    currentInput = '0';
    updateDisplay();
}

// Handle operator buttons
if (
    value === '+' ||
    value === '-' ||
    value === '×' ||
    value === '÷'
) {

    // If user clicks an operator after getting a result, start a new expression with the result
    if (shouldResetScreen) {
    expression = currentInput + ' ' + value;
    shouldResetScreen = false;
    currentInput = '0';
    updateDisplay();
    return;
}
    expression = currentInput + ' ' + value;
    currentInput = '0';

    updateDisplay();
}

// Handle equals button
if (value === '=') {
    const finalExpression = expression + ' ' + currentInput;

    const safeExpression = finalExpression
        .replace(/×/g, '*')
        .replace(/÷/g, '/');

    const answer = Function(`return ${safeExpression}`)();

    if (!isFinite(answer)) {
    currentInput = 'Error';
    expression = '';
    shouldResetScreen = true;
    updateDisplay();
    return;
}

// Format the answer to avoid long decimals
    expression = finalExpression + ' =';
    currentInput = Number.isInteger(answer)
    ? answer.toString()
    : parseFloat(answer.toFixed(8)).toString();
    shouldResetScreen = true;

    updateDisplay();
}

// Handle plus/minus and percentage buttons

if (value === '+/-') {
    currentInput = (parseFloat(currentInput) * -1).toString();

    updateDisplay();
}

if (value === '%') {
    currentInput = (parseFloat(currentInput) / 100).toString();

    updateDisplay();
}
}

// Add event listeners to all buttons
buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.textContent.trim();
        handleInput(value);
    });
});

// Handle keyboard input
document.addEventListener('keydown', function (e) {
    let key = e.key;

    if (!isNaN(key)) {
        handleInput(key);
    }

    if (key === '.') {
        handleInput('.');
    }

    if (key === '+') {
        handleInput('+');
    }

    if (key === '-') {
        handleInput('-');
    }

    if (key === '*') {
        handleInput('×');
    }

    if (key === '/') {
        e.preventDefault();
        handleInput('÷');
    }

    if (key === 'Enter') {
        handleInput('=');
    }

    if (key === 'Escape') {
        handleInput('AC');
    }

    if (key === 'Backspace') {
        handleInput('C');
    }
});


// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
});