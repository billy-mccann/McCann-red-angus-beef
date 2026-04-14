const hamburgerInput = document.querySelector("#hamburger-lbs");
const quarterInput = document.querySelector("#quarter-count");
const hamburgerTotal = document.querySelector("#hamburger-total");
const quarterTotal = document.querySelector("#quarter-total");
const grandTotal = document.querySelector("#grand-total");
const orderForm = document.querySelector("#order-form");
const submissionCard = document.querySelector("#submission-card");
const submissionMessage = document.querySelector("#submission-message");

const hamburgerPricePerPound = 9;
const quarterBeefPrice = 1250;

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function updateTotals() {
  if (!hamburgerInput || !quarterInput) {
    return;
  }

  const hamburgerPounds = Number(hamburgerInput.value) || 0;
  const quarterBeefs = Number(quarterInput.value) || 0;
  const hamburgerCost = hamburgerPounds * hamburgerPricePerPound;
  const quarterCost = quarterBeefs * quarterBeefPrice;
  const total = hamburgerCost + quarterCost;

  hamburgerTotal.textContent = formatCurrency(hamburgerCost);
  quarterTotal.textContent = formatCurrency(quarterCost);
  grandTotal.textContent = formatCurrency(total);
}

if (hamburgerInput && quarterInput) {
  hamburgerInput.addEventListener("input", updateTotals);
  quarterInput.addEventListener("input", updateTotals);
  updateTotals();
}

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(orderForm);
    const customerName = formData.get("customerName");
    const hamburgerPounds = Number(formData.get("hamburgerPounds")) || 0;
    const quarterBeefs = Number(formData.get("quarterBeefs")) || 0;

    submissionMessage.textContent = `${customerName}, your request for ${hamburgerPounds} lb of hamburger and ${quarterBeefs} quarter beef(s) has been prepared. We will follow up to confirm pricing, pickup, and availability.`;
    submissionCard.hidden = false;
  });
}
