(function () {
  const scene = document.getElementById("card-scene");
  const card = document.getElementById("card-3d");
  const glare = document.getElementById("card-glare");
  const inputHolder = document.getElementById("input-holder");
  const displayHolder = document.getElementById("display-holder");
  const btnFlip = document.getElementById("btn-flip");
  const swatches = document.querySelectorAll(".swatch");

  let isFlipped = false;

  function applyTransform(rotateX = 0, rotateY = 0) {
    const baseFlip = isFlipped ? 180 : 0;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${baseFlip + rotateY}deg)`;
  }

  function toggleFlip() {
    isFlipped = !isFlipped;
    card.classList.remove("tilting");
    applyTransform(0, 0);
  }

  scene.addEventListener("pointermove", (e) => {
    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotY = (x - 0.5) * 24;
    const rotX = (0.5 - y) * 20;

    card.classList.add("tilting");
    applyTransform(rotX, rotY);

    glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255, 255, 255, 0.36), transparent 60%)`;
  });

  scene.addEventListener("pointerleave", () => {
    card.classList.remove("tilting");
    applyTransform(0, 0);
  });

  card.addEventListener("click", toggleFlip);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });

  btnFlip.addEventListener("click", toggleFlip);

  inputHolder.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    displayHolder.textContent = (val || "SEU NOME").toUpperCase();
  });

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      card.className = `card-3d ${btn.dataset.theme}`;
      applyTransform(0, 0);
    });
  });
})();
