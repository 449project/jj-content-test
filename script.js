const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value') || button.id;

        if (button.classList.contains('number')) {
            currentInput += value;
            display.value = currentInput;
        } else if (button.classList.contains('operator')) {
            if (currentInput !== '') {
                if (previousInput !== '' && operator !== '') {
                    calculate();
                }
                operator = value;
                previousInput = currentInput;
                currentInput = '';
            }
        } else if (value === 'equals') {
            if (previousInput !== '' && currentInput !== '' && operator !== '') {
                calculate();
                operator = '';
            }
        } else if (value === 'clear') {
            currentInput = '';
            previousInput = '';
            operator = '';
            display.value = '';
        }
    });
});

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current !== 0) {
                result = prev / current;
            } else {
                result = 'Error';
            }
            break;
        default:
            return;
    }

    display.value = result;
    currentInput = result.toString();
    previousInput = '';
}

document.addEventListener('keydown', (e) => {
    let value;
    if (e.key >= '0' && e.key <= '9') {
        value = e.key;
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        value = e.key;
    } else if (e.key === 'Enter') {
        value = 'equals';
    } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        value = 'clear';
    } else if (e.key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
        return;
    } else {
        return;
    }

    if (value >= '0' && value <= '9') {
        currentInput += value;
        display.value = currentInput;
    } else if (['+', '-', '*', '/'].includes(value)) {
        if (currentInput !== '') {
            if (previousInput !== '' && operator !== '') {
                calculate();
            }
            operator = value;
            previousInput = currentInput;
            currentInput = '';
        }
    } else if (value === 'equals') {
        if (previousInput !== '' && currentInput !== '' && operator !== '') {
            calculate();
            operator = '';
        }
    } else if (value === 'clear') {
        currentInput = '';
        previousInput = '';
        operator = '';
        display.value = '';
    }
});