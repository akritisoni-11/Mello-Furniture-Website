const products = [
  {
    name: "Cloud Sofa",
    slug: "cloud-sofa",
    price: 1299,
    compareAt: 1599,
    image: "Image/hero-sofa.png",
    category: "sofas",
    eyebrow: "Sofas · The Cloud Edit",
    rating: "4.9",
    reviews: "1,842 reviews",
    description: "Sink into generous curves and cloud-soft comfort. Luna’s low profile and tactile bouclé bring an easy, sculptural calm to everyday living.",
    variants: [
      { name: "Sea Glass", color: "#91c5c6", image: "Image/product-scene-capture.jpg", available: true },
      { name: "Blush", color: "#df9eb1", image: "Image/hero-sofa.png", available: false },
    ],
    gallery: [
      { src: "Image/product-scene-capture.jpg", alt: "Cloud Sofa in a softly styled living room", fit: "cover" },
      { src: "Image/image 30.png", alt: "Cloud Sofa in Sea Glass bouclé", fit: "contain" },
      { src: "Image/591ebf2e-5489-4b18-b641-706addc92378 1.png", alt: "The Cloud Sofa styled with coordinating furniture", fit: "contain" },
      { src: "Image/591ebf2e-5489-4b18-b641-706addc92378 2.png", alt: "The Cloud Sofa in a warm, sunlit living room", fit: "cover" },
    ],
    information: [
      { title: "Product Description", text: "A generous three-seat sofa with wraparound arms, deep cushioning and a softly tailored silhouette that looks polished from every angle." },
      { title: "Dimensions", text: "W 88” · D 39” · H 40”<br>Seat height 17” · Seat depth 24”" },
      { title: "Materials & Finish", text: "FSC-certified hardwood frame, high-resilience foam and recycled bouclé. Natural oak feet with a matte finish." },
      { title: "Care Instructions", text: "Vacuum gently with an upholstery attachment. Blot spills promptly and avoid direct sunlight to preserve colour." },
    ],
  },
  {
    name: "Moss Lounge Chair",
    slug: "moss-lounge-chair",
    price: 499,
    compareAt: 629,
    image: "Image/lounge-chair.png",
    category: "chairs",
    eyebrow: "Chairs · The Mello Edit",
    rating: "5.0",
    reviews: "Customer reviews",
    description: "A softly sculpted lounge chair with a rounded back, inviting upholstery and warm oak legs. A lovely place to settle in with a book.",
    variants: [
      { name: "Mauve", color: "#9b82ad", image: "Image/lounge-chair.png", available: true },
      { name: "Orchid", color: "#c5a6c8", image: "Image/product-gallery-05.png", available: true },
    ],
    gallery: [
      { src: "Image/lounge-chair.png", alt: "Moss Lounge Chair in mauve", fit: "contain" },
      { src: "Image/product-gallery-05.png", alt: "A sculptural lounge chair in orchid upholstery", fit: "contain" },
      { src: "Image/product-gallery-02.png", alt: "Close view of the chair’s soft upholstery", fit: "contain" },
      { src: "Image/product-gallery-04.png", alt: "Lounge seating styled in a relaxed living room", fit: "contain" },
    ],
    information: [
      { title: "Product Description", text: "A welcoming accent chair with a curved silhouette, supportive seat and gently textured upholstery." },
      { title: "Dimensions", text: "A considered footprint for reading corners and smaller living spaces." },
      { title: "Materials & Finish", text: "Soft woven upholstery with solid wood legs and a smooth natural finish." },
      { title: "Care Instructions", text: "Brush or vacuum gently using an upholstery attachment. Blot spills promptly." },
    ],
  },
  {
    name: "Drawer Chest",
    slug: "drawer-chest",
    price: 549,
    compareAt: 619,
    image: "Image/drawer-chest.png",
    category: "storage",
    eyebrow: "Storage · The Mello Edit",
    rating: "5.0",
    reviews: "Customer reviews",
    description: "A warm oak chest with a quietly playful shape and generous drawers to keep everyday essentials close and tucked away.",
    variants: [
      { name: "Warm Oak", color: "#c99b69", image: "Image/drawer-chest.png", available: true },
      { name: "Honey Oak", color: "#e1bd83", image: "Image/product-gallery-07.png", available: true },
    ],
    gallery: [
      { src: "Image/drawer-chest.png", alt: "Drawer Chest in warm oak", fit: "contain" },
      { src: "Image/product-gallery-07.png", alt: "Oak chest with softly rounded corners", fit: "contain" },
      { src: "Image/product-gallery-04.png", alt: "Warm storage pieces styled at home", fit: "contain" },
      { src: "Image/slow-living-room.png", alt: "Natural oak furniture in a sunlit room", fit: "cover" },
    ],
    information: [
      { title: "Product Description", text: "A practical, four-drawer chest with rounded edges and a warm, natural wood finish." },
      { title: "Dimensions", text: "A compact storage piece designed for bedrooms, hallways and considered living spaces." },
      { title: "Materials & Finish", text: "Oak-finish timber with smooth drawer runners and softly rounded details." },
      { title: "Care Instructions", text: "Wipe with a soft, dry cloth. Keep away from excess moisture and direct heat." },
    ],
  },
  {
    name: "Orbit Side Table",
    slug: "orbit-side-table",
    price: 189,
    compareAt: 212,
    image: "Image/side-table.png",
    category: "tables",
    eyebrow: "Tables · The Mello Edit",
    rating: "4.0",
    reviews: "Customer reviews",
    description: "A playful sculptural side table with rounded forms and a handy surface for the little things you like to keep within reach.",
    variants: [
      { name: "Honey", color: "#e4bd5c", image: "Image/side-table.png", available: true },
      { name: "Powder Blue", color: "#9eb8dc", image: "Image/product-gallery-08.png", available: true },
    ],
    gallery: [
      { src: "Image/side-table.png", alt: "Orbit Side Table in honey", fit: "contain" },
      { src: "Image/product-gallery-08.png", alt: "Orbit Side Table in powder blue", fit: "contain" },
      { src: "Image/slow-living-room.png", alt: "A side table styled in a warm living room", fit: "cover" },
      { src: "Image/product-gallery-04.png", alt: "Sculptural furniture pieces styled together", fit: "contain" },
    ],
    information: [
      { title: "Product Description", text: "A compact side table with a rounded, sculptural profile and a useful tabletop for everyday essentials." },
      { title: "Dimensions", text: "A versatile accent size for beside a sofa, armchair or bed." },
      { title: "Materials & Finish", text: "Smooth, durable finish in a warm honey tone with softly rounded edges." },
      { title: "Care Instructions", text: "Wipe clean with a soft damp cloth and dry immediately." },
    ],
  },
];

const CART_STORAGE_KEY = "mello-cart-v1";
const CHECKOUT_STORAGE_KEY = "mello-checkout-v1";
const cart = new Map();
const favourites = new Set();
const searchPanel = document.querySelector("#search-panel");
const searchInput = document.querySelector("#site-search");
const searchEmpty = document.querySelector("#search-empty");
const drawer = document.querySelector("#cart-drawer");
const scrim = document.querySelector("#page-scrim");
const dialog = document.querySelector("#site-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
const mobileMenu = document.querySelector("#primary-navigation");
const mobileMenuButton = document.querySelector(".mobile-menu-button");
const productPage = document.querySelector("#product-page");
let activeProduct = null;
let productPageState = null;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function closeMobileMenu() {
  mobileMenu.classList.remove("is-open");
  mobileMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.setAttribute("aria-label", "Open navigation");
}

function getProduct(name) {
  return products.find((product) => product.name === name);
}

function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

function getProductGallery() {
  return productPageState.product.gallery;
}

function renderProductGallery() {
  const gallery = getProductGallery();
  const selectedImage = gallery[productPageState.galleryIndex];
  const stage = productPage.querySelector(".product-gallery-stage");
  stage.classList.toggle("is-contain", selectedImage.fit === "contain");
  stage.querySelector("img").src = selectedImage.src;
  stage.querySelector("img").alt = selectedImage.alt;
  productPage.querySelector(".gallery-count").textContent =
    `${String(productPageState.galleryIndex + 1).padStart(2, "0")}/${String(gallery.length).padStart(2, "0")}`;
  productPage.querySelectorAll("[data-gallery-index]").forEach((button, index) => {
    const image = gallery[index];
    button.setAttribute("aria-pressed", String(index === productPageState.galleryIndex));
    button.classList.toggle("is-selected", index === productPageState.galleryIndex);
    button.querySelector("img").src = image.src;
    button.querySelector("img").alt = image.alt;
  });
}

function updatePurchaseAvailability() {
  const isAvailable = productPageState.variant.available;
  productPage.querySelectorAll(".detail-add-button, .buy-now-button").forEach((button) => {
    button.disabled = !isAvailable;
  });
}

function renderProductDetail(product) {
  activeProduct = product;
  productPageState = { product, galleryIndex: 0, quantity: 1, variant: product.variants[0] };
  document.body.classList.add("product-view");
  productPage.hidden = false;
  document.querySelectorAll(".category-section, #comfort-edit, #bestsellers, #mello-way, #featured, #reviews, #newsletter")
    .forEach((section) => { section.hidden = true; });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.textContent.trim() === "Shop");
  });
  closeMobileMenu();

  const gallery = getProductGallery();
  const recommended = products.map((item) => `
    <article class="product-card recommended-product" data-name="${item.name}" data-category="${item.category}">
      <button class="product-art ${item.category === "sofas" ? "product-art-sofa" : item.category === "chairs" ? "product-art-chair" : item.category === "storage" ? "product-art-chest" : "product-art-table"}" type="button" data-action="product" aria-label="View ${item.name}">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </button>
      <div class="product-rating" aria-label="${item.rating} out of 5 stars"><span>★★★★★</span> ${item.rating}</div>
      <div class="product-details">
        <div><h3>${item.name}</h3><p class="price">$${item.price.toLocaleString()} <del>$${item.compareAt.toLocaleString()}</del></p></div>
        <button class="round-action add-to-bag" type="button" data-action="add" aria-label="Add ${item.name} to bag">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/></svg>
        </button>
      </div>
      <button class="favorite-toggle${favourites.has(item.name) ? " is-favorite" : ""}" type="button" data-action="favorite" aria-label="${favourites.has(item.name) ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 8.8c0 4.5-8.4 10.1-8.4 10.1S3.6 13.3 3.6 8.8a4.4 4.4 0 0 1 8.4-1.7 4.4 4.4 0 0 1 8.4 1.7Z"/></svg>
      </button>
    </article>
  `).join("");
  const initialImage = gallery[0];
  const favorite = favourites.has(product.name);

  productPage.innerHTML = `
    <div class="product-page-inner">
      <nav class="product-breadcrumb" aria-label="Breadcrumb">
        <a href="#bestsellers" data-home-route="bestsellers" aria-label="Back to shop">‹</a>
        <a href="#home" data-home-route="home">Home</a><span aria-hidden="true">/</span>
        <span aria-current="page">${product.name}</span>
      </nav>
      <div class="product-layout">
        <div class="product-gallery">
          <div class="product-gallery-stage${initialImage.fit === "contain" ? " is-contain" : ""}">
            <img src="${initialImage.src}" alt="${initialImage.alt}" fetchpriority="high">
            <button class="product-image-favorite${favorite ? " is-favorite" : ""}" type="button" data-action="detail-favorite" aria-label="${favorite ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 8.8c0 4.5-8.4 10.1-8.4 10.1S3.6 13.3 3.6 8.8a4.4 4.4 0 0 1 8.4-1.7 4.4 4.4 0 0 1 8.4 1.7Z"/></svg>
            </button>
            <span class="gallery-count">01/${String(gallery.length).padStart(2, "0")}</span>
          </div>
          <div class="product-thumbnails" role="group" aria-label="Product images">
            ${gallery.map((image, index) => `
              <button class="product-thumbnail${index === 0 ? " is-selected" : ""}" type="button" data-gallery-index="${index}" aria-label="Show image ${index + 1}" aria-pressed="${index === 0}">
                <img src="${image.src}" alt="${image.alt}" loading="lazy">
              </button>
            `).join("")}
          </div>
        </div>
        <section class="product-summary" aria-labelledby="product-title">
          <p class="eyebrow">${product.eyebrow}</p>
          <h1 id="product-title">${product.name}</h1>
          <div class="detail-rating"><span aria-hidden="true">★★★★★</span><strong>${product.rating}</strong><span>${product.reviews}</span></div>
          <p class="detail-price">$${product.price.toLocaleString()} <del>$${product.compareAt.toLocaleString()}</del></p>
          <p class="detail-description">${product.description}</p>
          <div class="product-divider"></div>
          <fieldset class="variant-picker">
            <legend>Color:</legend>
            <div class="variant-options">
              ${product.variants.map((variant, index) => `
                <button class="variant-swatch${index === 0 ? " is-selected" : ""}${variant.available ? "" : " is-unavailable"}" type="button" data-variant-index="${index}" style="--swatch-color:${variant.color}" aria-label="${variant.name}${variant.available ? "" : " - out of stock"}" aria-pressed="${index === 0}"></button>
              `).join("")}
            </div>
          </fieldset>
          <div class="detail-purchase-row">
            <div class="quantity-control" aria-label="Quantity">
              <button type="button" data-quantity="decrease" aria-label="Decrease quantity">−</button>
              <output class="quantity-value" aria-live="polite">1</output>
              <button type="button" data-quantity="increase" aria-label="Increase quantity">+</button>
            </div>
            <button class="button button-primary detail-add-button" type="button" data-action="detail-add">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/></svg>
              Add to Cart
            </button>
          </div>
          <button class="button button-outline buy-now-button" type="button" data-action="buy-now">Buy Now</button>
          <div class="delivery-benefits">
            <div>
              <span class="delivery-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 6h12v10H3zM15 10h4l3 3v3h-4M7.5 18h7M3.5 16v2h2"/><circle cx="7" cy="18" r="1.5"/><circle cx="18" cy="18" r="1.5"/></svg></span>
              <div><strong>White-glove delivery</strong><span>Delivered to your room in 2–3 weeks</span></div>
            </div>
            <div>
              <span class="delivery-icon return-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0 1 4M20 5v6h-6M12 7v5l3 2"/></svg></span>
              <div><strong>30-day easy returns</strong><span>Take your time — we’ll make it simple.</span></div>
            </div>
          </div>
        </section>
      </div>
      <section class="product-information" id="product-specifications" aria-labelledby="product-information-title">
        <div class="product-information-heading">
          <p class="eyebrow">Complete the room</p>
          <h2 id="product-information-title">Made for slow days</h2>
        </div>
        <div class="product-information-grid">
          ${product.information.map((item, index) => `
            <article>
              <span class="information-number">${String(index + 1).padStart(2, "0")}</span>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
            </article>
          `).join("")}
        </div>
      </section>
      <section class="section recommendations-section" aria-labelledby="recommendations-title">
        <div class="section-heading">
          <div><p class="eyebrow">Complete the room</p><h2 id="recommendations-title">You may also like</h2></div>
          <a class="text-link" href="#bestsellers" data-home-route="bestsellers">Browse all <span aria-hidden="true">›</span></a>
        </div>
        <div class="product-grid">${recommended}</div>
      </section>
    </div>
  `;
  updatePurchaseAvailability();
  syncAddToBagButtonStates();
}

function renderHomePage() {
  activeProduct = null;
  productPageState = null;
  document.body.classList.remove("product-view");
  productPage.hidden = true;
  productPage.innerHTML = "";
  document.querySelectorAll(".category-section, #comfort-edit, #bestsellers, #mello-way, #featured, #reviews, #newsletter")
    .forEach((section) => { section.hidden = false; });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.textContent.trim() === "Home");
  });
}

function syncPageFromUrl() {
  const slug = new URLSearchParams(window.location.search).get("product");
  if (!slug) {
    renderHomePage();
    if (window.location.hash) {
      window.requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "auto" }));
    }
    return;
  }
  const product = getProductBySlug(slug);
  if (!product) {
    renderHomePage();
    showToast("That product could not be found.");
    return;
  }
  renderProductDetail(product);
  window.scrollTo(0, 0);
}

function openProductPage(product) {
  if (!product) return;
  const url = new URL(window.location.href);
  url.searchParams.set("product", product.slug);
  url.hash = "";
  window.history.pushState({ product: product.slug }, "", url);
  renderProductDetail(product);
  window.scrollTo(0, 0);
}

function navigateHome(target) {
  const url = new URL(window.location.href);
  url.searchParams.delete("product");
  url.hash = target;
  window.history.pushState({ product: null }, "", url);
  renderHomePage();
  closeMobileMenu();
  window.requestAnimationFrame(() => {
    if (target) document.querySelector(`#${CSS.escape(target)}`)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  });
}

function syncAddToBagButtonStates() {
  const productsInBag = new Set([...cart.values()].map(({ product }) => product.name));
  document.querySelectorAll(".product-card .add-to-bag").forEach((button) => {
    const productName = button.closest(".product-card")?.dataset.name;
    if (!productName) return;
    const isInBag = productsInBag.has(productName);
    button.classList.toggle("is-in-bag", isInBag);
    button.setAttribute("aria-pressed", String(isInBag));
    button.setAttribute("aria-label", isInBag ? `Remove ${productName} from bag` : `Add ${productName} to bag`);
  });
}

function updateCounts() {
  const cartTotal = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.querySelector("#cart-count");
  const favoriteCount = document.querySelector("#favorite-count");
  cartCount.textContent = String(cartTotal);
  cartCount.hidden = cartTotal === 0;
  favoriteCount.textContent = String(favourites.size);
  favoriteCount.hidden = favourites.size === 0;
  document.querySelector("#drawer-count").textContent = cartTotal ? `(${cartTotal})` : "";
  syncAddToBagButtonStates();
}

function getCartSnapshot() {
  return [...cart.values()].map(({ product, quantity, variant, image }) => {
    const selectedVariant = product.variants.find((item) => item.name === variant);
    return {
      name: product.name,
      price: product.price,
      quantity,
      variant,
      image: image || selectedVariant?.image || product.image,
      available: Boolean(selectedVariant?.available),
    };
  });
}

function persistCart() {
  sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(getCartSnapshot()));
}

function restoreCart() {
  cart.clear();
  const savedCart = sessionStorage.getItem(CART_STORAGE_KEY);
  if (!savedCart) return;

  let items;
  try {
    items = JSON.parse(savedCart);
  } catch (error) {
    console.error("Could not restore the saved Mello cart.", error);
    sessionStorage.removeItem(CART_STORAGE_KEY);
    showToast("Your saved bag could not be restored.");
    return;
  }

  if (!Array.isArray(items)) {
    console.error("The saved Mello cart has an invalid format.");
    sessionStorage.removeItem(CART_STORAGE_KEY);
    showToast("Your saved bag could not be restored.");
    return;
  }

  let invalidItems = 0;
  items.forEach((item) => {
    const product = getProduct(item?.name);
    const variant = product?.variants.find((option) => option.name === item.variant)
      || (product && !item?.variant ? product.variants.find((option) => option.available) : null);
    if (!product || !variant?.available || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
      invalidItems += 1;
      return;
    }

    const image = typeof item.image === "string" && item.image ? item.image : variant.image || product.image;
    cart.set(`${product.name}::${variant.name}`, {
      product,
      quantity: item.quantity,
      variant: variant.name,
      image,
    });
  });

  if (invalidItems) {
    console.error(`Skipped ${invalidItems} invalid or unavailable saved cart item(s).`);
    showToast("Some saved bag items are no longer available.");
    persistCart();
  }
}

function startCheckout(items, source) {
  if (!items.length) {
    showToast("Your bag is empty.");
    return;
  }
  if (items.some((item) => !item.available || !Number.isSafeInteger(item.quantity) || item.quantity < 1)) {
    showToast("An item in your order is unavailable.");
    return;
  }

  sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify({ source, items }));
  closeDrawer();
  window.location.href = "checkout.html";
}

function renderCart() {
  const cartItems = document.querySelector("#cart-items");
  const summary = document.querySelector("#cart-summary");

  if (!cart.size) {
    cartItems.innerHTML = '<p class="empty-state">Your bag is feeling light. Add something lovely.</p>';
    summary.hidden = true;
    updateCounts();
    return;
  }

  cartItems.innerHTML = [...cart.entries()].map(([key, { product, quantity, variant, image }]) => `
    <article class="cart-line">
      <img src="${image || product.image}" alt="">
      <div><h3>${product.name}</h3><p>$${product.price.toLocaleString()}${variant ? ` · ${variant}` : ""} · Qty ${quantity}</p></div>
      <button type="button" data-remove="${key}" aria-label="Remove ${product.name}">Remove</button>
    </article>
  `).join("");
  const subtotal = [...cart.values()].reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  document.querySelector("#cart-subtotal").textContent = `$${subtotal.toLocaleString()}`;
  summary.hidden = false;
  updateCounts();
}

function removeCartItems(keys) {
  let removed = false;
  keys.forEach((key) => {
    removed = cart.delete(key) || removed;
  });
  if (!removed) return false;
  persistCart();
  renderCart();
  return true;
}

function openDrawer() {
  closeMobileMenu();
  renderCart();
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  scrim.hidden = false;
  document.body.classList.add("has-overlay");
  drawer.querySelector("[data-action='close-drawer']").focus();
}

function closeDrawer() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  scrim.hidden = true;
  document.body.classList.remove("has-overlay");
}

function openDialog(content) {
  dialogContent.innerHTML = content;
  dialog.showModal();
  document.body.classList.add("has-overlay");
}

function closeDialog() {
  if (dialog.open) dialog.close();
  document.body.classList.remove("has-overlay");
}

function setSearchFilter(query) {
  const value = query.trim().toLowerCase();
  let visibleCount = 0;
  document.querySelectorAll(".product-card").forEach((card) => {
    const match = !value || card.dataset.name.toLowerCase().includes(value) || card.dataset.category.includes(value);
    card.hidden = !match;
    if (match) visibleCount += 1;
  });
  searchEmpty.hidden = visibleCount > 0;
}

function showAccountDialog() {
  openDialog(`
    <p class="eyebrow">Welcome to Mello</p>
    <h2 id="dialog-title">Your account</h2>
    <p>Sign in to keep your favourite pieces and orders close by.</p>
    <form class="account-form" id="account-form">
      <label class="sr-only" for="account-email">Email address</label>
      <input id="account-email" name="email" type="email" placeholder="Email address" autocomplete="email" required>
      <label class="sr-only" for="account-password">Password</label>
      <input id="account-password" name="password" type="password" placeholder="Password" autocomplete="current-password" required>
      <button class="button button-primary" type="submit">Sign in <span aria-hidden="true">›</span></button>
    </form>
    <p class="dialog-message" id="account-message" role="status">Account sign-in is not connected in this storefront preview.</p>
  `);
}

function showFavouritesDialog() {
  const names = [...favourites];
  if (!names.length) {
    openDialog('<p class="eyebrow">Saved for later</p><h2 id="dialog-title">Your favourites</h2><p>You haven’t saved anything just yet. Tap the heart on a piece you love.</p>');
    return;
  }
  const rows = names.map((name) => {
    const product = getProduct(name);
    return `<li><a href="#bestsellers" data-favorite-product="${product.name}">${product.name}<span>$${product.price.toLocaleString()}</span></a></li>`;
  }).join("");
  openDialog(`<p class="eyebrow">Saved for later</p><h2 id="dialog-title">Your favourites</h2><ul class="dialog-list">${rows}</ul>`);
}

function showProductDialog(name) {
  const product = getProduct(name);
  if (!product) return;
  openDialog(`
    <div class="dialog-product">
      <div class="dialog-product-image"><img src="${product.image}" alt="${product.name}"></div>
      <p class="eyebrow">${product.category}</p>
      <h2 id="dialog-title">${product.name}</h2>
      <p class="dialog-product-price">$${product.price.toLocaleString()}</p>
      <button class="button button-primary" type="button" data-dialog-add="${product.name}">Add to bag <span aria-hidden="true">›</span></button>
    </div>
  `);
}

function addToCart(name, quantity = 1, variant = "", image = "") {
  const product = getProduct(name);
  if (!product || !Number.isSafeInteger(quantity) || quantity < 1) {
    showToast("This item could not be added to your bag.");
    return false;
  }
  const selectedVariant = variant
    ? product.variants.find((item) => item.name === variant)
    : product.variants.find((item) => item.available);
  if (!selectedVariant?.available) {
    showToast("This colour is out of stock.");
    return false;
  }
  const key = `${name}::${selectedVariant.name}`;
  const current = cart.get(key);
  cart.set(key, {
    product,
    quantity: current ? current.quantity + quantity : quantity,
    variant: selectedVariant.name,
    image: image || selectedVariant.image || product.image,
  });
  persistCart();
  updateCounts();
  showToast(`${quantity > 1 ? `${quantity} × ` : ""}${name} added to your bag`);
  return true;
}

function toggleFavourite(button, productName = "") {
  const card = button.closest(".product-card");
  const name = productName || card?.dataset.name || button.dataset.productName;
  if (!name) return;
  if (favourites.has(name)) {
    favourites.delete(name);
    button.classList.remove("is-favorite");
    button.setAttribute("aria-label", `Add ${name} to favourites`);
    showToast(`${name} removed from favourites`);
  } else {
    favourites.add(name);
    button.classList.add("is-favorite");
    button.setAttribute("aria-label", `Remove ${name} from favourites`);
    showToast(`${name} saved to favourites`);
  }
  updateCounts();
}

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  const action = actionButton?.dataset.action;

  if (action === "product") {
    const card = actionButton.closest(".product-card");
    openProductPage(getProduct(card.dataset.name));
    return;
  }

  if (action === "search") {
    searchPanel.hidden = false;
    window.setTimeout(() => searchInput.focus(), 0);
  } else if (action === "close-search") {
    searchPanel.hidden = true;
    searchInput.value = "";
    setSearchFilter("");
  } else if (action === "cart") {
    openDrawer();
  } else if (action === "close-drawer") {
    closeDrawer();
  } else if (action === "account") {
    showAccountDialog();
  } else if (action === "wishlist") {
    showFavouritesDialog();
  } else if (action === "favorite") {
    toggleFavourite(actionButton);
  } else if (action === "detail-favorite") {
    toggleFavourite(actionButton, activeProduct?.name);
  } else if (action === "add") {
    const productName = actionButton.closest(".product-card")?.dataset.name;
    if (productName) {
      const productKeys = [...cart.entries()]
        .filter(([, item]) => item.product.name === productName)
        .map(([key]) => key);
      if (productKeys.length) {
        removeCartItems(productKeys);
        showToast(`${productName} removed from your bag`);
      } else {
        addToCart(productName);
      }
    }
  } else if (action === "detail-add" || action === "buy-now") {
    if (productPageState && productPageState.variant.available) {
      if (action === "buy-now") {
        startCheckout([{
          name: productPageState.product.name,
          price: productPageState.product.price,
          quantity: productPageState.quantity,
          variant: productPageState.variant.name,
          image: productPageState.variant.image || productPageState.product.image,
          available: productPageState.variant.available,
        }], "buy-now");
      } else if (addToCart(
        productPageState.product.name,
        productPageState.quantity,
        productPageState.variant.name,
        productPageState.variant.image,
      )) {
        openDrawer();
      }
    }
  } else if (action === "checkout") {
    startCheckout(getCartSnapshot(), "cart");
  } else if (action === "close-dialog") {
    closeDialog();
  } else if (action === "policy") {
    event.preventDefault();
    openDialog('<p class="eyebrow">A note from Mello</p><h2 id="dialog-title">Your privacy matters</h2><p>This storefront preview does not collect or store personal information. Newsletter and account forms demonstrate the interface only.</p>');
  } else if (action === "help") {
    event.preventDefault();
    openDialog('<p class="eyebrow">Here to help</p><h2 id="dialog-title">A little help goes a long way</h2><p>Our customer care team is ready to help with delivery, returns, care and assembly. Contact hello@mello.example for this prototype.</p>');
  }

  const homeRouteLink = event.target.closest("[data-home-route]");
  if (homeRouteLink && activeProduct) {
    event.preventDefault();
    navigateHome(homeRouteLink.dataset.homeRoute);
    return;
  }

  const hashLink = event.target.closest('a[href^="#"]');
  if (activeProduct && hashLink && !hashLink.dataset.action && !hashLink.dataset.categoryLink && !hashLink.dataset.favoriteProduct) {
    const target = hashLink.getAttribute("href").slice(1);
    if (["home", "bestsellers", "categories", "mello-way", "featured", "reviews", "newsletter"].includes(target)) {
      event.preventDefault();
      navigateHome(target);
      return;
    }
  }

  const galleryButton = event.target.closest("[data-gallery-index]");
  if (galleryButton && productPageState) {
    productPageState.galleryIndex = Number(galleryButton.dataset.galleryIndex);
    renderProductGallery();
  }

  const variantButton = event.target.closest("[data-variant-index]");
  if (variantButton && productPageState) {
    productPageState.variant = productPageState.product.variants[Number(variantButton.dataset.variantIndex)];
    productPage.querySelectorAll("[data-variant-index]").forEach((button, index) => {
      button.classList.toggle("is-selected", index === Number(variantButton.dataset.variantIndex));
      button.setAttribute("aria-pressed", String(index === Number(variantButton.dataset.variantIndex)));
    });
    updatePurchaseAvailability();
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton && productPageState) {
    productPageState.quantity = Math.max(
      1,
      productPageState.quantity + (quantityButton.dataset.quantity === "increase" ? 1 : -1),
    );
    productPage.querySelector(".quantity-value").textContent = String(productPageState.quantity);
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    removeCartItems([removeButton.dataset.remove]);
  }

  const categoryLink = event.target.closest(".category-card[data-category], [data-category-link]");
  if (categoryLink) {
    const category = categoryLink.dataset.category || categoryLink.dataset.categoryLink;
    if (activeProduct) {
      event.preventDefault();
      navigateHome("categories");
      document.querySelectorAll(".product-card").forEach((card) => {
        card.hidden = !card.dataset.category.includes(category);
      });
      return;
    }
    const matchingProducts = [...document.querySelectorAll(".product-card")].filter((card) => card.dataset.category.includes(category));
    if (matchingProducts.length) {
      document.querySelectorAll(".product-card").forEach((card) => {
        card.hidden = !card.dataset.category.includes(category);
      });
    } else {
      document.querySelectorAll(".product-card").forEach((card) => { card.hidden = false; });
      showToast("Explore the full Mello edit for more home details.");
    }
    searchInput.value = "";
    searchEmpty.hidden = document.querySelectorAll(".product-card:not([hidden])").length > 0;
    closeMobileMenu();
  }

  const favouriteLink = event.target.closest("[data-favorite-product]");
  if (favouriteLink) {
    event.preventDefault();
    closeDialog();
    const product = getProduct(favouriteLink.dataset.favoriteProduct);
    if (activeProduct && product) {
      openProductPage(product);
    } else {
      document.querySelector(`[data-name="${CSS.escape(favouriteLink.dataset.favoriteProduct)}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  const dialogAddButton = event.target.closest("[data-dialog-add]");
  if (dialogAddButton) {
    addToCart(dialogAddButton.dataset.dialogAdd);
    closeDialog();
  }

  const productCard = event.target.closest(".product-card");
  if (productCard && !event.target.closest("[data-action='add'], [data-action='favorite']")) {
    openProductPage(getProduct(productCard.dataset.name));
  }

  if (event.target === scrim) closeDrawer();
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "newsletter-form") {
    event.preventDefault();
    const email = new FormData(event.target).get("email");
    document.querySelector("#newsletter-message").textContent = `Thanks — ${email} is on the list for future Mello updates.`;
    event.target.reset();
  }

  if (event.target.id === "account-form") {
    event.preventDefault();
    document.querySelector("#account-message").textContent = "Sign-in services are not connected in this storefront preview.";
  }
});

searchInput.addEventListener("input", () => {
  setSearchFilter(searchInput.value);
});

mobileMenuButton.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
  mobileMenuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("close", () => {
  document.body.classList.remove("has-overlay");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchPanel.hidden = true;
    closeDrawer();
    closeMobileMenu();
  }
});

restoreCart();
updateCounts();
window.addEventListener("popstate", syncPageFromUrl);
window.addEventListener("pageshow", () => {
  restoreCart();
  updateCounts();
});
syncPageFromUrl();
