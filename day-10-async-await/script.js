// Day 10: async/await with try, catch and finally
const button = document.getElementById("loadBtn");
const statusText = document.getElementById("status");
const list = document.getElementById("list");

async function loadUsers() {
  button.disabled = true;
  statusText.textContent = "Loading...";
  list.innerHTML = "";

  try {
    // await pauses this function until the response arrives
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // fetch does not throw on 404 or 500, so check it ourselves
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }

    const users = await response.json();

    for (const user of users) {
      const item = document.createElement("li");
      item.textContent = `${user.name} (${user.email})`;
      list.appendChild(item);
    }
    statusText.textContent = `Loaded ${users.length} users`;
  } catch (error) {
    statusText.textContent = "Could not load users: " + error.message;
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", loadUsers);
