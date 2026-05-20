const outputScreen = document.getElementById('output');
const historyScreen = document.getElementById('history');

let currentInput = '';
let currentEquation = '';
let resetOnNextInput = false;

function appendNumber(num) {
    if (resetOnNextInput) {
        currentInput = '';
        resetOnNextInput = false;
    }
    if (num === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && num !== '.') currentInput = '';
    
    currentInput += num;
    currentEquation += num;
    updateDisplay();
}

function appendOperator(op) {
    if (currentEquation === '' && op !== '-') return;
    
    // Check if the last character is an operator
    const lastChar = currentEquation.slice(-1);
    if (['+', '-', '*', '/','%'].includes(lastChar)) {
        currentEquation = currentEquation.slice(0, -1) + op;
    } else {
        currentEquation += op;
    }
    
    currentInput = '';
    resetOnNextInput = false;
    updateDisplay();
}

function clearScreen() {
    currentInput = '';
    currentEquation = '';
    outputScreen.innerText = '0';
    historyScreen.innerText = '';
}

function deleteLast() {
    if (resetOnNextInput) return;
    currentEquation = currentEquation.slice(0, -1);
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
    if (currentEquation === '') outputScreen.innerText = '0';
}

function updateDisplay() {
    outputScreen.innerText = currentInput || currentEquation || '0';
    historyScreen.innerText = currentEquation.replace(/\*/g, '×').replace(/\//g, '÷');
}

function calculate() {
    if (currentEquation === '') return;
    try {
        // Evaluate logic securely
        let result = eval(currentEquation);
        
        // Handle floating point accuracy limits (e.g., 0.1 + 0.2)
        if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(8));
        }
        
        outputScreen.innerText = result;
        historyScreen.innerText = currentEquation.replace(/\*/g, '×').replace(/\//g, '÷') + ' =';
        currentEquation = result.toString();
        currentInput = result.toString();
        resetOnNextInput = true;
    } catch (error) {
        outputScreen.innerText = 'Error';
        currentEquation = '';
        currentInput = '';
    }
}

// Keyboard Support Extensions
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') appendNumber(e.key);
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearScreen();
});