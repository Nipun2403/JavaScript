# Task 5 - Dynamic Quiz Application

## Features :

- **Dynamic Loading:** Questions and multiple-choice options are loaded automatically from a JavaScript data object.
- **Real-Time Feedback:** Instantly shows if an answer is correct (green) or wrong (red) after a selection is made.
- **Progress Tracking:** A visual progress bar and text counter show exactly how far you are in the quiz.
- **Explanations:** Each question includes a helpful explanation or "fun fact" that appears after you answer.
- **Scoring System:** Calculates your final score and provides a custom performance message at the end.

## Components :

### 1. HTML

- A **quiz container** that switches between the active questions and the final results screen.
- A **progress bar** (`<div>`) that grows as you move through the quiz.
- An **options container** where JavaScript injects buttons for each possible answer.
- A **Next button** that only appears after an answer has been selected.

### 2. CSS

- **State Classes:** Specialized styling for `.correct` (green) and `.wrong` (red) buttons.
- **Transitions:** Smooth width changes for the progress bar and hover effects for the option buttons.
- **Layout:** Uses Flexbox to stack the question, options, and feedback vertically for a clean look.

### 3. JavaScript

- **Data Structure:** Uses an **Array of Objects** to store questions, choices, correct indices, and explanations.
- **Index Management:** Tracks the `currentQuestionIndex` to know which data object to load next.
- **DOM Injection:** Uses `.innerHTML = ''` to clear old buttons and `createElement` to build new ones for every question.
- **Conditional Logic:** Checks the user's choice against the `correctAnswer` index to update the score.

## Output

![Output1](t5o1.png)
![Output2](t5o2.png)
![Output3](t5o3.png)
![Output4](t5o4.png)
