// ===================== SIGN UP =====================
function signUp() {
  let name = document.getElementById("signupName").value.trim();
  let email = document.getElementById("signupEmail").value.trim();
  let password = document.getElementById("signupPassword").value.trim();
  let errorMsg = document.getElementById("signupError");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Validation
  if (!name || !email || !password) {
    errorMsg.innerText = "All fields are required!";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorMsg.innerText = "Invalid email format!";
    return;
  }

  let emailExists = users.some(u => u.email === email);
  if (emailExists) {
    errorMsg.innerText = "Email already exists!";
    return;
  }

  // Add new user
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Sign up successful! Please login.");
  window.location.href = "index.html";
}

// ===================== LOGIN =====================
function login() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();
  let errorMsg = document.getElementById("loginError");

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email);

  if (!email || !password) {
    errorMsg.innerText = "All fields are required!";
    return;
  }

  if (!user) {
    errorMsg.innerText = "Email not found!";
    return;
  }

  if (user.password !== password) {
    errorMsg.innerText = "Incorrect password!";
    return;
  }

  localStorage.setItem("currentUser", user.name);
  window.location.href = "home.html";
}

// ===================== HOME =====================
window.onload = function() {
  if (window.location.pathname.includes("home.html")) {
    let currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      window.location.href = "index.html";
    } else {
      document.getElementById("welcome").innerText = `Welcome, ${currentUser} 👋`;
    }
  }
};

// ===================== LOGOUT =====================
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
