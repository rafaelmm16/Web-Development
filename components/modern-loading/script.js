const percentEl = document.getElementById("percent");
const circleEl = document.getElementById("circle");
const statusEl = document.getElementById("status-text");
const btnToggle = document.getElementById("btn-toggle");
const btnRestart = document.getElementById("btn-restart");

let load = 0;
let timer = null;
let paused = false;

function render() {
  percentEl.textContent = load;
  circleEl.setAttribute("aria-valuenow", String(load));
  circleEl.style.background = `conic-gradient(from 0deg at 50% 50%, #6366f1 0%, #38bdf8 ${load}%, #1c1e26 ${load}%)`;

  if (load >= 100) {
    circleEl.classList.add("complete");
    statusEl.textContent = "Carregamento concluído!";
    btnToggle.disabled = true;
    btnToggle.style.opacity = "0.5";
  } else {
    circleEl.classList.remove("complete");
    statusEl.textContent = paused ? "Carregamento pausado" : "Carregando recursos...";
    btnToggle.disabled = false;
    btnToggle.style.opacity = "1";
  }
}

function tick() {
  if (paused) return;
  if (load < 100) {
    load += 1;
    render();
  }
  if (load >= 100) {
    clearInterval(timer);
    timer = null;
  }
}

function start() {
  clearInterval(timer);
  load = 0;
  paused = false;
  btnToggle.textContent = "Pausar";
  render();
  timer = setInterval(tick, 45);
}

btnToggle.addEventListener("click", () => {
  paused = !paused;
  btnToggle.textContent = paused ? "Retomar" : "Pausar";
  render();
});

btnRestart.addEventListener("click", start);

start();
