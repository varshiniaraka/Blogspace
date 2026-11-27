document.addEventListener('DOMContentLoaded', function () {
  // --- REGISTER HANDLER ---
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const password = document.getElementById('regPassword').value;
      const confirmPassword = document.getElementById('regConfirmPassword').value;
      const regMessage = document.getElementById('regMessage');

      if (password !== confirmPassword) {
        regMessage.style.color = 'red';
        regMessage.textContent = 'Passwords do not match!';
        return;
      }

      const users = JSON.parse(localStorage.getItem('blogspace_users')) || [];
      const userExists = users.some(user => user.email === email);

      if (userExists) {
        regMessage.style.color = 'red';
        regMessage.textContent = 'Email is already registered!';
        return;
      }

      users.push({ name, email, password });
      localStorage.setItem('blogspace_users', JSON.stringify(users));

      regMessage.style.color = 'green';
      regMessage.textContent = 'Registration successful! Redirecting to login...';

      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1000);
    });
  }

  // --- LOGIN HANDLER ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const loginMessage = document.getElementById('loginMessage');

      const users = JSON.parse(localStorage.getItem('blogspace_users')) || [];
      const matchedUser = users.find(
        user => user.email === email && user.password === password
      );

      if (matchedUser) {
        localStorage.setItem('blogspace_currentUser', JSON.stringify(matchedUser));
        window.location.href = 'dashboard.html';
      } else {
        loginMessage.style.color = 'red';
        loginMessage.textContent = 'Invalid email or password!';
      }
    });
  }
});
// --- DASHBOARD HANDLER ---
  const welcomeUser = document.getElementById('welcomeUser');
  if (welcomeUser) {
    const currentUser = JSON.parse(localStorage.getItem('blogspace_currentUser'));
    if (!currentUser) {
      window.location.href = 'login.html';
      return;
    }
    welcomeUser.textContent = `Welcome, ${currentUser.name}!`;
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      localStorage.removeItem('blogspace_currentUser');
      window.location.href = 'login.html';
    });
  }