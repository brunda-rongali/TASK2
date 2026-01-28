// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let error = document.getElementById("error");

  if (name === "" || email === "" || message === "") {
    error.textContent = "All fields are required!";
    return;
  }

  if (!email.includes("@")) {
    error.textContent = "Enter a valid email!";
    return;
  }

  error.textContent = "Form submitted successfully ✅";
  error.style.color = "green";
});

// To-Do List
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskList = document.getElementById("taskList");

  if (taskInput.value === "") return;

  let li = document.createElement("li");
  li.textContent = taskInput.value;

  li.onclick = function () {
    taskList.removeChild(li);
  };

  taskList.appendChild(li);
  taskInput.value = "";
}
