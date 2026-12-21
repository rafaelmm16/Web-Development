(function () {
  const amountRange = document.getElementById("range-amount");
  const monthsRange = document.getElementById("range-months");
  const valAmount = document.getElementById("val-amount");
  const valMonths = document.getElementById("val-months");
  const resNova = document.getElementById("res-novapay");
  const resGain = document.getElementById("res-gain");
  const resPoup = document.getElementById("res-poupanca");
  const resDiff = document.getElementById("res-diff");

  const fmt = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  function updateSim() {
    const principal = Number(amountRange.value);
    const months = Number(monthsRange.value);

    // Taxas mensais equivalentes aproximadas (108% CDI ~ 11.8% a.a., Poupança ~ 6.17% a.a.)
    const rateNova = Math.pow(1.118, 1 / 12) - 1;
    const ratePoup = Math.pow(1.0617, 1 / 12) - 1;

    const totalNova = principal * Math.pow(1 + rateNova, months);
    const totalPoup = principal * Math.pow(1 + ratePoup, months);
    const gain = totalNova - principal;
    const diff = totalNova - totalPoup;

    valAmount.textContent = principal.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
    valMonths.textContent = `${months} ${months === 1 ? "mês" : "meses"}`;
    resNova.textContent = fmt(totalNova);
    resGain.textContent = `+ ${fmt(gain)} de rendimento estimado`;
    resPoup.textContent = fmt(totalPoup);
    resDiff.textContent = `Você ganha ${fmt(diff)} a mais no NovaPay`;
  }

  amountRange.addEventListener("input", updateSim);
  monthsRange.addEventListener("input", updateSim);
  updateSim();

  document.getElementById("fintech-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("fintech-email").value.trim();
    document.getElementById("fintech-msg").textContent = `Convite enviado para ${email}!`;
    e.target.reset();
  });
})();
