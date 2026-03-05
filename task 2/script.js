const display = document.getElementById('display');
let current = '0';
let operator = null;
let operand = null;
let resetNext = false;

function updateDisplay() {
  display.textContent = current;
}

function inputNumber(num) {
  if (resetNext) {
    current = num;
    resetNext = false;
  } else {
    current = current === '0' ? num : current + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (resetNext) {
    current = '0.';
    resetNext = false;
  } else if (!current.includes('.')) {
    current += '.';
  }
  updateDisplay();
}

function clearAll() {
  current = '0';
  operator = null;
  operand = null;
  resetNext = false;
  updateDisplay();
}

function inputOperator(op) {
  if (operator && !resetNext) {
    calculate();
  }
  operand = parseFloat(current);
  operator = op;
  resetNext = true;
}

function calculate() {
  if (operator && operand !== null) {
    let result = 0;
    const curr = parseFloat(current);
    switch (operator) {
      case 'add': result = operand + curr; break;
      case 'subtract': result = operand - curr; break;
      case 'multiply': result = operand * curr; break;
      case 'divide': result = curr !== 0 ? operand / curr : 'Error'; break;
      default: result = curr;
    }
    current = String(result);
    operator = null;
    operand = null;
    resetNext = true;
    updateDisplay();
  }
}

function plusMinus() {
  if (current !== '0') {
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
    updateDisplay();
  }
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay();
}

document.querySelectorAll('.btn').forEach(btn => {
  if (btn.dataset.number) {
    btn.addEventListener('click', () => inputNumber(btn.dataset.number));
  }
  if (btn.dataset.action) {
    switch (btn.dataset.action) {
      case 'clear': btn.addEventListener('click', clearAll); break;
      case 'plus-minus': btn.addEventListener('click', plusMinus); break;
      case 'percent': btn.addEventListener('click', percent); break;
      case 'decimal': btn.addEventListener('click', inputDecimal); break;
      case 'add': btn.addEventListener('click', () => inputOperator('add')); break;
      case 'subtract': btn.addEventListener('click', () => inputOperator('subtract')); break;
      case 'multiply': btn.addEventListener('click', () => inputOperator('multiply')); break;
      case 'divide': btn.addEventListener('click', () => inputOperator('divide')); break;
      case 'equals': btn.addEventListener('click', calculate); break;
    }
  }
});

updateDisplay();
