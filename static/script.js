function addTask() {
  let taskText = document.getElementById("taskInput").value;
  let priority = document.getElementById("priorityInput").value;
  let date = document.getElementById("dateInput").value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let priorityColor = "bg-secondary";

  if (priority === "High") {
    priorityColor = "bg-danger";
  } else if (priority === "Medium") {
    priorityColor = "bg-warning text-dark";
  } else if (priority === "Low") {
    priorityColor = "bg-success";
  }

  let li = document.createElement("li");

  li.className = "list-group-item d-flex align-items-center";

  li.setAttribute("data-date", date);
  li.setAttribute("data-priority", priority);

  li.innerHTML = `

<div class="d-flex align-items-center gap-2">

<input 
type="checkbox"
class="form-check-input"
onclick="toggleComplete(this)"
>

<span>

${taskText}

<span class="badge ${priorityColor} ms-2">
${priority}
</span>

</span>

</div>

<div class="ms-auto">

<button class="btn btn-warning btn-sm me-2" onclick="editTask(this)">
Edit
</button>

<button class="btn btn-danger btn-sm" onclick="deleteTask(this)">
Delete
</button>

</div>

`;

  document.getElementById("taskList").appendChild(li);

  document.getElementById("taskInput").value = "";

  updateDashboard();

  document.getElementById("taskInput").value = "";
  document.getElementById("taskInput").focus();
}

function deleteTask(button) {
  button.parentElement.parentElement.remove();
  updateDashboard();
}

function editTask(button) {
  let li = button.parentElement.parentElement;

  let taskText = li.querySelector("span").childNodes[0].nodeValue.trim();

  let newTask = prompt("Edit task:", taskText);

  if (newTask) {
    li.querySelector("span").childNodes[0].textContent = newTask;
  }
}

function updateDashboard() {
  let tasks = document.querySelectorAll("#taskList li");

  let total = tasks.length;
  let completed = 0;
  let overdue = 0;

  let today = new Date().toISOString().split("T")[0];

  tasks.forEach((task) => {
    let isCompleted = task.classList.contains("completed");
    let dueDate = task.getAttribute("data-date");

    if (isCompleted) {
      completed++;
    }

    if (dueDate && dueDate < today && !isCompleted) {
      overdue++;
    }
  });

  document.getElementById("totalTasks").textContent = total;
  document.getElementById("completedTasks").textContent = completed;
  document.getElementById("overdueTasks").textContent = overdue;
}

function toggleComplete(checkbox) {
  let li = checkbox.closest("li");

  li.classList.toggle("completed");

  updateDashboard();
}

document.getElementById("taskInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
