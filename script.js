function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");
  li.textContent = task;

  // زر إنجاز
  li.onclick = function () {
    li.style.textDecoration = "line-through";
    li.style.color = "gray";
  };

  document.getElementById("taskList").appendChild(li);

  input.value = "";

  saveTasks();
}
