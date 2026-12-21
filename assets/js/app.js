/**
 * Interface interativa do catálogo Web-Development (Estilo Editorial Uncommon)
 * Filtragem, busca, scroll horizontal de categorias, carrossel hero, modo Grid/Lista, tema Light/Dark e modal de preview.
 */
(function () {
  const { categories, projects } = window.PORTFOLIO_CONFIG;

  const state = {
    category: "all",
    query: "",
    viewMode: localStorage.getItem("wd_view_mode") || "grid",
    theme: localStorage.getItem("wd_theme_v2") || "light",
    heroSlide: 0
  };

  const heroSlides = [
    {
      title: "Explore interfaces criadas com código em ascensão",
      desc: `Coleção autoral de ${projects.length} projetos front-end: clones de produtos, landing pages, telas de autenticação, componentes 3D e estudos interativos em JavaScript.`,
      cta: "Explorar Agora",
      cat: "all"
    },
    {
      title: "Landing pages prontas para converter e encantar",
      desc: "Layouts modernos com Bento Grid, playgrounds interativos, alternância de planos Mensal/Anual e responsividade nativa sem build.",
      cta: "Ver Landing Pages",
      cat: "lp"
    },
    {
      title: "Micro-interações 3D e componentes reutilizáveis",
      desc: "Cartões em glassmorphism com tilt sensível ao cursor, skeleton loaders dinâmicos e animações em CSS puro prontos para testar.",
      cta: "Ver Componentes",
      cat: "components"
    }
  ];

  const els = {
    filterNav: document.getElementById("filter-nav"),
    filterScrollPrev: document.getElementById("filter-scroll-prev"),
    filterScrollNext: document.getElementById("filter-scroll-next"),
    projectsContainer: document.getElementById("projects-container"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    searchKbd: document.getElementById("search-kbd"),
    resultsSummary: document.getElementById("results-summary"),
    activePathLabel: document.getElementById("active-path-label"),
    emptyState: document.getElementById("empty-state"),
    resetBtn: document.getElementById("btn-reset-filters"),
    btnViewGrid: document.getElementById("btn-view-grid"),
    btnViewList: document.getElementById("btn-view-list"),
    themeToggle: document.getElementById("theme-toggle"),
    btnRandom: document.getElementById("btn-random-project"),
    heroTitle: document.getElementById("hero-slide-title"),
    heroDesc: document.getElementById("hero-slide-desc"),
    heroPrimaryCta: document.getElementById("hero-primary-cta"),
    heroNextSlide: document.getElementById("hero-next-slide"),
    heroDots: document.getElementById("hero-slide-dots"),
    heroSvgCount: document.getElementById("hero-svg-count"),
    footerTotal: document.getElementById("stat-total-footer"),
    // Modal
    modal: document.getElementById("preview-modal"),
    modalTitle: document.getElementById("modal-project-title"),
    modalPath: document.getElementById("modal-project-path"),
    modalDot: document.getElementById("modal-cat-dot"),
    modalGithub: document.getElementById("modal-github-link"),
    modalOpen: document.getElementById("modal-open-link"),
    modalClose: document.getElementById("modal-close-btn"),
    modalIframe: document.getElementById("modal-iframe"),
    modalWrapper: document.getElementById("modal-iframe-wrapper")
  };

  const icons = {
    arrowUpRight: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"/></svg>`,
    code: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 11L2.5 8L5.5 5M10.5 5L13.5 8L10.5 11"/></svg>`,
    eye: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8s-2.5 4.5-6.5 4.5S1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/></svg>`,
    sun: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3.2"/><path d="M8 1.5v1.5M8 13v1.5M2.8 2.8l1.1 1.1M12.1 12.1l1.1 1.1M1.5 8H3M13 8h1.5M2.8 13.2l1.1-1.1M12.1 3.9l1.1-1.1"/></svg>`,
    moon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 9.8A5.8 5.8 0 016.2 2.5a5.8 5.8 0 107.3 7.3z"/></svg>`
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("wd_theme_v2", theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#111112" : "#fafafa");
    }

    if (els.themeToggle) {
      const isDark = theme === "dark";
      els.themeToggle.innerHTML = `<span class="profile-avatar-dot" aria-hidden="true">${isDark ? icons.sun : icons.moon}</span><span>${isDark ? "Light" : "Dark"}</span>`;
      els.themeToggle.setAttribute("aria-label", isDark ? "Mudar para tema claro" : "Mudar para tema escuro");
    }
  }

  function applyViewMode(mode) {
    state.viewMode = mode;
    localStorage.setItem("wd_view_mode", mode);

    els.projectsContainer.classList.toggle("view-grid", mode === "grid");
    els.projectsContainer.classList.toggle("view-list", mode === "list");

    els.btnViewGrid.classList.toggle("active", mode === "grid");
    els.btnViewList.classList.toggle("active", mode === "list");
  }

  function renderHeroSlide(index) {
    state.heroSlide = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[state.heroSlide];
    if (els.heroTitle) els.heroTitle.textContent = slide.title;
    if (els.heroDesc) els.heroDesc.textContent = slide.desc;
    if (els.heroPrimaryCta) {
      els.heroPrimaryCta.textContent = slide.cta;
      els.heroPrimaryCta.dataset.targetCat = slide.cat;
    }
    if (els.heroDots) {
      els.heroDots.querySelectorAll(".slide-dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === state.heroSlide);
      });
    }
  }

  function syncFromURL() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && categories.some((c) => c.id === cat)) {
      state.category = cat;
    }
  }

  function updateURLCategory(cat) {
    try {
      const url = new URL(window.location.href);
      if (cat === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", cat);
      window.history.replaceState({}, "", url);
    } catch (_) {
      // Ignora em ambientes file:// restritos
    }
  }

  function updateFilterScrollButtons() {
    if (!els.filterNav || !els.filterScrollPrev || !els.filterScrollNext) return;
    const { scrollLeft, scrollWidth, clientWidth } = els.filterNav;
    const hasOverflow = scrollWidth - clientWidth > 2;
    els.filterScrollPrev.hidden = !hasOverflow || scrollLeft <= 2;
    els.filterScrollNext.hidden = !hasOverflow || scrollLeft + clientWidth >= scrollWidth - 2;
  }

  function renderCategoryTabs() {
    const counts = projects.reduce(
      (acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      },
      { all: projects.length }
    );

    els.filterNav.innerHTML = categories
      .map((cat) => {
        const isActive = state.category === cat.id;
        const count = counts[cat.id] || 0;
        return `
          <button
            type="button"
            class="filter-tab ${isActive ? "active" : ""}"
            data-category="${cat.id}"
            aria-pressed="${isActive}"
          >
            <span class="cat-dot ${cat.dotClass}"></span>
            <span>${cat.label}</span>
            <span class="tab-count">${count}</span>
          </button>
        `;
      })
      .join("");

    updateFilterScrollButtons();
  }

  function openPreviewModal(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project || !els.modal) return;

    els.modalTitle.textContent = project.title;
    els.modalPath.textContent = project.pathLabel;
    els.modalDot.className = `cat-dot ${project.dotClass}`;
    els.modalGithub.href = project.githubUrl;
    els.modalOpen.href = project.liveUrl;
    els.modalIframe.src = project.liveUrl;

    els.modal.classList.add("open");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closePreviewModal() {
    if (!els.modal || !els.modal.classList.contains("open")) return;
    els.modal.classList.remove("open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      if (!els.modal.classList.contains("open")) {
        els.modalIframe.src = "about:blank";
      }
    }, 200);
  }

  function renderProjects() {
    const query = state.query.toLowerCase();

    const filtered = projects.filter((item) => {
      const matchesCat = state.category === "all" || item.category === state.category;
      const matchesQuery =
        query === "" ||
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.pathLabel.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query));

      return matchesCat && matchesQuery;
    });

    const activeCatObj = categories.find((c) => c.id === state.category);
    els.activePathLabel.textContent = activeCatObj ? activeCatObj.label : "Todos";
    els.resultsSummary.textContent = `${filtered.length} de ${projects.length} projetos`;

    if (filtered.length === 0) {
      els.projectsContainer.innerHTML = "";
      els.emptyState.style.display = "block";
      return;
    }

    els.emptyState.style.display = "none";

    els.projectsContainer.innerHTML = filtered
      .map((item, idx) => {
        const indexNumber = String(idx + 1).padStart(2, "0");
        const delay = Math.min(idx * 24, 240);
        return `
          <article class="project-item" data-id="${item.id}" style="animation-delay:${delay}ms">
            <div class="card-preview">
              <div class="preview-media">
                <a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" tabindex="-1">
                  <img
                    src="${item.image}"
                    alt="Preview do projeto ${item.title}"
                    class="preview-img"
                    loading="lazy"
                    onerror="this.src='components/modern-loading/img.png'"
                  >
                </a>
                <div class="preview-overlay">
                  <button type="button" class="btn-quick-preview" data-preview-id="${item.id}" title="Pré-visualizar aqui">
                    ${icons.eye}
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="card-content">
              <div class="card-header-row">
                <span class="card-index">#${indexNumber}</span>
                <span class="card-category-tag">
                  <span class="cat-dot ${item.dotClass}"></span>
                  ${item.categoryName}
                </span>
              </div>

              <h2 class="card-title">
                <a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer">${item.title}</a>
              </h2>

              <p class="card-description">${item.desc}</p>

              <div class="card-tech-list">
                ${item.tags.map((tag) => `<button type="button" class="tech-badge" data-tag="${tag}" title="Filtrar por ${tag}">${tag}</button>`).join("")}
              </div>

              <div class="card-footer-actions">
                <a
                  href="${item.githubUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-link action-secondary"
                  title="Inspecionar código-fonte no GitHub"
                >
                  ${icons.code}
                  <span>Fonte</span>
                </a>

                <div style="display:flex;gap:0.4rem;align-items:center;">
                  <button
                    type="button"
                    class="action-link action-secondary"
                    data-preview-id="${item.id}"
                    title="Pré-visualização rápida"
                  >
                    ${icons.eye}
                  </button>
                  <a
                    href="${item.liveUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="action-link action-primary"
                    title="Abrir projeto em nova aba"
                  >
                    <span>Abrir</span>
                    ${icons.arrowUpRight}
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetAllFilters() {
    state.category = "all";
    state.query = "";
    els.searchInput.value = "";
    els.searchClear.style.display = "none";
    els.searchKbd.style.display = "inline-block";
    updateURLCategory("all");
    renderCategoryTabs();
    renderProjects();
  }

  function bindEvents() {
    els.filterNav.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      const selectedCat = btn.dataset.category;
      if (selectedCat === state.category) return;
      state.category = selectedCat;
      updateURLCategory(selectedCat);
      renderCategoryTabs();
      renderProjects();
      const activeBtn = els.filterNav.querySelector(".filter-tab.active");
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      }
    });

    // Scroll horizontal nas categorias
    els.filterNav.addEventListener("scroll", updateFilterScrollButtons, { passive: true });
    window.addEventListener("resize", updateFilterScrollButtons);

    els.filterNav.addEventListener("wheel", (e) => {
      if (els.filterNav.scrollWidth > els.filterNav.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        els.filterNav.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    if (els.filterScrollPrev) {
      els.filterScrollPrev.addEventListener("click", () => {
        els.filterNav.scrollBy({ left: -200, behavior: "smooth" });
      });
    }
    if (els.filterScrollNext) {
      els.filterScrollNext.addEventListener("click", () => {
        els.filterNav.scrollBy({ left: 200, behavior: "smooth" });
      });
    }

    // Hero Carrossel
    if (els.heroNextSlide) {
      els.heroNextSlide.addEventListener("click", () => renderHeroSlide(state.heroSlide + 1));
    }
    if (els.heroDots) {
      els.heroDots.addEventListener("click", (e) => {
        const dot = e.target.closest(".slide-dot");
        if (dot) renderHeroSlide(Number(dot.dataset.slide));
      });
    }
    if (els.heroPrimaryCta) {
      els.heroPrimaryCta.addEventListener("click", () => {
        const targetCat = els.heroPrimaryCta.dataset.targetCat;
        if (targetCat && targetCat !== state.category) {
          state.category = targetCat;
          updateURLCategory(targetCat);
          renderCategoryTabs();
          renderProjects();
        }
      });
    }

    els.projectsContainer.addEventListener("click", (e) => {
      const previewBtn = e.target.closest("[data-preview-id]");
      if (previewBtn) {
        e.preventDefault();
        openPreviewModal(previewBtn.dataset.previewId);
        return;
      }

      const tagBtn = e.target.closest("[data-tag]");
      if (tagBtn) {
        const tag = tagBtn.dataset.tag;
        state.category = "all";
        state.query = tag;
        els.searchInput.value = tag;
        els.searchClear.style.display = "block";
        els.searchKbd.style.display = "none";
        updateURLCategory("all");
        renderCategoryTabs();
        renderProjects();
        document.getElementById("catalog-grid").scrollIntoView({ behavior: "smooth" });
      }
    });

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      const hasQuery = state.query.length > 0;
      els.searchClear.style.display = hasQuery ? "block" : "none";
      els.searchKbd.style.display = hasQuery ? "none" : "inline-block";
      renderProjects();
    });

    els.searchClear.addEventListener("click", () => {
      els.searchInput.value = "";
      state.query = "";
      els.searchClear.style.display = "none";
      els.searchKbd.style.display = "inline-block";
      els.searchInput.focus();
      renderProjects();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.modal.classList.contains("open")) {
        closePreviewModal();
        return;
      }
      if (e.key === "/" && document.activeElement !== els.searchInput && !els.modal.classList.contains("open")) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === "Escape" && document.activeElement === els.searchInput) {
        if (state.query) els.searchClear.click();
        else els.searchInput.blur();
      }
    });

    els.btnViewGrid.addEventListener("click", () => applyViewMode("grid"));
    els.btnViewList.addEventListener("click", () => applyViewMode("list"));

    if (els.themeToggle) {
      els.themeToggle.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    if (els.resetBtn) {
      els.resetBtn.addEventListener("click", resetAllFilters);
    }

    if (els.btnRandom) {
      els.btnRandom.addEventListener("click", () => {
        const randomProject = projects[Math.floor(Math.random() * projects.length)];
        if (randomProject) openPreviewModal(randomProject.id);
      });
    }

    const backToTop = document.getElementById("btn-back-to-top");
    const fabTop = document.getElementById("fab-top");
    const scrollToTop = (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    if (backToTop) backToTop.addEventListener("click", scrollToTop);
    if (fabTop) {
      fabTop.addEventListener("click", scrollToTop);
      window.addEventListener("scroll", () => {
        fabTop.classList.toggle("visible", window.scrollY > 360);
      }, { passive: true });
    }

    if (els.modalClose) els.modalClose.addEventListener("click", closePreviewModal);
    if (els.modal) {
      els.modal.addEventListener("click", (e) => {
        if (e.target === els.modal) closePreviewModal();
      });
      els.modal.querySelectorAll(".vp-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          els.modal.querySelectorAll(".vp-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          els.modalWrapper.className = `preview-iframe-wrapper vp-${btn.dataset.viewport}`;
        });
      });
    }
  }

  function init() {
    if (els.heroSvgCount) els.heroSvgCount.textContent = projects.length;
    if (els.footerTotal) els.footerTotal.textContent = `${projects.length} projetos front-end`;
    applyTheme(state.theme);
    applyViewMode(state.viewMode);
    syncFromURL();
    renderHeroSlide(0);
    renderCategoryTabs();
    renderProjects();
    bindEvents();
  }

  init();
})();
