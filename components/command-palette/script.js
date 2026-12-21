(function () {
  const commands = [
    { label: "Alternar Tema Claro / Escuro", group: "Aparência", run: () => { document.body.classList.toggle("light"); return "Tema alternado!"; } },
    { label: "Criar Novo Projeto", group: "Ações", run: () => "Assistente de novo projeto aberto." },
    { label: "Copiar Link do Portfólio", group: "Compartilhar", run: () => "Link copiado para a área de transferência!" },
    { label: "Abrir Fluxo Kanban", group: "Navegação", run: () => { window.open("../../sites/kanban-board/index.html", "_blank"); return "Abrindo Fluxo Kanban..."; } },
    { label: "Abrir Aether AI Studio", group: "Navegação", run: () => { window.open("../../landing-pages/ai-studio/index.html", "_blank"); return "Abrindo Aether AI Studio..."; } },
    { label: "Abrir RegEx Lab", group: "Navegação", run: () => { window.open("../../javascript/regex-tester/index.html", "_blank"); return "Abrindo RegEx Lab..."; } },
    { label: "Voltar ao Catálogo Principal", group: "Navegação", run: () => { window.location.href = "../../index.html"; return "Redirecionando..."; } }
  ];

  const backdrop = document.getElementById("palette-backdrop");
  const input = document.getElementById("palette-input");
  const list = document.getElementById("palette-list");
  const toast = document.getElementById("cmd-toast");

  let filtered = [...commands];
  let activeIndex = 0;

  function openPalette() {
    backdrop.classList.add("open");
    input.value = "";
    filter("");
    setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    backdrop.classList.remove("open");
  }

  function execute(cmd) {
    if (!cmd) return;
    toast.textContent = `✓ ${cmd.run()}`;
    closePalette();
  }

  function render() {
    if (filtered.length === 0) {
      list.innerHTML = `<li class="palette-item">Nenhum comando encontrado</li>`;
      return;
    }
    list.innerHTML = filtered.map((c, i) => `
      <li class="palette-item ${i === activeIndex ? "active" : ""}" data-idx="${i}" role="option" aria-selected="${i === activeIndex}">
        <span>${c.label}</span>
        <span class="item-group">${c.group}</span>
      </li>
    `).join("");
  }

  function filter(q) {
    const term = q.trim().toLowerCase();
    filtered = commands.filter((c) => c.label.toLowerCase().includes(term) || c.group.toLowerCase().includes(term));
    activeIndex = 0;
    render();
  }

  document.getElementById("open-palette").addEventListener("click", openPalette);
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closePalette(); });
  input.addEventListener("input", (e) => filter(e.target.value));

  list.addEventListener("click", (e) => {
    const item = e.target.closest("[data-idx]");
    if (item) execute(filtered[Number(item.dataset.idx)]);
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      backdrop.classList.contains("open") ? closePalette() : openPalette();
      return;
    }
    if (!backdrop.classList.contains("open")) return;
    if (e.key === "Escape") closePalette();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % Math.max(1, filtered.length);
      render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + filtered.length) % Math.max(1, filtered.length);
      render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  });

  render();
  input.focus();
})();
