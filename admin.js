// FRONTEND DEMO ONLY: replace this check with Supabase Auth before real use.
const DEMO_ADMIN_EMAIL = "admin@doughanddelight.com";
const DEMO_ADMIN_PASSWORD = "Bakery@123";

const loginForm = document.getElementById("adminLoginForm");
const passwordInput = document.getElementById("adminPassword");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("adminMessage");

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "Show" : "Hide";
  togglePassword.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("adminEmail").value.trim().toLowerCase();
  const password = passwordInput.value;
  message.className = "admin-message show";

  if (email === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
    sessionStorage.setItem("doughDelightDemoAdmin", "signed-in");
    message.classList.add("success");
    message.textContent = "Demo login successful! The admin dashboard will be added in the next frontend step.";
  } else {
    message.classList.add("error");
    message.textContent = "Incorrect email or password. Please use the demo credentials shown below.";
  }
});

document.getElementById("adminYear").textContent = new Date().getFullYear();
