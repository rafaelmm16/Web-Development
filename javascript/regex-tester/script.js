(function () {
  const patternInput = document.getElementById("regex-pattern");
  const flagsInput = document.getElementById("regex-flags");
  const testText = document.getElementById("test-text");
  const highlightBox = document.getElementById("highlight-box");
  const matchCount = document.getElementById("match-count");
  const errorEl = document.getElementById("regex-error");

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function evaluate() {
    const pattern = patternInput.value;
    const flags = flagsInput.value.replace(/[^gimsuy]/g, "");
    const text = testText.value;

    if (!pattern) {
      errorEl.textContent = "";
      matchCount.textContent = "0 matches";
      highlightBox.textContent = text;
      return;
    }

    try {
      const regex = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      errorEl.textContent = "";

      let count = 0;
      let lastIndex = 0;
      let html = "";
      let m;

      while ((m = regex.exec(text)) !== null) {
        if (m[0] === "") {
          regex.lastIndex++;
          continue;
        }
        count++;
        html += escapeHtml(text.slice(lastIndex, m.index));
        html += `<mark>${escapeHtml(m[0])}</mark>`;
        lastIndex = m.index + m[0].length;
        if (!flags.includes("g")) break;
      }

      html += escapeHtml(text.slice(lastIndex));
      highlightBox.innerHTML = html;
      matchCount.textContent = `${count} ${count === 1 ? "match" : "matches"}`;
    } catch (err) {
      errorEl.textContent = `RegEx inválida: ${err.message}`;
      matchCount.textContent = "Erro";
      highlightBox.textContent = text;
    }
  }

  document.getElementById("presets").addEventListener("click", (e) => {
    const btn = e.target.closest(".preset-btn");
    if (!btn) return;
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    patternInput.value = btn.dataset.pattern;
    flagsInput.value = btn.dataset.flags;
    evaluate();
  });

  patternInput.addEventListener("input", evaluate);
  flagsInput.addEventListener("input", evaluate);
  testText.addEventListener("input", evaluate);

  evaluate();
})();
