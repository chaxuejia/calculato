let result = document.getElementById('result');
let history = document.getElementById('history');
let currentInput = '0';
let previousInput = '';
let operation = null;

function appendNumber(num) {
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else if (num === '.' && currentInput.includes('.')) {
        return;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operation !== null && previousInput !== '') {
        calculate();
    }
    previousInput = currentInput;
    operation = op;
    currentInput = '0';
    updateHistory();
}

function calculate() {
    if (operation === null || previousInput === '') {
        return;
    }
    
    let num1 = parseFloat(previousInput);
    let num2 = parseFloat(currentInput);
    let output = 0;
    
    switch (operation) {
        case '+':
            output = num1 + num2;
            break;
        case '-':
            output = num1 - num2;
            break;
        case '*':
            output = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                result.textContent = '错误';
                currentInput = '0';
                previousInput = '';
                operation = null;
                history.textContent = '';
                return;
            }
            output = num1 / num2;
            break;
    }
    
    currentInput = output.toString();
    previousInput = '';
    operation = null;
    history.textContent = '';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    result.textContent = '0';
    history.textContent = '';
}

function deleteChar() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function updateDisplay() {
    result.textContent = currentInput;
}

function updateHistory() {
    history.textContent = previousInput + ' ' + operation;
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*') {
        appendOperator(key);
    } else if (key === '/') {
        appendOperator('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteChar();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});