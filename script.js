function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");
  li.textContent = task;

  li.onclick = function () {
    li.remove();
    saveTasks();
  };

  document.getElementById("taskList").appendChild(li);

  input.value = "";

  saveTasks();
}

function saveTasks() {
  let tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push(li.textContent);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = function () {
      li.remove();
      saveTasks();
    };

    document.getElementById("taskList").appendChild(li);
  });
}

loadTasks();