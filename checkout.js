const CART_STORAGE_KEY = "mello-cart-v1";
const CHECKOUT_STORAGE_KEY = "mello-checkout-v1";
const DELIVERY_RATES = { standard: 0, express: 49 };
const PROMO_CODE = "MELLO10";
const PROMO_RATE = 0.1;

const checkoutForm = document.querySelector("#checkout-form");
const checkoutItems = document.querySelector("#checkout-items");
const checkoutEmpty = document.querySelector("#checkout-empty");
const checkoutProgress = document.querySelector("#checkout-progress");
const checkoutConfirmation = document.querySelector("#checkout-confirmation");
const promoInput = document.querySelector("#promo-code");
const promoMessage = document.querySelector("#promo-message");
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

let checkoutState = loadCheckoutState();
let promoApplied = false;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function loadCheckoutState() {
  const savedCheckout = sessionStorage.getItem(CHECKOUT_STORAGE_KEY);
  if (!savedCheckout) {
    return { source: "", items: [], error: "Add something lovely to your bag before checking out." };
  }

  let data;
  try {
    data = JSON.parse(savedCheckout);
  } catch (error) {
    console.error("Could not read the Mello checkout session.", error);
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
    return { source: "", items: [], error: "Your checkout could not be loaded. Please return to your bag." };
  }

  if (!data || !["buy-now", "cart"].includes(data.source) || !Array.isArray(data.items)) {
    console.error("The Mello checkout session has an invalid format.");
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
    return { source: "", items: [], error: "Your checkout could not be loaded. Please return to your bag." };
  }

  const hasInvalidItem = data.items.some((item) => (
    !item
    || typeof item.name !== "string"
    || typeof item.variant !== "string"
    || typeof item.image !== "string"
    || !Number.isFinite(item.price)
    || item.price < 0
    || !Number.isSafeInteger(item.quantity)
    || item.quantity < 1
    || item.available !== true
  ));
  if (hasInvalidItem || data.items.length === 0) {
    console.error("The Mello checkout session contains unavailable or invalid items.");
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
    return {
      source: "",
      items: [],
      error: hasInvalidItem
        ? "An item in your order is no longer available. Please return to your bag."
        : "Add something lovely to your bag before checking out.",
    };
  }

  return { source: data.source, items: data.items };
}

function formatPrice(amount) {
  return currency.format(amount);
}

function getTotals() {
  const subtotal = checkoutState.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryType = checkoutForm.querySelector('input[name="delivery"]:checked')?.value || "standard";
  const delivery = DELIVERY_RATES[deliveryType];
  const discount = promoApplied ? Math.round(subtotal * PROMO_RATE * 100) / 100 : 0;
  return { subtotal, delivery, discount, total: subtotal + delivery - discount };
}

function renderCheckoutItems() {
  checkoutItems.innerHTML = checkoutState.items.map((item, index) => `
    <article class="checkout-item">
      <div class="checkout-item-image">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(`${item.name} in ${item.variant}`)}">
      </div>
      <div class="checkout-item-info">
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.variant)} · ${formatPrice(item.price)} each</p>
        <div class="checkout-item-controls" aria-label="Quantity for ${escapeHtml(item.name)}">
          <button type="button" data-item-index="${index}" data-quantity-change="-1" aria-label="Decrease quantity">−</button>
          <span>Qty ${item.quantity}</span>
          <button type="button" data-item-index="${index}" data-quantity-change="1" aria-label="Increase quantity">+</button>
          <button class="checkout-remove" type="button" data-remove-item="${index}" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
        </div>
      </div>
      <strong class="checkout-item-price">${formatPrice(item.price * item.quantity)}</strong>
    </article>
  `).join("");
}

function updateTotals() {
  const { subtotal, delivery, discount, total } = getTotals();
  document.querySelector("#checkout-subtotal").textContent = formatPrice(subtotal);
  document.querySelector("#checkout-delivery").textContent = delivery ? formatPrice(delivery) : "Free";
  document.querySelector("#checkout-discount").textContent = `−${formatPrice(discount)}`;
  document.querySelector("#discount-row").hidden = discount === 0;
  document.querySelector("#checkout-total").textContent = formatPrice(total);
}

function renderCheckout() {
  const hasItems = checkoutState.items.length > 0;
  checkoutForm.hidden = !hasItems;
  checkoutEmpty.hidden = hasItems;
  checkoutProgress.hidden = !hasItems;

  if (!hasItems) {
    document.querySelector("#checkout-empty-title").textContent = checkoutState.error
      ? "Your checkout needs attention"
      : "Your checkout is empty";
    document.querySelector("#checkout-empty-message").textContent =
      checkoutState.error || "Add something lovely to your bag before checking out.";
    return;
  }

  renderCheckoutItems();
  updateTotals();
}

function persistCheckoutChanges() {
  sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(checkoutState));
  if (checkoutState.source === "cart") {
    const cartItems = checkoutState.items.map(({ name, quantity, variant, image }) => ({
      name,
      quantity,
      variant,
      image,
    }));
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }
}

function showConfirmation(order) {
  checkoutForm.hidden = true;
  checkoutEmpty.hidden = true;
  checkoutProgress.hidden = false;
  checkoutProgress.querySelectorAll("[data-progress-step]").forEach((step) => {
    step.removeAttribute("aria-current");
    if (step.dataset.progressStep !== "confirmation") step.classList.add("is-complete");
    else step.setAttribute("aria-current", "step");
  });

  const orderLines = order.items.map((item) => `
    <div><span>${escapeHtml(item.name)} · ${escapeHtml(item.variant)} × ${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong></div>
  `).join("");
  checkoutConfirmation.innerHTML = `
    <span class="confirmation-mark" aria-hidden="true">✓</span>
    <p class="eyebrow">A lovely choice</p>
    <h1>Thank you, ${escapeHtml(order.firstName)}.</h1>
    <p>Your order is confirmed. We’ll send delivery updates to your email.</p>
    <span class="confirmation-order-id">ORDER ${escapeHtml(order.id)}</span>
    <div class="confirmation-lines">
      ${orderLines}
      <div><span>${escapeHtml(order.deliveryLabel)}</span><strong>${order.delivery ? formatPrice(order.delivery) : "Free"}</strong></div>
      ${order.discount ? `<div><span>Promo discount</span><strong>−${formatPrice(order.discount)}</strong></div>` : ""}
    </div>
    <div class="confirmation-total"><span>Order total</span><strong>${formatPrice(order.total)}</strong></div>
    <p class="confirmation-demo">Payment preference: ${escapeHtml(order.payment)}. This prototype does not process payments.</p>
    <a class="button button-primary" href="index.html#bestsellers">Continue shopping <span aria-hidden="true">›</span></a>
  `;
  checkoutConfirmation.hidden = false;
}

document.querySelector(".mobile-menu-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const navigation = document.querySelector("#checkout-navigation");
  const isOpen = navigation.classList.toggle("is-open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll("#checkout-navigation a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#checkout-navigation").classList.remove("is-open");
    document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
  });
});

checkoutForm.querySelectorAll('input[required]:not([type="radio"])').forEach((input) => {
  input.addEventListener("input", () => input.setCustomValidity(""));
});

document.querySelector('input[name="delivery"]').closest("form").addEventListener("change", (event) => {
  if (event.target.name === "delivery") updateTotals();
});

document.querySelector("#apply-promo").addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();
  promoApplied = code === PROMO_CODE;
  promoMessage.classList.toggle("is-success", promoApplied);
  promoMessage.classList.toggle("is-error", !promoApplied);
  promoMessage.textContent = promoApplied ? "MELLO10 applied — 10% off your items." : "That promo code is not valid.";
  updateTotals();
});

promoInput.addEventListener("input", () => {
  if (!promoApplied) return;
  promoApplied = false;
  promoMessage.classList.remove("is-success", "is-error");
  promoMessage.textContent = "";
  updateTotals();
});

checkoutItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity-change]");
  if (quantityButton) {
    const index = Number(quantityButton.dataset.itemIndex);
    const quantity = checkoutState.items[index].quantity + Number(quantityButton.dataset.quantityChange);
    if (quantity < 1) return;
    checkoutState.items[index].quantity = quantity;
    persistCheckoutChanges();
    renderCheckoutItems();
    updateTotals();
    return;
  }

  const removeButton = event.target.closest("[data-remove-item]");
  if (removeButton) {
    checkoutState.items.splice(Number(removeButton.dataset.removeItem), 1);
    persistCheckoutChanges();
    renderCheckout();
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!checkoutForm.reportValidity() || !checkoutState.items.length) return;
  const blankField = [...checkoutForm.querySelectorAll('input[required]:not([type="radio"])')]
    .find((input) => !input.value.trim());
  if (blankField) {
    blankField.setCustomValidity("Please complete this field.");
    blankField.reportValidity();
    return;
  }
  if (checkoutState.items.some((item) => item.available !== true)) {
    checkoutState.error = "An item in your order is no longer available.";
    checkoutState.items = [];
    renderCheckout();
    return;
  }

  const formData = new FormData(checkoutForm);
  const { subtotal, delivery, discount, total } = getTotals();
  const deliveryType = formData.get("delivery");
  const order = {
    id: `MEL-${Date.now().toString(36).toUpperCase()}`,
    firstName: String(formData.get("fullName")).trim().split(/\s+/)[0],
    payment: String(formData.get("payment")),
    deliveryLabel: deliveryType === "express" ? "Express Delivery" : "Standard Delivery",
    delivery,
    discount,
    total,
    subtotal,
    items: checkoutState.items,
  };

  if (checkoutState.source === "cart") sessionStorage.setItem(CART_STORAGE_KEY, "[]");
  sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
  showConfirmation(order);
});

renderCheckout();
