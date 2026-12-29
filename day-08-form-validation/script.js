const form = document.getElementById("signup");
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading

  if (nameInput.value.trim() === "") {
    message.textContent = "Please enter your name";
  } else {
    message.textContent = "Signup successful!";
  }
});