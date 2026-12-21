const shell = document.getElementById("auth-shell");
const btnToSignup = document.getElementById("btn-to-signup");
const btnToSignin = document.getElementById("btn-to-signin");

btnToSignup.addEventListener("click", () => shell.classList.add("right-panel-active"));
btnToSignin.addEventListener("click", () => shell.classList.remove("right-panel-active"));

document.querySelectorAll(".mobile-switch").forEach((btn) => {
  btn.addEventListener("click", () => {
    shell.classList.toggle("right-panel-active", btn.dataset.switch === "signup");
  });
});

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  document.getElementById("login-feedback").textContent = `Login realizado com sucesso (${email})!`;
});

document.getElementById("signup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  document.getElementById("signup-feedback").textContent = `Conta criada para ${name}!`;
});
