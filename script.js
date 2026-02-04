const API_URL = "http://localhost:5000/api/tasks";
const taskList = document.getElementById("taskList");

// Load tasks on page load
window.onload = fetchTasks;

function fetchTasks() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((tasks) => {
      taskList.innerHTML = "";
      tasks.forEach(addTaskToUI);
    });
}

function addTask() {
  const title = document.getElementById("taskInput").value;
  const dueTime = document.getElementById("taskTime").value;

  if (!title || !dueTime) {
    alert("Enter task and due time");
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, dueTime }),
  })
    .then((res) => res.json())
    .then((task) => {
      addTaskToUI(task);
      document.getElementById("taskInput").value = "";
      document.getElementById("taskTime").value = "";
    });
}

function addTaskToUI(task) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${task.title} (Due: ${new Date(task.dueTime).toLocaleString()})</span>
    <button onclick="deleteTask(${task.id})">❌</button>
  `;
  taskList.appendChild(li);
}

function deleteTask(id) {
  fetch(`${API_URL}/${id}`, { method: "DELETE" })
    .then(() => fetchTasks());
}
