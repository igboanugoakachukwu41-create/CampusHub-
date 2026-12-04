
const ADMIN_UID = "46b7e1fe-4cad-4eac-b3c8-536ec702afd2";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginButton = document.getElementById("loginButton");

async function checkAdminSession() {
  const { data, error } =
    await window.campusHubDB.auth.getSession();

  if (error) {
    message.textContent = "Unable to check your session.";
    return;
  }

  const session = data.session;

  if (session && session.user.id === ADMIN_UID) {
    window.location.href = "dashboard.html";
  }
}

checkAdminSession();

loginForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  message.textContent = "";
  loginButton.disabled = true;
  loginButton.textContent = "Signing in...";

  const { data, error } =
    await window.campusHubDB.auth.signInWithPassword({
      email: email,
      password: password
    });

  if (error) {
    message.textContent = error.message;
    loginButton.disabled = false;
    loginButton.textContent = "Sign In";
    return;
  }

  if (data.user.id !== ADMIN_UID) {
    await window.campusHubDB.auth.signOut();

    message.textContent =
      "Access denied. This account is not a CampusHub administrator.";

    loginButton.disabled = false;
    loginButton.textContent = "Sign In";
    return;
  }

  window.location.href = "dashboard.html";
});
