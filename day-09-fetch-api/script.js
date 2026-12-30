const btn = document.getElementById("btn");
const list = document.getElementById("list");

btn.addEventListener("click", async () => {
  list.textContent = "Loading...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Request failed");
    const users = await response.json();

    list.textContent = "";
    users.forEach(user => {
      const li = document.createElement("li");
      li.textContent = `${user.name} - ${user.email}`;
      list.appendChild(li);
    });
  } catch (error) {
    list.textContent = "Something went wrong. Try again.";
  }
});