// ==========================
// VARIABLES
// ==========================

const addTask = document.getElementById("add-task");
const taskContainer = document.getElementById("task-container");
const inputTask = document.getElementById("input-task");

// ==========================
// LOAD TASKS FROM LOCALSTORAGE
// ==========================

document.addEventListener("DOMContentLoaded", loadTasks);

// ==========================
// ADD TASK (BUTTON CLICK)
// ==========================

addTask.addEventListener("click", addTaskHandler);

// ==========================
// ADD TASK (ENTER KEY)
// ==========================

inputTask.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTaskHandler();
  }
});

// ==========================
// ADD TASK FUNCTION
// ==========================

function addTaskHandler() {
  if (inputTask.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  createTask(inputTask.value, false);
  saveTask(inputTask.value, false);

  inputTask.value = "";
}

// ==========================
// CREATE TASK ELEMENT
// ==========================

function createTask(taskText, completed) {
  // Task container
  const task = document.createElement("div");
  task.classList.add("task");

  // Task text
  const li = document.createElement("li");
  li.innerText = taskText;
  task.appendChild(li);

  // Check button
  const checkButton = document.createElement("button");
  checkButton.innerHTML = '<i class="fa-solid fa-check"></i>';
  checkButton.classList.add("checkTask");
  task.appendChild(checkButton);

  // Delete button
  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
  deleteButton.classList.add("deleteTask");
  task.appendChild(deleteButton);

  // Mark completed if needed
  if (completed) {
    task.classList.add("completed");
  }

  taskContainer.appendChild(task);

  // ==========================
  // CHECK TASK
  // ==========================

  checkButton.addEventListener("click", function () {
    task.classList.toggle("completed");
    updateStorage();
  });

  // ==========================
  // DELETE TASK (WITH ANIMATION)
  // ==========================

  deleteButton.addEventListener("click", function (e) {
    const taskToDelete = e.target.closest(".task");

    taskToDelete.classList.add("fade-out");

    setTimeout(() => {
      taskToDelete.remove();
      updateStorage();
    }, 300);
  });
}

// ==========================
// LOCALSTORAGE FUNCTIONS
// ==========================

function saveTask(text, completed) {
  const tasks = getTasks();
  tasks.push({ text, completed });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = getTasks();
  tasks.forEach((task) => {
    createTask(task.text, task.completed);
  });
}

function updateStorage() {
  const tasks = [];
  document.querySelectorAll(".task").forEach((task) => {
    tasks.push({
      text: task.querySelector("li").innerText,
      completed: task.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
