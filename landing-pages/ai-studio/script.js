(function () {
  // Menu mobile
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Playground interativo
  const presets = {
    landing: {
      prompt: "Gerar hero responsivo + tabela de preços com toggle anual",
      steps: [
        "[00:00.12] Analisando tokens de tipografia e contraste...",
        "[00:00.38] Estruturando seção Hero + Bento Grid (HTML5 semântico)",
        "[00:00.71] Aplicando switch Mensal/Anual e acessibilidade ARIA",
        "[00:00.94] ✓ Preview publicado em https://aether.studio/preview/lp-v3"
      ]
    },
    api: {
      prompt: "Criar endpoint /v1/events com rate limit e validação de schema",
      steps: [
        "[00:00.09] Gerando schema JSON + validação estrita de payload...",
        "[00:00.34] Configurando rate limit na Edge (120 req/min)",
        "[00:00.62] Executando 14 testes automatizados de contrato...",
        "[00:00.88] ✓ API pronta e monitorada (latência p95: 42ms)"
      ]
    },
    design: {
      prompt: "Sincronizar variáveis do Figma com CSS Custom Properties",
      steps: [
        "[00:00.11] Lendo 48 tokens de cor, espaçamento e tipografia...",
        "[00:00.40] Verificando contraste WCAG AA nos temas Dark e Light",
        "[00:00.68] Abrindo Pull Request #104 com diff visual...",
        "[00:00.91] ✓ Design System atualizado sem regressões"
      ]
    }
  };

  let currentPreset = "landing";
  const promptInput = document.getElementById("pg-prompt");
  const outputEl = document.getElementById("pg-output");
  const runBtn = document.getElementById("pg-run");

  document.querySelectorAll(".pg-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".pg-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentPreset = tab.dataset.preset;
      promptInput.value = presets[currentPreset].prompt;
    });
  });

  function runSimulation() {
    const query = promptInput.value.trim() || presets[currentPreset].prompt;
    const lines = [`> aether run --prompt "${query}"`, ...presets[currentPreset].steps];
    outputEl.textContent = "";
    runBtn.disabled = true;

    lines.forEach((line, idx) => {
      setTimeout(() => {
        outputEl.textContent += (idx === 0 ? "" : "\n") + line;
        if (idx === lines.length - 1) runBtn.disabled = false;
      }, idx * 240);
    });
  }

  if (runBtn) {
    runBtn.addEventListener("click", runSimulation);
    runSimulation();
  }

  // Toggle Mensal / Anual
  document.querySelectorAll(".bill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".bill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.billing;
      document.querySelectorAll(".dyn-price").forEach((el) => {
        el.textContent = mode === "yearly" ? el.dataset.yearly : el.dataset.monthly;
      });
    });
  });

  // Formulário de acesso
  const waitlistForm = document.getElementById("waitlist-form");
  const waitlistMsg = document.getElementById("waitlist-msg");
  if (waitlistForm) {
    waitlistForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("waitlist-email").value.trim();
      waitlistMsg.textContent = `Convite enviado para ${email}! Verifique sua caixa de entrada.`;
      waitlistForm.reset();
    });
  }
})();
