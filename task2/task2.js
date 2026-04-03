// Select DOM Elements
const display = document.getElementById("display");
const numButtons = document.querySelectorAll(".num");
const opButtons = document.querySelectorAll(".operator");
const clearBtn = document.getElementById("clearBtn");
const equalsBtn = document.getElementById("equalsBtn");

// State Variables
let currentInput = "0";
let previousInput = "";
let operator = null;

// Update the Display
function updateDisplay() {
  // show the full string (e.g., "8 + 9")
  if (operator !== null && previousInput !== "") {
    // show half equation if 2nd number not typed yet. 1+
    if (currentInput === "0") {
      display.textContent = `${previousInput} ${operator}`;
    } else {
      // Show full equation
      display.textContent = `${previousInput} ${operator} ${currentInput}`;
    }
  } else {
    // show the current number if nothing is pressed
    display.textContent = currentInput;
  }
}

// Number Input
numButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const num = e.target.textContent;

    // Prevent leading zeros
    if (currentInput === "0") {
      currentInput = num;
    } else {
      currentInput += num;
    }

    updateDisplay();
  });
});

// Operators (+, -, *, /)
opButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    // calculate previous pending thing first
    if (operator !== null && previousInput !== "") {
      calculate();
    }

    operator = e.target.getAttribute("data-action");
    previousInput = currentInput;
    currentInput = "0";

    updateDisplay();
  });
});

// Perform the Calculation
function calculate() {
  if (operator === null || previousInput === "") return;

  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      // division by zero
      if (current === 0) {
        currentInput = "Error";
        operator = null;
        previousInput = "";
        updateDisplay();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = "";
  updateDisplay();
}

// Equals and Clear Buttons
equalsBtn.addEventListener("click", calculate);

clearBtn.addEventListener("click", () => {
  currentInput = "0";
  previousInput = "";
  operator = null;
  updateDisplay();
});

// First time loading
updateDisplay();
