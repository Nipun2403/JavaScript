# Task 1 - Interactive To-Do List

## Features :

- **Add Tasks:** Type a task and hit "Add" or press the "Enter" key.
- **Mark as Done:** Click on the text of any task to cross it out.
- **Delete Tasks:** Click the red "Delete" button to remove a task forever.
- **Save Progress:** Even if you refresh the page or close your browser, your tasks stay saved thanks to **LocalStorage**.
- **Helpful Tips:** Hover over the small blue **"i"** icon to see instructions on how to use the app.

## Componenets :

### 1. HTML

- An **input box** for typing.
- An **Add button**.
- A **hidden list** (`<ul>`) that JavaScript fills up as you add tasks.
- A **tooltip** section for user instructions.

### 2. CSS

- **Flexbox:** Used to center the app on your screen and align buttons perfectly.
- **Tooltips:** Special code ensures the instruction box stays hidden until you move your mouse over the "i" icon.
- **Visual Feedback:** Tasks change color and get a line through them when marked as "completed."

### 3. JavaScript

- **Arrays:** We store your tasks in a list (array) inside the code.
- **Event Listeners:** The code "listens" for when you click buttons or press keys.
- **DOM Manipulation:** This is a fancy way of saying the JavaScript adds or removes HTML elements (like `<li>` tags) while you are using the page.
- **LocalStorage:** This acts like a tiny, free database inside your browser to remember your tasks.

## Output

![Output 1](t1O1.png)
![Output 1](t1O2.png)
