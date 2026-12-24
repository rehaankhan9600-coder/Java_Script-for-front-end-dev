const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const count = document.getElementById("count");

function updateCount() {
  count.textContent = `Tasks: ${list.children.length}`;
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const item = document.createElement("li");
  item.textContent = text;

  // click a task to remove it
  item.addEventListener("click", () => {
    item.remove();
    updateCount();
  });

  list.appendChild(item);
  input.value = "";
  input.focus();
  updateCount();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});