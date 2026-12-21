(function () {
  const STORAGE_KEY = "fluxo_kanban_tasks_v1";
  const defaultTasks = [
    { id: 1, title: "Definir tokens de tipografia e paleta do Design System", priority: "alta", col: "todo" },
    { id: 2, title: "Implementar testes de responsividade no mobile", priority: "media", col: "todo" },
    { id: 3, title: "Criar animações de micro-interação nos cards", priority: "alta", col: "doing" },
    { id: 4, title: "Otimizar imagens do portfólio para carregamento rápido", priority: "baixa", col: "done" },
    { id: 5, title: "Publicar atualização no GitHub Pages", priority: "media", col: "done" }
  ];

  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || [...defaultTasks];
  let query = "";
  let draggedId = null;

  const cols = ["todo", "doing", "done"];
  const lists = {
    todo: document.getElementById("list-todo"),
    doing: document.getElementById("list-doing"),
    done: document.getElementById("list-done")
  };
  const counts = {
    todo: document.getElementById("count-todo"),
    doing: document.getElementById("count-doing"),
    done: document.getElementById("count-done")
  };

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function render() {
    cols.forEach((c) => {
      const items = tasks.filter((t) => t.col === c && (!query || t.title.toLowerCase().includes(query)));
      counts[c].textContent = items.length;
      lists[c].innerHTML = items.map((t) => {
        const idx = cols.indexOf(c);
        return `
          <article class="task-card" draggable="true" data-id="${t.id}">
            <div class="task-top">
              <span class="prio prio-${t.priority}">${t.priority}</span>
              <button type="button" class="task-del" data-del="${t.id}" aria-label="Remover tarefa">✕</button>
            </div>
            <p class="task-title">${t.title}</p>
            <div class="task-moves">
              ${idx > 0 ? `<button type="button" class="move-btn" data-move="${t.id}" data-dir="-1">← Voltar</button>` : ""}
              ${idx < cols.length - 1 ? `<button type="button" class="move-btn" data-move="${t.id}" data-dir="1">Avançar →</button>` : ""}
            </div>
          </article>
        `;
      }).join("");
    });
  }

  document.getElementById("add-task-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const titleEl = document.getElementById("task-title");
    const title = titleEl.value.trim();
    if (!title) return;
    tasks.unshift({
      id: Date.now(),
      title,
      priority: document.getElementById("task-priority").value,
      col: document.getElementById("task-column").value
    });
    titleEl.value = "";
    save();
    render();
  });

  document.getElementById("board-search").addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    render();
  });

  document.getElementById("btn-reset-board").addEventListener("click", () => {
    tasks = defaultTasks.map((t) => ({ ...t }));
    save();
    render();
  });

  document.getElementById("kanban-columns").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del]");
    if (delBtn) {
      tasks = tasks.filter((t) => t.id !== Number(delBtn.dataset.del));
      save();
      render();
      return;
    }
    const moveBtn = e.target.closest("[data-move]");
    if (moveBtn) {
      const task = tasks.find((t) => t.id === Number(moveBtn.dataset.move));
      if (!task) return;
      const nextIdx = cols.indexOf(task.col) + Number(moveBtn.dataset.dir);
      if (nextIdx >= 0 && nextIdx < cols.length) {
        task.col = cols[nextIdx];
        save();
        render();
      }
    }
  });

  // Drag & Drop
  document.getElementById("kanban-columns").addEventListener("dragstart", (e) => {
    const card = e.target.closest(".task-card");
    if (!card) return;
    draggedId = Number(card.dataset.id);
    card.classList.add("dragging");
  });

  document.getElementById("kanban-columns").addEventListener("dragend", (e) => {
    const card = e.target.closest(".task-card");
    if (card) card.classList.remove("dragging");
    Object.values(lists).forEach((l) => l.classList.remove("drag-over"));
  });

  Object.values(lists).forEach((list) => {
    list.addEventListener("dragover", (e) => {
      e.preventDefault();
      list.classList.add("drag-over");
    });
    list.addEventListener("dragleave", () => list.classList.remove("drag-over"));
    list.addEventListener("drop", (e) => {
      e.preventDefault();
      list.classList.remove("drag-over");
      const task = tasks.find((t) => t.id === draggedId);
      if (task) {
        task.col = list.dataset.col;
        save();
        render();
      }
    });
  });

  render();
})();
