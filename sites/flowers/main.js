window.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".not-loaded");
  if (!container) return;
  setTimeout(() => {
    container.classList.remove("not-loaded");
  }, 800);
});
