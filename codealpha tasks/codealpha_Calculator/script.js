const previewEl = document.getElementById('preview');
const outputEl = document.getElementById('output');
const buttons = document.querySelectorAll('.button');

let expression = '';
let currentValue = '0';
let result = null;
let waitingForOperand = false;

const operators = ['+', '-', '*', '/', '%'];

function updateDisplay() {
  previewEl.textContent = expression || '0';
  outputEl.textContent = currentValue;
}

function calculateExpression(expr) {
  try {
    const safeExpr = expr.replace(/[^0-9.+\-*/()%]/g, '');
    const value = Function(`"use strict"; return (${safeExpr})`)();
    if (typeof value === 'number' && Number.isFinite(value)) {
      return Number.isInteger(value) ? value : Number(value.toFixed(8));
    }
  } catch (error) {
    return null;
  }
  return null;
}

function appendDigit(digit) {
  if (waitingForOperand) {
    currentValue = digit === '.' ? '0.' : digit;
    waitingForOperand = false;
  } else if (currentValue === '0' && digit !== '.') {
    currentValue = digit;
  } else if (digit === '.' && currentValue.includes('.')) {
    return;
  } else {
    currentValue += digit;
  }
}

function appendOperator(operator) {
  if (!expression && currentValue === '0' && operator !== '-') {
    return;
  }
  if (waitingForOperand) {
    if (operators.includes(expression.slice(-1))) {
      expression = expression.slice(0, -1) + operator;
    } else {
      expression += operator;
    }
  } else {
    expression += currentValue + operator;
    waitingForOperand = true;
  }
  currentValue = operator;
}

function clearAll() {
  expression = '';
  currentValue = '0';
  result = null;
  waitingForOperand = false;
}

function applyBackspace() {
  if (waitingForOperand) {
    return;
  }
  if (currentValue.length > 1) {
    currentValue = currentValue.slice(0, -1);
  } else {
    currentValue = '0';
  }
}

function toggleSign() {
  if (currentValue === '0' || waitingForOperand) {
    return;
  }
  currentValue = currentValue.startsWith('-') ? currentValue.slice(1) : `-${currentValue}`;
}

function computeResult() {
  if (waitingForOperand && operators.includes(expression.slice(-1))) {
    expression = expression.slice(0, -1);
  }
  const fullExpr = expression + (waitingForOperand ? '' : currentValue);
  const computed = calculateExpression(fullExpr);
  if (computed === null) {
    currentValue = 'Error';
  } else {
    currentValue = String(computed);
    expression = '';
    result = computed;
    waitingForOperand = false;
  }
}

function handleButtonClick(event) {
  const button = event.currentTarget;
  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === 'clear') {
    clearAll();
  } else if (action === 'backspace') {
    applyBackspace();
  } else if (action === 'sign') {
    toggleSign();
  } else if (action === 'equals') {
    computeResult();
  } else if (value) {
    if (operators.includes(value)) {
      appendOperator(value);
    } else {
      appendDigit(value);
    }
  }

  if (!waitingForOperand) {
    const inlineExpr = expression + (currentValue !== 'Error' ? currentValue : '');
    const previewValue = calculateExpression(inlineExpr);
    if (previewValue !== null && !Number.isNaN(previewValue)) {
      previewEl.textContent = inlineExpr ? previewValue : '0';
    }
  }

  updateDisplay();
}

function handleKeyboard(event) {
  const key = event.key;
  const allowedDigits = '0123456789.';
  if (allowedDigits.includes(key)) {
    event.preventDefault();
    appendDigit(key);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    computeResult();
  } else if (key === 'Backspace') {
    event.preventDefault();
    applyBackspace();
  } else if (key === 'Escape') {
    event.preventDefault();
    clearAll();
  } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
    event.preventDefault();
    appendOperator(key);
  }

  if (!waitingForOperand) {
    const inlineExpr = expression + (currentValue !== 'Error' ? currentValue : '');
    const previewValue = calculateExpression(inlineExpr);
    if (previewValue !== null && !Number.isNaN(previewValue)) {
      previewEl.textContent = inlineExpr ? previewValue : '0';
    }
  }

  updateDisplay();
}

buttons.forEach(button => button.addEventListener('click', handleButtonClick));
document.addEventListener('keydown', handleKeyboard);
updateDisplay();
