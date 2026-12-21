const form = document.getElementById("form");
const inputValue = document.getElementById("value-real");
const selectedCurrency = document.getElementById("currency");
const resultEl = document.getElementById("result");
const rateInfoEl = document.getElementById("rate-info");
const errorMsgEl = document.getElementById("error-msg");

// Taxas de referência (fallback caso a API esteja indisponível)
const rates = {
  USD: { rate: 5.50, locale: "en-US", label: "Dólar (USD)" },
  EUR: { rate: 6.00, locale: "de-DE", label: "Euro (EUR)" },
  GBP: { rate: 7.10, locale: "en-GB", label: "Libra (GBP)" },
  ARS: { rate: 0.0055, locale: "es-AR", label: "Peso Argentino (ARS)" }
};

let rateSource = "Taxa de referência local";

async function fetchLiveRates() {
  try {
    const res = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL,ARS-BRL");
    if (!res.ok) return;
    const data = await res.json();
    if (data.USDBRL) rates.USD.rate = parseFloat(data.USDBRL.bid);
    if (data.EURBRL) rates.EUR.rate = parseFloat(data.EURBRL.bid);
    if (data.GBPBRL) rates.GBP.rate = parseFloat(data.GBPBRL.bid);
    if (data.ARSBRL) rates.ARS.rate = parseFloat(data.ARSBRL.bid);
    rateSource = "Cotação em tempo real (AwesomeAPI)";
    convert(false);
  } catch (_) {
    // Mantém taxas de fallback silenciosamente
  }
}

function convert(animate = true) {
  const amount = parseFloat(inputValue.value);
  const code = selectedCurrency.value;

  if (Number.isNaN(amount) || amount <= 0) {
    errorMsgEl.textContent = "Informe um valor numérico maior que zero.";
    return;
  }

  errorMsgEl.textContent = "";
  const cfg = rates[code];
  const converted = amount / cfg.rate;

  const formatted = converted.toLocaleString(cfg.locale, {
    style: "currency",
    currency: code
  });

  resultEl.textContent = formatted;
  rateInfoEl.textContent = `1 ${code} ≈ R$ ${cfg.rate.toFixed(4)} · ${rateSource}`;

  if (animate && resultEl.animate) {
    resultEl.animate(
      [{ opacity: 0.3, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 280, easing: "ease-out" }
    );
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  convert(true);
});

inputValue.addEventListener("input", () => convert(false));
selectedCurrency.addEventListener("change", () => convert(true));

convert(false);
fetchLiveRates();
