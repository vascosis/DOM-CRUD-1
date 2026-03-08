// Run the code only AFTER the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // Get references to HTML elements
  const todoInput = document.getElementById("todo-input");       // input box
  const addTaskButton = document.getElementById("add-task-btn"); // add button
  const todoList = document.getElementById("todo-list");         // <ul> or <ol>

  // Load tasks from localStorage
  // If nothing is stored, use an empty array
  let taskList = JSON.parse(localStorage.getItem("tasks")) || [];

  // Render all saved tasks on page load
  taskList.forEach((currentTask) => renderSingleTask(currentTask));

  // When user clicks "Add Task" button
  addTaskButton.addEventListener("click", () => {

    // Get input value and remove extra spaces
    const taskText = todoInput.value.trim();

    // If input is empty, do nothing
    if (taskText === "") return;

    // Create a new task object
    const newTask = {
      id: Date.now(),   // unique id using timestamp
      text: taskText,  // task text from input
      status: false    // false = not completed, true = completed
    };

    // Add new task to the task list array
    taskList.push(newTask);

    // Save updated list to localStorage
    saveTaskList();

    // Display the new task on the screen
    renderSingleTask(newTask);

    // Clear input box after adding
    todoInput.value = "";
  });

  // -------------------------------
  // Function to render ONE task
  // -------------------------------
  function renderSingleTask(currentTask) {

    // Create <li> element for the task
    const taskItem = document.createElement("li");

    // Store task id in DOM (useful for debugging / future features)
    taskItem.setAttribute("data-id", currentTask.id);

    // If task was already completed (on page reload),
    // apply completed styling
    if (currentTask.status) {
      taskItem.classList.add("completed");
    }

    // Add task text and delete button inside <li>
    taskItem.innerHTML = `
      <span>${currentTask.text}</span>
      <button>delete</button>
    `;

    // -------------------------------
    // Toggle task status
    // -------------------------------
    // This runs when user clicks anywhere on the task
    // EXCEPT the delete button
    taskItem.addEventListener("click", (event) => {

      // If user clicked the delete button, do nothing here
      if (event.target.tagName === "BUTTON") return;

      // Toggle status (true <-> false)
      currentTask.status = !currentTask.status;

      // Toggle visual completed class
      taskItem.classList.toggle("completed");

      // Save updated status
      saveTaskList();
    });

    // -------------------------------
    // Delete task
    // -------------------------------
    taskItem.querySelector("button").addEventListener("click", (event) => {

      // Stop click from reaching <li>
      // (prevents accidental toggle)
      event.stopPropagation();

      // Remove task from array using id
      taskList = taskList.filter(
        (task) => task.id !== currentTask.id
      );

      // Remove task from the screen
      taskItem.remove();

      // Save updated list
      saveTaskList();
    });

    // Finally, add <li> to the todo list
    todoList.appendChild(taskItem);
  }

  // -------------------------------
  // Save tasks to localStorage
  // -------------------------------
  function saveTaskList() {
    localStorage.setItem("tasks", JSON.stringify(taskList));
  }
});
