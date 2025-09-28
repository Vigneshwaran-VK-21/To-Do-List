const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskCounter = document.getElementById("taskCounter");
const darkModeToggle = document.getElementById("darkModeToggle");

// Load tasks from localStorage
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => renderTask(task.text, task.completed, task.date));
  updateCounter();
  checkDarkMode();
};

// Add task
addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const dateValue = taskDate.value;
  if (taskText === "") return alert("Please enter a task");

  renderTask(taskText, false, dateValue);
  saveTasks();
  taskInput.value = "";
  taskDate.value = "";
  updateCounter();
}

// Render task
function renderTask(text, completed, date) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = text;
  span.onclick = () => toggleTask(span);

  // Add due date
  if (date) {
    const dateSpan = document.createElement("span");
    dateSpan.textContent = `📅 ${date}`;
    dateSpan.classList.add("task-date");
    span.appendChild(dateSpan);
  }

  const btnContainer = document.createElement("div");
  btnContainer.classList.add("task-buttons");

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.classList.add("edit-btn");
  editBtn.onclick = () => editTask(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = () => deleteTask(li);

  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(btnContainer);

  taskList.appendChild(li);
}

// Toggle task completed
function toggleTask(element) {
  element.parentElement.classList.toggle("completed");
  saveTasks();
  updateCounter();
}

// Edit task
function editTask(span) {
  const newText = prompt("Edit your task:", span.childNodes[0].textContent);
  if (newText !== null && newText.trim() !== "") {
    span.childNodes[0].textContent = newText.trim();
    saveTasks();
  }
}

// Delete task
function deleteTask(li) {
  li.remove();
  saveTasks();
  updateCounter();
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").childNodes[0].textContent,
      completed: li.classList.contains("completed"),
      date: li.querySelector(".task-date")?.textContent.replace("📅 ", "") || ""
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counter
function updateCounter() {
  const totalTasks = document.querySelectorAll("#taskList li").length;
  const completedTasks = document.querySelectorAll("#taskList li.completed").length;
  taskCounter.textContent = `${totalTasks - completedTasks} tasks left`;
}

// Filter tasks
function filterTasks(type) {
  document.querySelectorAll("#taskList li").forEach(li => {
    if (type === "all") li.style.display = "flex";
    else if (type === "active") li.style.display = li.classList.contains("completed") ? "none" : "flex";
    else if (type === "completed") li.style.display = li.classList.contains("completed") ? "flex" : "none";
  });
}

// Dark Mode Toggle
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
  darkModeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "🌙";
});

// Keep dark mode on reload
function checkDarkMode() {
  const darkMode = JSON.parse(localStorage.getItem("darkMode"));
  if (darkMode) {
    document.body.classList.add("dark");
    darkModeToggle.textContent = "☀";
  }
}