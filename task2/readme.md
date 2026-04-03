# Task 2 - Simple Calculator

## Features :

- **Basic Arithmetic:** Perform addition, subtraction, multiplication, and division.
- **Unified Display:** View the full equation (e.g., "8 + 9") in real-time as you type.
- **Result Calculation:** Press the "=" button to see the final answer instantly.
- **Clear Function:** Reset the calculator to zero at any time using the "C" button.
- **Smart Logic:** The app prevents multiple leading zeros and handles division by zero with an "Error" message.

## Components :

### 1. HTML

- A **single display screen** (`<div>`) that shows both your input and the final result.
- A **grid layout** containing number buttons (0-9) and operator buttons (+, -, ×, ÷).
- A specialized **equals button** and a **clear button**.

### 2. CSS

- **CSS Grid:** Used to create the professional 4-column calculator keypad layout.
- **Button Styling:** Different colors for numbers (light), operators (orange), and actions like delete (red) or equals (green).
- **Responsive Width:** The calculator is fixed at a comfortable 400px width for desktop and mobile use.

### 3. JavaScript

- **State Management:** Uses three main variables (`currentInput`, `previousInput`, `operator`) to remember what you are typing.
- **Math Logic:** A `switch` statement performs the actual math based on which operator button was clicked.
- **Dynamic Updating:** The `updateDisplay` function combines your numbers and operators into a single readable string.

## Output

![Output 1](t2o2.png)
![Output 2](t2o1.png)
