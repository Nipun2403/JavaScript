// Select DOM Elements to apply js
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Create a new array if not already in the local storage, else get the old one
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render the list items on the screen
// This will be called every time a change is made so as to update the UI and localStorage
function renderTasks() {
  taskList.innerHTML = "";

  // Loop through the tasks array and create DOM elements for each
  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Add 'completed' class if the task is done
    if (task.completed) {
      li.classList.add("completed");
    }

    // Create a span for the text (makes it easier to click to toggle)
    const span = document.createElement("span");
    span.textContent = task.text;
    span.classList.add("task-text");

    // Toggle completion on click
    span.addEventListener("click", () => toggleTask(index));

    // Create Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => deleteTask(index));

    // add elements to the list item
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // add list item to the main unordered list
    taskList.appendChild(li);
  });

  // Save to localStorage
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text: text, completed: false });
    taskInput.value = ""; // Clear input field
    renderTasks(); // Re-render the UI
  }
}

// Toggle completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete a task
function deleteTask(index) {
  tasks.splice(index, 1); // Remove 1 item at the specified index
  renderTasks();
}

// Event Listeners
addBtn.addEventListener("click", addTask);

// "Enter" to add a task
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// First time loading
renderTasks();
