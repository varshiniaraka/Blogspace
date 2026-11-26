// Get saved users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("blogspace_users")) || [];
}

// REGISTER FUNCTION
// --- REGISTER ---
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    window.location.href = "login.html";
  });
}

// --- LOGIN ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const message = document.getElementById("loginMessage");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
      localStorage.setItem("currentUser", JSON.stringify(validUser));
      window.location.href = "dashboard.html";
    } else {
      message.style.color = "red";
      message.textContent = "Invalid email or password!";
    }
  });
}