const display = document.querySelector('#display');

let currentInput = '0';

function updateDisplay() {
  display.textContent = currentInput;
}

function inputDigit(digit) {
    if (currentInput === '0') {
        currentInput = digit;
    } else {
        currentInput += digit;
    }
    updateDisplay();
}