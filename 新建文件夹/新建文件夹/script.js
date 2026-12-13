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

document.querySelectorAll('.btn').forEach(function(button) {
    button.addEventListener('click', function() {
        const value = button.dataset.value;

        if(value && value>= '0' && value <= '9') {
            inputDigit(value);
        }
    });
});