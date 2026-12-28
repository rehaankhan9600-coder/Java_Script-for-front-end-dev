const input = document.getElementById("task");
const button = document.getElementById("add");
const list = document.getElementById("list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function render() {
  list.innerHTML = "";
  tasks.forEach((text, i) => {
    const item = document.createElement("li");
    item.textContent = text;
    item.addEventListener("click", () => {
      tasks.splice(i, 1);
      save();
    });
    list.appendChild(item);
  });
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;
  tasks.push(text);
  input.value = "";
  save();
});

render();