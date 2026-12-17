// Get the HTML elements that JavaScript will use
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const remainingCount = document.getElementById("remainingCount");
const message = document.getElementById("message");
const clearCompletedButton = document.getElementById("clearCompleted");

// This array stores all tasks
let tasks = [];

// Add a new task to the array
function addTask(taskName) {
  const newTask = {
    id: Date.now(),
    name: taskName,
    completed: false
  };

  tasks.push(newTask);
  displayTasks();
}

// Show all tasks on the page
function displayTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = '<li class="empty-state">No tasks yet. Add your first task above!</li>';
  }

  tasks.forEach(function(task) {
    const listItem = document.createElement("li");
    listItem.className = task.completed ? "task-item completed" : "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task as completed");

    // Change the task status when the checkbox is clicked
    checkbox.addEventListener("change", function() {
      toggleTask(task.id);
    });

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.name;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    // Delete this task when the button is clicked
    deleteButton.addEventListener("click", function() {
      deleteTask(task.id);
    });

    listItem.appendChild(checkbox);
    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });

  updateTaskCount();
}

// Mark a task as completed or not completed
function toggleTask(taskId) {
  tasks = tasks.map(function(task) {
    if (task.id === taskId) {
      task.completed = !task.completed;
    }
    return task;
  });

  displayTasks();
}

// Remove a task from the array
function deleteTask(taskId) {
  tasks = tasks.filter(function(task) {
    return task.id !== taskId;
  });

  displayTasks();
}

// Update the task totals
function updateTaskCount() {
  const totalTasks = tasks.length;
  const remainingTasks = tasks.filter(function(task) {
    return !task.completed;
  }).length;

  taskCount.textContent = totalTasks + (totalTasks === 1 ? " task" : " tasks");
  remainingCount.textContent = remainingTasks + " tasks remaining";
}

// Form submit event: add the task when the user submits the form
taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  if (taskName === "") {
    message.textContent = "Please enter a task first.";
    return;
  }

  addTask(taskName);
  taskInput.value = "";
  message.textContent = "";
  taskInput.focus();
});

// Click event: remove all completed tasks
clearCompletedButton.addEventListener("click", function() {
  tasks = tasks.filter(function(task) {
    return !task.completed;
  });

  displayTasks();
});

// Show the starting empty list
displayTasks();
