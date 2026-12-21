(function () {
  const form = document.getElementById("form-exemplo");
  if (!form) return;

  const fields = {
    nome: document.getElementById("nome"),
    email: document.getElementById("email"),
    senha: document.getElementById("senha"),
    confirmar: document.getElementById("confirmar-senha")
  };

  const msgs = {
    nome: document.getElementById("msg-nome"),
    email: document.getElementById("msg-email"),
    senha: document.getElementById("msg-senha"),
    confirmar: document.getElementById("msg-confirmar")
  };

  const strengthFill = document.getElementById("strength-fill");
  const feedback = document.getElementById("feedback");

  function setFieldState(input, msgEl, isValid, message) {
    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-invalid", !isValid);
    msgEl.textContent = message;
    msgEl.classList.toggle("ok", isValid);
    return isValid;
  }

  function validateNome() {
    const val = fields.nome.value.trim();
    if (val.length < 3) {
      return setFieldState(fields.nome, msgs.nome, false, "Informe pelo menos 3 caracteres.");
    }
    return setFieldState(fields.nome, msgs.nome, true, "Nome válido.");
  }

  function validateEmail() {
    const val = fields.email.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    return setFieldState(fields.email, msgs.email, ok, ok ? "E-mail válido." : "Digite um e-mail válido.");
  }

  function validateSenha() {
    const val = fields.senha.value;
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
    strengthFill.style.width = `${score * 25}%`;
    strengthFill.style.backgroundColor = colors[Math.max(0, score - 1)];

    if (val.length < 8) {
      return setFieldState(fields.senha, msgs.senha, false, "A senha deve ter no mínimo 8 caracteres.");
    }
    const labels = ["Fraca", "Razoável", "Boa", "Forte"];
    return setFieldState(fields.senha, msgs.senha, true, `Força da senha: ${labels[score - 1]}.`);
  }

  function validateConfirmar() {
    const ok = fields.confirmar.value.length > 0 && fields.confirmar.value === fields.senha.value;
    return setFieldState(
      fields.confirmar,
      msgs.confirmar,
      ok,
      ok ? "As senhas coincidem." : "As senhas não conferem."
    );
  }

  fields.nome.addEventListener("input", validateNome);
  fields.email.addEventListener("input", validateEmail);
  fields.senha.addEventListener("input", () => {
    validateSenha();
    if (fields.confirmar.value) validateConfirmar();
  });
  fields.confirmar.addEventListener("input", validateConfirmar);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const valid = [validateNome(), validateEmail(), validateSenha(), validateConfirmar()].every(Boolean);

    if (valid) {
      feedback.className = "feedback success";
      feedback.textContent = `Cadastro validado com sucesso para ${fields.nome.value.trim()}!`;
    } else {
      feedback.className = "feedback error";
      feedback.textContent = "Corrija os campos destacados antes de enviar.";
    }
  });
})();
