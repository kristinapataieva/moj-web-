document.documentElement.classList.add("js");

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const searchForm = document.querySelector("#product-search");
const searchInput = document.querySelector("#search-input");
const productCards = [...document.querySelectorAll(".product-card")];
const searchResults = document.querySelector("#search-results");

const productDetails = {
  "glow-serum": {
    name: "Rozjasňujúce sérum",
    category: "SÉRUM · LUXE",
    size: "30 ml",
    price: 34,
    description: "Ľahké každodenné sérum s vitamínom C, ktoré pomáha pleti pôsobiť rozžiarenejšie a zjednotenejšie. Rýchlo sa vstrebáva a zanecháva príjemný, hydratovaný pocit bez ťažkého filmu.",
    effects: "Rozjasňuje vzhľad pleti, podporuje rovnomernejší tón a dodáva pleti hydratáciu.",
    inci: "Aqua, Glycerin, Propanediol, Ascorbyl Glucoside, Sodium Hyaluronate, Panthenol, Xanthan Gum, Sodium Citrate, Citric Acid, Phenoxyethanol, Ethylhexylglycerin.",
    use: "Ráno alebo večer naneste 2 až 3 kvapky na čistú a suchú pleť. Jemne rozotrite a pokračujte hydratačným krémom. Cez deň používajte ochranu pred slnkom."
  },
  "daily-cream": {
    name: "Hydratačný krém",
    category: "KRÉM · BOTANICA",
    size: "50 ml",
    price: 42,
    description: "Výživný, no ľahký krém na každodenné použitie. Kombinuje hydratačné zložky s rastlinnými olejmi, aby pomáhal udržať komfort pleti počas celého dňa.",
    effects: "Pomáha zmierniť pocit suchosti, zjemňuje pleť a podporuje jej prirodzenú ochrannú bariéru.",
    inci: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Butyrospermum Parkii Butter, Squalane, Cetearyl Alcohol, Glyceryl Stearate Citrate, Panthenol, Tocopherol, Xanthan Gum, Sodium Benzoate, Potassium Sorbate.",
    use: "Ráno a večer naneste primerané množstvo na čistú pleť tváre a krku. Jemne vmasírujte, kým sa krém nevstrebe."
  },
  "calming-oil": {
    name: "Čistiaci pleťový olej",
    category: "ČISTENIE · LUXE",
    size: "100 ml",
    price: 28,
    description: "Jemný odličovací olej rozpúšťa každodenné nečistoty aj make-up bez zbytočného vysušovania. Pri kontakte s vodou sa mení na ľahkú emulziu, ktorá sa ľahko oplachuje.",
    effects: "Čistí pleť, pomáha rozpustiť make-up a zanecháva pokožku jemnú a komfortnú.",
    inci: "Helianthus Annuus Seed Oil, Caprylic/Capric Triglyceride, Polyglyceryl-4 Oleate, Simmondsia Chinensis Seed Oil, Tocopherol, Parfum.",
    use: "Niekoľko pumpnutí rozotrite suchými rukami na suchú pleť. Navlhčite ruky, vytvorte ľahkú emulziu a dôkladne opláchnite vlažnou vodou."
  },
  "night-cream": {
    name: "Nočný regeneračný krém",
    category: "KRÉM · LUXE",
    size: "50 ml",
    price: 46,
    description: "Bohatší nočný krém s príjemnou textúrou, ktorý dopĺňa večernú rutinu starostlivosti. Hydratačné a zjemňujúce zložky pomáhajú pleti cítiť sa ráno oddýchnuto.",
    effects: "Počas noci hydratuje, zjemňuje a pomáha obnoviť komfort suchej či unavenej pleti.",
    inci: "Aqua, Glycerin, Squalane, Butyrospermum Parkii Butter, Cetearyl Alcohol, Niacinamide, Glyceryl Stearate Citrate, Panthenol, Allantoin, Tocopherol, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.",
    use: "Večer naneste na čistú pleť tváre a krku ako posledný krok starostlivosti. Vynechajte bezprostredné okolie očí."
  },
  "hydra-tonic": {
    name: "Hydratačné tonikum",
    category: "TONIKUM · BOTANICA",
    size: "150 ml",
    price: 24,
    description: "Osviežujúce tonikum pripraví pleť na ďalšie kroky rutiny. Ľahká vodná textúra sa rýchlo vstrebáva a pomáha pleti udržať pocit hydratácie.",
    effects: "Osviežuje a hydratuje pleť a zanecháva ju jemnú a príjemne pružnú.",
    inci: "Aqua, Glycerin, Aloe Barbadensis Leaf Juice, Betaine, Panthenol, Sodium Hyaluronate, Allantoin, Sodium Citrate, Citric Acid, Sodium Benzoate, Potassium Sorbate.",
    use: "Naneste na čistú pleť dlaňami alebo kozmetickým tampónom. Neoplachujte a pokračujte sérom alebo krémom."
  },
  "lip-balm": {
    name: "Vyživujúci balzam na pery",
    category: "BALZAM · LUXE",
    size: "15 ml",
    price: 16,
    description: "Ochranný balzam s rastlinnými maslami a olejmi zjemňuje suché pery a vytvára na nich príjemnú ochrannú vrstvu.",
    effects: "Vyživuje, zjemňuje a pomáha chrániť pery pred vysušovaním.",
    inci: "Ricinus Communis Seed Oil, Cera Alba, Butyrospermum Parkii Butter, Cocos Nucifera Oil, Helianthus Annuus Seed Oil, Tocopherol, Aroma.",
    use: "Naneste tenkú vrstvu na pery podľa potreby počas dňa. Možno použiť aj ako výživnú nočnú starostlivosť."
  },
  "body-butter": {
    name: "Telové maslo",
    category: "TELOVÁ STAROSTLIVOSŤ · BOTANICA",
    size: "200 ml",
    price: 38,
    description: "Bohaté telové maslo s krémovou textúrou sa pri nanášaní ľahko rozotiera. Je určené na pravidelnú starostlivosť o suchú pokožku tela.",
    effects: "Intenzívne hydratuje, vyživuje a zanecháva pokožku hladkú a pružnú.",
    inci: "Aqua, Butyrospermum Parkii Butter, Glycerin, Cocos Nucifera Oil, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Glyceryl Stearate Citrate, Tocopherol, Xanthan Gum, Sodium Benzoate, Potassium Sorbate.",
    use: "Po sprche alebo kúpeli naneste na čistú pokožku a jemne vmasírujte. Zamerajte sa na suchšie miesta, ako sú lakte a kolená."
  },
  "clear-mask": {
    name: "Čistiaca pleťová maska",
    category: "MASKA · LUXE",
    size: "75 ml",
    price: 32,
    description: "Krémová maska dopĺňa týždennú rutinu čistenia. Kaolín a upokojujúce zložky pomáhajú pleť osviežiť bez nepríjemného pocitu pnutia.",
    effects: "Pomáha absorbovať prebytočný maz, osviežuje pleť a zanecháva ju hladšiu na dotyk.",
    inci: "Aqua, Kaolin, Glycerin, Bentonite, Caprylic/Capric Triglyceride, Aloe Barbadensis Leaf Juice, Panthenol, Allantoin, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.",
    use: "Raz až dvakrát týždenne naneste rovnomernú vrstvu na čistú pleť. Nechajte pôsobiť 8 až 10 minút a opláchnite vlažnou vodou."
  }
};

productCards.forEach((card) => {
  const productId = card.querySelector(".add-to-cart")?.dataset.productId;
  if (!productId) return;

  const visual = card.querySelector(".product-visual");
  const title = card.querySelector(".product-info h3");
  const product = productDetails[productId];
  if (visual && !visual.closest("a")) {
    const link = document.createElement("a");
    link.className = "product-visual-link";
    link.href = `produkt.html?id=${encodeURIComponent(productId)}`;
    link.setAttribute("aria-label", `Zobraziť detail produktu ${product?.name || title?.textContent.trim() || ""}`);
    visual.before(link);
    link.append(visual);
  }
  if (title && !title.querySelector("a")) {
    const link = document.createElement("a");
    link.className = "product-name-link";
    link.href = `produkt.html?id=${encodeURIComponent(productId)}`;
    link.append(...title.childNodes);
    title.append(link);
  }
});

function normalizeText(value) {
  return value.toLocaleLowerCase("sk").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function filterProducts() {
  const query = normalizeText(searchInput.value.trim());
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matches = normalizeText(`${card.dataset.search || ""} ${card.textContent}`).includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  if (searchResults) searchResults.textContent = query
    ? visibleCount === 0
      ? "Nenašli sa žiadne produkty."
      : `Počet nájdených produktov: ${visibleCount}.`
    : "";
}

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterProducts();
  });
}

if (searchInput) searchInput.addEventListener("input", filterProducts);

const cart = new Map();
const productVisuals = new Map(productCards.flatMap((card) => {
  const productId = card.querySelector(".add-to-cart")?.dataset.productId;
  const visual = card.querySelector(".product-visual");
  return productId && visual ? [[productId, visual]] : [];
}));
const fallbackProductVisuals = {
  "glow-serum": ["visual-serum", "serum", "LUXE", "GLOW SERUM", "Bestseller"],
  "daily-cream": ["visual-cream", "cream", "BOTANICA", "DAILY CREAM", "Každodenný rituál"],
  "calming-oil": ["visual-oil", "oil", "LUXE", "CALMING OIL", "Jemné čistenie"],
  "night-cream": ["visual-cream", "cream", "LUXE", "NIGHT CREAM", "Novinka"],
  "hydra-tonic": ["visual-serum", "serum", "BOTANICA", "HYDRA TONIC", "Hydratácia"],
  "lip-balm": ["visual-oil", "cream", "LUXE", "LIP BALM", "Denný základ"],
  "body-butter": ["visual-cream", "cream", "BOTANICA", "BODY BUTTER", "Pre telo"],
  "clear-mask": ["visual-oil", "cream", "LUXE", "CLEAR MASK", "Týždenný rituál"]
};
const fallbackProductSizes = {
  "glow-serum": "30 ml",
  "daily-cream": "50 ml",
  "calming-oil": "100 ml",
  "night-cream": "50 ml",
  "hydra-tonic": "150 ml",
  "lip-balm": "15 ml",
  "body-butter": "200 ml",
  "clear-mask": "75 ml"
};
const productSizes = new Map(productCards.flatMap((card) => {
  const productId = card.querySelector(".add-to-cart")?.dataset.productId;
  const size = card.querySelector(".product-size")?.textContent.trim();
  return productId && size ? [[productId, size]] : [];
}));
try {
  const savedCart = JSON.parse(localStorage.getItem("luxe-cart") || "[]");
  savedCart.forEach((item) => {
    if (item.id && item.name && Number.isFinite(item.price) && Number.isFinite(item.quantity) && item.quantity > 0) {
      cart.set(item.id, {
        name: item.name,
        price: item.price,
        quantity: item.quantity
      });
    }
  });
} catch {
  localStorage.removeItem("luxe-cart");
}
const cartDialog = document.querySelector("#cart-dialog");
const cartTrigger = document.querySelector(".cart-trigger");
const cartClose = document.querySelector(".cart-close");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const cartAnnouncement = document.querySelector("#cart-announcement");
const checkoutButton = document.querySelector("#checkout-button");
const continueShoppingButton = document.querySelector("#continue-shopping-button");
const accountForm = document.querySelector("#account-form");
const quickOrderForm = document.querySelector("#quick-order-form");
const standardOrderForm = document.querySelector("#standard-order-form");
const checkoutItems = document.querySelector("#checkout-items");
const checkoutTotal = document.querySelector("#checkout-total");
const checkoutDeliveryTotal = document.querySelector("#checkout-delivery-total");
const checkoutEmpty = document.querySelector("#checkout-empty");
const orderConfirmation = document.querySelector("#order-confirmation");
const checkoutModeButtons = [...document.querySelectorAll("[data-checkout-mode]")];
const checkoutModePanels = {
  quick: document.querySelector("#quick-checkout-panel"),
  standard: document.querySelector("#standard-checkout-panel")
};
const accountStatus = document.querySelector("#account-status");
const guestCheckoutButton = document.querySelector("#guest-checkout-button");
const checkoutProfileKey = "luxe-customer";
const paymentDialog = document.querySelector("#payment-dialog");
const paymentForm = document.querySelector("#payment-form");
const paymentAmount = document.querySelector("#payment-amount");
const paymentCardFields = document.querySelector("#payment-card-fields");
const paymentMethodNote = document.querySelector("#payment-method-note");
const paymentDialogClose = document.querySelector(".payment-dialog-close");
let pendingCheckout = null;
const currency = new Intl.NumberFormat("sk-SK", {
  style: "currency",
  currency: "EUR"
});

function createCartControl(label, action, text, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.dataset.cartAction = action;
  button.className = className;
  button.textContent = text;
  return button;
}

function getProductVisual(productId) {
  const source = productVisuals.get(productId);
  if (source) return source.cloneNode(true);

  const visualDetails = Object.prototype.hasOwnProperty.call(fallbackProductVisuals, productId)
    ? fallbackProductVisuals[productId]
    : null;
  if (!visualDetails) return null;

  const [background, containerType, brand, productName, badgeText] = visualDetails;
  const visual = document.createElement("div");
  visual.className = `product-visual ${background}`;

  const container = document.createElement("span");
  container.className = containerType === "cream"
    ? "cream-jar"
    : `product-bottle ${containerType === "oil" ? "oil-bottle" : "serum-bottle"}`;

  if (containerType !== "cream") {
    const cap = document.createElement("span");
    cap.className = "bottle-cap";
    container.append(cap);
  } else {
    const lid = document.createElement("span");
    lid.className = "jar-lid";
    container.append(lid);
  }

  const label = document.createElement("span");
  label.className = containerType === "cream" ? "jar-label" : "bottle-label";
  label.append(document.createTextNode(brand), document.createElement("br"));
  const productLabel = document.createElement("small");
  productLabel.textContent = productName;
  label.append(productLabel);
  container.append(label);
  visual.append(container);

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = badgeText;
  visual.append(badge);
  return visual;
}

function renderProductDetail() {
  const detailPage = document.querySelector("#product-detail");
  if (!detailPage) return;

  const productId = new URLSearchParams(window.location.search).get("id");
  const product = productDetails[productId];
  const layout = document.querySelector("#product-detail-layout");
  const error = document.querySelector("#product-detail-error");
  if (!product) {
    layout.hidden = true;
    error.hidden = false;
    return;
  }

  document.title = `LUXE — ${product.name}`;
  document.querySelector("#detail-name").textContent = product.name;
  document.querySelector("#detail-category").textContent = product.category;
  document.querySelector("#detail-size").textContent = product.size;
  document.querySelector("#detail-price").textContent = currency.format(product.price);
  document.querySelector("#detail-description").textContent = product.description;
  document.querySelector("#detail-effects").textContent = product.effects;
  document.querySelector("#detail-inci").textContent = product.inci;
  document.querySelector("#detail-use").textContent = product.use;

  const addButton = document.querySelector("#detail-add-to-cart");
  addButton.dataset.productId = productId;
  addButton.dataset.productName = product.name;
  addButton.dataset.productPrice = String(product.price);
  addButton.setAttribute("aria-label", `Pridať ${product.name} do košíka`);

  const gallery = document.querySelector("#product-gallery");
  const mainImage = document.querySelector("#product-gallery-main");
  const sourceVisual = getProductVisual(productId);
  if (!sourceVisual) return;
  const views = [
    { id: "front", label: "Celý produkt" },
    { id: "detail", label: "Detail obalu" },
    { id: "texture", label: "Detail produktu" }
  ];

  function showView(viewId) {
    mainImage.replaceChildren(sourceVisual.cloneNode(true));
    mainImage.dataset.galleryView = viewId;
    gallery.querySelectorAll("[data-gallery-target]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.galleryTarget === viewId));
    });
  }

  gallery.replaceChildren();
  views.forEach((view, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-gallery-thumb";
    button.dataset.galleryTarget = view.id;
    button.setAttribute("aria-label", view.label);
    button.setAttribute("aria-pressed", String(index === 0));
    const thumbnail = sourceVisual.cloneNode(true);
    thumbnail.setAttribute("aria-hidden", "true");
    button.append(thumbnail);
    button.addEventListener("click", () => showView(view.id));
    gallery.append(button);
  });
  showView("front");
  layout.hidden = false;
  error.hidden = true;
}

renderProductDetail();

function saveCart() {
  const savedCart = [...cart.entries()].map(([id, item]) => ({
    id,
    name: item.name,
    price: item.price,
    quantity: item.quantity
  }));
  localStorage.setItem("luxe-cart", JSON.stringify(savedCart));
}

function renderCart() {
  saveCart();
  const itemCount = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
  const total = [...cart.values()].reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemWord = itemCount === 1 ? "položka" : itemCount >= 2 && itemCount <= 4 ? "položky" : "položiek";

  cartCount.textContent = String(itemCount);
  if (cartTrigger) cartTrigger.setAttribute("aria-label", `Košík, ${itemCount} ${itemWord}`);
  cartTotal.textContent = currency.format(total);
  cartEmpty.hidden = cart.size > 0;
  checkoutButton.disabled = cart.size === 0;
  cartItems.replaceChildren();

  cart.forEach((item, id) => {
    const row = document.createElement("li");
    row.className = "cart-item";

    const thumbnail = document.createElement("a");
    thumbnail.className = "cart-item-thumbnail";
    thumbnail.href = `produkt.html?id=${encodeURIComponent(id)}`;
    thumbnail.setAttribute("aria-label", `Zobraziť detail produktu ${item.name}`);
    const productVisual = getProductVisual(id);
    if (productVisual) thumbnail.append(productVisual);

    const details = document.createElement("div");
    details.className = "cart-item-details";
    const name = document.createElement("h3");
    const nameLink = document.createElement("a");
    nameLink.href = `produkt.html?id=${encodeURIComponent(id)}`;
    nameLink.textContent = item.name;
    name.append(nameLink);
    const price = document.createElement("p");
    price.textContent = currency.format(item.price * item.quantity);
    details.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";
    controls.append(
      createCartControl(`Odobrať jeden kus produktu ${item.name}`, "decrease", "−"),
    );
    const quantity = document.createElement("span");
    quantity.textContent = String(item.quantity);
    quantity.setAttribute("aria-label", `Počet kusov: ${item.quantity}`);
    controls.append(
      quantity,
      createCartControl(`Pridať jeden kus produktu ${item.name}`, "increase", "+"),
      createCartControl(`Odstrániť produkt ${item.name}`, "remove", "×", "remove-item"),
    );

    row.dataset.productId = id;
    row.append(thumbnail, details, controls);
    cartItems.append(row);
  });
}

function openCart() {
  if (!cartDialog || !cartTrigger || cartDialog.open) return;
  cartDialog.showModal();
  cartTrigger.setAttribute("aria-expanded", "true");
}

function renderCheckout() {
  if (!checkoutItems || !checkoutTotal || !checkoutDeliveryTotal || !checkoutEmpty) return;

  checkoutItems.replaceChildren();
  let total = 0;

  cart.forEach((item, id) => {
    const row = document.createElement("li");
    row.className = "checkout-item";

    const thumbnail = document.createElement("div");
    thumbnail.className = "checkout-item-thumbnail";
    thumbnail.setAttribute("aria-hidden", "true");
    const productVisual = getProductVisual(id);
    if (productVisual) thumbnail.append(productVisual);

    const details = document.createElement("div");
    details.className = "checkout-item-details";
    const name = document.createElement("h3");
    name.textContent = item.name;
    const fallbackSize = Object.prototype.hasOwnProperty.call(fallbackProductSizes, id)
      ? fallbackProductSizes[id]
      : "";
    const size = productSizes.get(id) || fallbackSize;
    const meta = document.createElement("p");
    meta.textContent = `${size} · ${item.quantity} ks`;
    const price = document.createElement("strong");
    price.textContent = currency.format(item.price * item.quantity);
    details.append(name, meta);

    row.append(thumbnail, details, price);
    checkoutItems.append(row);
    total += item.price * item.quantity;
  });

  const activePanel = document.querySelector(".checkout-form-section:not([hidden])");
  const deliverySelect = activePanel?.querySelector('select[name="delivery"]');
  const deliveryCost = cart.size && deliverySelect
    ? Number(deliverySelect.selectedOptions[0].dataset.cost)
    : 0;
  checkoutDeliveryTotal.textContent = currency.format(deliveryCost);
  checkoutTotal.textContent = currency.format(total + deliveryCost);
  const hasItems = cart.size > 0;
  checkoutEmpty.hidden = hasItems;
}

if (cartItems) renderCart();
if (checkoutItems) renderCheckout();

function setCheckoutMode(mode) {
  if (mode !== "quick") {
    const passwordInput = accountForm?.elements.namedItem("password");
    if (passwordInput) passwordInput.value = "";
  }

  checkoutModeButtons.forEach((button) => {
    const isActive = button.dataset.checkoutMode === mode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  Object.entries(checkoutModePanels).forEach(([panelMode, panel]) => {
    if (panel) panel.hidden = panelMode !== mode;
  });
  if (checkoutItems) renderCheckout();
}

checkoutModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCheckoutMode(button.dataset.checkoutMode);
    if (orderConfirmation) orderConfirmation.hidden = true;
  });
});

document.querySelectorAll('select[name="delivery"]').forEach((select) => {
  select.addEventListener("change", renderCheckout);
});

function loadCustomerProfile(email) {
  const savedProfile = localStorage.getItem(checkoutProfileKey);
  if (!savedProfile) return false;

  let profile;
  try {
    profile = JSON.parse(savedProfile);
  } catch {
    localStorage.removeItem(checkoutProfileKey);
    return false;
  }
  if (!profile || profile.email !== email) return false;

  ["name", "phone", "street", "city", "postalCode"].forEach((field) => {
    const input = quickOrderForm.elements.namedItem(field);
    if (input) input.value = profile[field] || "";
  });
  return true;
}

function saveCustomerProfile(formData, email) {
  localStorage.setItem(checkoutProfileKey, JSON.stringify({
    name: formData.get("name"),
    email: email.trim().toLocaleLowerCase("sk"),
    phone: formData.get("phone"),
    street: formData.get("street"),
    city: formData.get("city"),
    postalCode: formData.get("postalCode")
  }));
}

function completeCheckout(form, email, paid = false) {
  if (!cart.size) return;

  const formData = new FormData(form);
  saveCustomerProfile(formData, email || String(formData.get("email") || ""));
  const customerName = formData.get("name");
  cart.clear();
  saveCart();
  renderCheckout();

  if (orderConfirmation) {
    orderConfirmation.textContent = paid
      ? `Ďakujeme${customerName ? `, ${customerName}` : ""}. Platba bola úspešne simulovaná v ukážkovej bráne a objednávka bola zaznamenaná. Žiadne peniaze neboli strhnuté ani údaje odoslané.`
      : `Ďakujeme${customerName ? `, ${customerName}` : ""}. Objednávka na dobierku bola zaznamenaná v ukážkovej pokladni. Údaje neboli odoslané.`;
    orderConfirmation.hidden = false;
  }
}

function openPaymentDialog(form, email) {
  if (!paymentDialog || !paymentForm) return;

  pendingCheckout = { form, email };
  paymentAmount.textContent = checkoutTotal.textContent;
  paymentForm.reset();
  paymentCardFields.hidden = false;
  paymentCardFields.querySelectorAll("input").forEach((input) => {
    input.required = true;
  });
  paymentMethodNote.hidden = true;
  paymentDialog.showModal();
  paymentCardFields.querySelector("input").focus();
}

function updatePaymentMethod(method) {
  const isCard = method === "card";
  paymentCardFields.hidden = !isCard;
  paymentCardFields.querySelectorAll("input").forEach((input) => {
    input.required = isCard;
    if (!isCard) input.value = "";
  });
  paymentMethodNote.hidden = isCard;
  paymentMethodNote.textContent = isCard
    ? ""
    : "Ide o ukážkový výber. Na presmerovanie do tejto služby je potrebné nakonfigurovať platobnú bránu.";
}

function submitCheckout(form, email) {
  const paymentMethod = form.elements.namedItem("payment").value;
  if (paymentMethod === "online") {
    openPaymentDialog(form, email);
    return;
  }
  completeCheckout(form, email);
}

if (accountForm && quickOrderForm) {
  accountForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!cart.size) return;

    const accountData = new FormData(accountForm);
    const email = String(accountData.get("email") || "").trim().toLocaleLowerCase("sk");
    const passwordInput = accountForm.elements.namedItem("password");
    const action = accountData.get("account-action");
    if (passwordInput) passwordInput.value = "";

    const hasSavedProfile = loadCustomerProfile(email);
    accountForm.hidden = true;
    quickOrderForm.hidden = false;
    if (accountStatus) {
      const savedDetails = hasSavedProfile ? " Uložené doručovacie údaje sme predvyplnili." : "";
      accountStatus.textContent = action === "register"
        ? `Ukážková registrácia je pripravená.${savedDetails} Doplňte alebo skontrolujte údaje.`
        : `Ukážkové prihlásenie pokračuje.${savedDetails} Doplňte alebo skontrolujte údaje.`;
      accountStatus.hidden = false;
    }
    renderCheckout();
  });
}

if (guestCheckoutButton) {
  guestCheckoutButton.addEventListener("click", () => {
    const passwordInput = accountForm?.elements.namedItem("password");
    if (passwordInput) passwordInput.value = "";
    setCheckoutMode("standard");
    document.querySelector("#standard-name")?.focus();
  });
}

if (quickOrderForm) {
  quickOrderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const accountEmail = String(accountForm?.elements.namedItem("email").value || "");
    submitCheckout(quickOrderForm, accountEmail);
  });
}

accountForm?.querySelectorAll('input[name="account-action"]').forEach((input) => {
  input.addEventListener("change", () => {
    const passwordInput = accountForm.elements.namedItem("password");
    if (passwordInput) {
      passwordInput.autocomplete = input.value === "register" ? "new-password" : "current-password";
    }
  });
});

if (standardOrderForm) {
  standardOrderForm.addEventListener("invalid", (event) => {
    event.target.closest("details")?.setAttribute("open", "");
  }, true);
  standardOrderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitCheckout(standardOrderForm);
  });
}

paymentForm?.querySelectorAll('input[name="gateway-method"]').forEach((input) => {
  input.addEventListener("change", () => updatePaymentMethod(input.value));
});

paymentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!pendingCheckout || !cart.size) return;

  const checkout = pendingCheckout;
  pendingCheckout = null;
  paymentDialog.close();
  paymentForm.reset();
  updatePaymentMethod("card");
  completeCheckout(checkout.form, checkout.email, true);
});

paymentDialogClose?.addEventListener("click", () => {
  pendingCheckout = null;
  paymentDialog.close();
  paymentForm.reset();
  updatePaymentMethod("card");
});

paymentDialog?.addEventListener("close", () => {
  pendingCheckout = null;
  paymentForm.reset();
  updatePaymentMethod("card");
});

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const { productId, productName } = button.dataset;
    const price = Number(button.dataset.productPrice);

    if (!productId || !productName || !Number.isFinite(price) || price <= 0) {
      throw new Error("Produkt v katalógu má neplatné údaje pre košík.");
    }

    const item = cart.get(productId);
    if (item) {
      item.quantity += 1;
    } else {
      cart.set(productId, { name: productName, price, quantity: 1 });
    }

    renderCart();
    cartAnnouncement.textContent = `${productName} bol pridaný do košíka.`;
    openCart();
  });
});

if (cartItems) {
  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-cart-action]");
    if (!button) return;

    const row = button.closest(".cart-item");
    const item = cart.get(row.dataset.productId);
    if (!item) return;

    if (button.dataset.cartAction === "increase") {
      item.quantity += 1;
    } else if (button.dataset.cartAction === "decrease") {
      item.quantity -= 1;
      if (item.quantity === 0) cart.delete(row.dataset.productId);
    } else if (button.dataset.cartAction === "remove") {
      cart.delete(row.dataset.productId);
    }

    renderCart();
  });
}

if (cartTrigger && cartDialog) {
  cartTrigger.addEventListener("click", openCart);
}
if (cartClose && cartDialog) {
  cartClose.addEventListener("click", () => cartDialog.close());
  cartDialog.addEventListener("close", () => cartTrigger.setAttribute("aria-expanded", "false"));
  cartDialog.addEventListener("click", (event) => {
    if (event.target === cartDialog) cartDialog.close();
  });
}

if (continueShoppingButton && cartDialog) {
  continueShoppingButton.addEventListener("click", () => cartDialog.close());
}

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.size === 0) return;
    window.location.href = "objednavka.html";
  });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  document.documentElement.classList.add("motion-ready");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    revealObserver.observe(element);
  });
}
