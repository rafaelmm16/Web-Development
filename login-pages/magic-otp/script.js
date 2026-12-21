(function () {
  const stepEmail = document.getElementById("step-email");
  const stepOtp = document.getElementById("step-otp");
  const emailForm = document.getElementById("email-form");
  const userEmail = document.getElementById("user-email");
  const sentTo = document.getElementById("sent-to-email");
  const demoCodeEl = document.getElementById("demo-code");
  const otpInputs = [...document.querySelectorAll("#otp-inputs input")];
  const btnVerify = document.getElementById("btn-verify");
  const feedback = document.getElementById("otp-feedback");
  const btnResend = document.getElementById("btn-resend");
  const timerEl = document.getElementById("timer");

  let expectedCode = "482910";
  let countdown = null;

  function generateCode() {
    expectedCode = String(Math.floor(100000 + Math.random() * 900000));
    demoCodeEl.textContent = expectedCode;
  }

  function startTimer() {
    clearInterval(countdown);
    let secs = 30;
    btnResend.disabled = true;
    btnResend.innerHTML = `Reenviar em <span id="timer">${secs}</span>s`;
    countdown = setInterval(() => {
      secs -= 1;
      const t = document.getElementById("timer");
      if (secs <= 0) {
        clearInterval(countdown);
        btnResend.disabled = false;
        btnResend.textContent = "Reenviar código";
      } else if (t) {
        t.textContent = secs;
      }
    }, 1000);
  }

  emailForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sentTo.textContent = userEmail.value.trim();
    generateCode();
    stepEmail.hidden = true;
    stepOtp.hidden = false;
    feedback.textContent = "";
    otpInputs.forEach((inp) => (inp.value = ""));
    otpInputs[0].focus();
    startTimer();
  });

  otpInputs.forEach((input, idx) => {
    input.addEventListener("input", (e) => {
      input.value = input.value.replace(/\D/g, "").slice(0, 1);
      if (input.value && idx < otpInputs.length - 1) {
        otpInputs[idx + 1].focus();
      }
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && idx > 0) {
        otpInputs[idx - 1].focus();
      }
    });

    input.addEventListener("paste", (e) => {
      e.preventDefault();
      const digits = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
      digits.split("").forEach((d, i) => {
        if (otpInputs[i]) otpInputs[i].value = d;
      });
      if (digits.length === 6) verify();
    });
  });

  function verify() {
    const entered = otpInputs.map((i) => i.value).join("");
    if (entered.length < 6) {
      feedback.className = "feedback err";
      feedback.textContent = "Preencha todos os 6 dígitos.";
      return;
    }
    if (entered === expectedCode) {
      feedback.className = "feedback ok";
      feedback.textContent = "Código verificado! Acesso autenticado com sucesso.";
    } else {
      feedback.className = "feedback err";
      feedback.textContent = `Código incorreto. Tente ${expectedCode}.`;
    }
  }

  btnVerify.addEventListener("click", verify);
  btnResend.addEventListener("click", () => {
    generateCode();
    feedback.className = "feedback ok";
    feedback.textContent = "Novo código enviado!";
    startTimer();
  });

  document.getElementById("btn-change-email").addEventListener("click", () => {
    clearInterval(countdown);
    stepOtp.hidden = true;
    stepEmail.hidden = false;
    userEmail.focus();
  });
})();
