document.documentElement.classList.add("js");

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const isHomePage = location.pathname.endsWith("/") || location.pathname.endsWith("/index.html");
const homeSectionLink = (sectionId) => `${isHomePage ? "" : "index.html"}#${sectionId}`;

document.body.insertAdjacentHTML("beforeend", `
  <dialog class="site-dialog" id="site-menu-dialog" aria-labelledby="site-menu-title">
    <div class="site-dialog-header">
      <div><p class="eyebrow">LUXE <span class="eyebrow-divider">/</span> Navigácia</p><h2 id="site-menu-title">Menu</h2></div>
      <button class="icon-button" type="button" data-dialog-close aria-label="Zavrieť menu"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
    </div>
    <nav class="site-menu-links" aria-label="Hlavná navigácia">
      <div class="site-menu-catalog">
        <button class="site-menu-catalog-toggle" type="button" data-catalog-menu-toggle aria-expanded="false" aria-controls="site-menu-categories">
          <span>Katalóg</span><span class="site-menu-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="site-menu-categories" id="site-menu-categories" aria-hidden="true" inert>
          <div class="site-menu-categories-inner">
            <a href="katalog.html">Všetky produkty</a>
            <a href="katalog.html?kategoria=plet">Starostlivosť o pleť</a>
            <a href="katalog.html?kategoria=oci">Kozmetika na oči</a>
            <a href="katalog.html?kategoria=tvar">Kozmetika na tvár</a>
            <a href="katalog.html?kategoria=pery">Na pery</a>
            <a href="katalog.html?kategoria=obocie">Obočie</a>
          </div>
        </div>
      </div>
      <a href="${homeSectionLink("o-spolocnosti")}">O spoločnosti</a>
      <a href="${homeSectionLink("recenzie")}">Recenzie zákazníkov</a>
      <a href="#kontakty">Kontakt</a>
    </nav>
  </dialog>
  <dialog class="site-dialog" id="site-account-dialog" aria-labelledby="site-account-title">
    <div class="site-dialog-header">
      <div><p class="eyebrow">LUXE <span class="eyebrow-divider">/</span> Osobný priestor</p><h2 id="site-account-title">Váš účet</h2></div>
      <button class="icon-button" type="button" data-dialog-close aria-label="Zavrieť účet"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
    </div>
    <div class="site-dialog-tabs" role="group" aria-label="Účet">
      <button type="button" data-account-mode="login" aria-pressed="true">Prihlásenie</button>
      <button type="button" data-account-mode="register" aria-pressed="false">Registrácia</button>
    </div>
    <form class="site-account-form" id="site-account-form">
      <label data-account-name-field hidden>Meno a priezvisko<input name="name" type="text" autocomplete="name"></label>
      <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
      <label>Heslo<input name="password" type="password" autocomplete="current-password" minlength="8" required></label>
      <p class="site-account-note">Ukážkový účet sa ukladá iba v tomto prehliadači. Heslo sa neukladá v čitateľnej podobe.</p>
      <button class="checkout-button" type="submit" id="site-account-submit">Prihlásiť sa</button>
    </form>
    <section class="site-account-overview" id="site-account-overview" aria-live="polite" hidden>
      <h3 id="site-account-name"></h3>
      <p id="site-account-email"></p>
      <p>Váš ukážkový účet a údaje zostávajú uložené v tomto prehliadači.</p>
      <button class="continue-shopping-button" type="button" id="site-account-logout">Odhlásiť sa</button>
    </section>
    <p class="site-account-status" id="site-account-status" role="status" aria-live="polite" hidden></p>
  </dialog>
  <dialog class="site-dialog site-dialog--wide" id="legal-dialog" aria-labelledby="legal-title">
    <div class="site-dialog-header">
      <div><p class="eyebrow">LUXE <span class="eyebrow-divider">/</span> Informácie</p><h2 id="legal-title">Právne informácie</h2></div>
      <button class="icon-button" type="button" data-dialog-close aria-label="Zavrieť právne informácie"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
    </div>
    <div class="site-dialog-tabs" role="group" aria-label="Právny dokument">
      <button type="button" data-legal-tab="terms" aria-pressed="true">Obchodné podmienky</button>
      <button type="button" data-legal-tab="privacy" aria-pressed="false">Ochrana údajov</button>
    </div>
    <p class="legal-intro" id="legal-intro"></p>
    <div class="legal-content" id="legal-content"></div>
  </dialog>
`);

const menuDialog = document.querySelector("#site-menu-dialog");
const menuTrigger = document.querySelector(".menu-trigger");
const siteAccountDialog = document.querySelector("#site-account-dialog");
const siteAccountTrigger = document.querySelector(".account-trigger");
const siteAccountForm = document.querySelector("#site-account-form");
const siteAccountTabs = [...document.querySelectorAll("[data-account-mode]")];
const siteAccountNameField = document.querySelector("[data-account-name-field]");
const siteAccountSubmit = document.querySelector("#site-account-submit");
const siteAccountStatus = document.querySelector("#site-account-status");
const siteAccountOverview = document.querySelector("#site-account-overview");
const siteAccountLogout = document.querySelector("#site-account-logout");
const legalDialog = document.querySelector("#legal-dialog");
const legalTitle = document.querySelector("#legal-title");
const legalIntro = document.querySelector("#legal-intro");
const legalContent = document.querySelector("#legal-content");
const legalTabs = [...document.querySelectorAll("[data-legal-tab]")];
let activeAccountMode = "login";

document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

if (menuTrigger && menuDialog) {
  menuTrigger.addEventListener("click", () => {
    menuDialog.showModal();
    menuTrigger.setAttribute("aria-expanded", "true");
  });
  menuDialog.addEventListener("close", () => menuTrigger.setAttribute("aria-expanded", "false"));
  menuDialog.addEventListener("click", (event) => {
    if (event.target === menuDialog) menuDialog.close();
  });
  menuDialog.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menuDialog.close());
  });
}

const catalogMenuToggle = menuDialog.querySelector("[data-catalog-menu-toggle]");
const catalogMenuCategories = menuDialog.querySelector("#site-menu-categories");
catalogMenuToggle?.addEventListener("click", () => {
  const isExpanded = catalogMenuToggle.getAttribute("aria-expanded") !== "true";
  catalogMenuToggle.setAttribute("aria-expanded", String(isExpanded));
  catalogMenuCategories.inert = !isExpanded;
  catalogMenuCategories.setAttribute("aria-hidden", String(!isExpanded));
});

const reviewForm = document.querySelector("#review-form");
const allReviewsList = document.querySelector("#all-reviews-list");
const reviewFormStatus = document.querySelector("#review-form-status");

if (reviewForm && allReviewsList && reviewFormStatus) {
  const reviewStorageKey = "luxe-reviews";
  const reviewProducts = new Map([
    ["glow-serum", "Rozjasňujúce sérum"],
    ["daily-cream", "Hydratačný krém"],
    ["calming-oil", "Čistiaci pleťový olej"],
    ["night-cream", "Nočný regeneračný krém"],
    ["hydra-tonic", "Hydratačné tonikum"],
    ["lip-balm", "Vyživujúci balzam na pery"],
    ["body-butter", "Telové maslo"],
    ["clear-mask", "Čistiaca pleťová maska"]
  ]);
  const sampleReviews = [
    { name: "Anna K.", product: "glow-serum", rating: 5, text: "Sérum sa rýchlo vstrebáva a pleť po ňom pôsobí sviežo. Príjemný krok v rannej rutine." },
    { name: "Lucia M.", product: "daily-cream", rating: 5, text: "Krém má ľahkú textúru, dobre sa rozotiera a pokožka zostáva hydratovaná počas celého dňa." },
    { name: "Petra S.", product: "calming-oil", rating: 5, text: "Olej jemne odlíči aj vodeodolný make-up a po opláchnutí pleť nepne." },
    { name: "Jana V.", product: "night-cream", rating: 4, text: "Výživný nočný krém sa príjemne nanáša a ráno je pleť jemná na dotyk." },
    { name: "Miriam T.", product: "hydra-tonic", rating: 5, text: "Ľahké tonikum pleť osvieži a dobre pripraví na ďalšie kroky starostlivosti." },
    { name: "Eva R.", product: "lip-balm", rating: 4, text: "Balzam pery zjemní a nezanecháva nepríjemne ťažký pocit." }
  ];

  function readSavedReviews() {
    try {
      const savedReviews = JSON.parse(localStorage.getItem(reviewStorageKey) || "[]");
      if (!Array.isArray(savedReviews)) return [];
      return savedReviews.filter((review) => review
        && typeof review.name === "string"
        && review.name.trim()
        && reviewProducts.has(review.product)
        && Number.isInteger(review.rating)
        && review.rating >= 1
        && review.rating <= 5
        && typeof review.text === "string"
        && review.text.trim());
    } catch {
      return [];
    }
  }

  function createReviewCard(review, isSample = false) {
    const card = document.createElement("figure");
    card.className = "review-card";

    const label = document.createElement("p");
    label.className = "review-sample-label";
    label.textContent = isSample ? "Ukážková recenzia" : "Recenzia zákazníka";

    const rating = document.createElement("span");
    rating.className = "review-rating";
    rating.setAttribute("role", "img");
    rating.setAttribute("aria-label", `Hodnotenie: ${review.rating} z 5`);
    rating.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;

    const text = document.createElement("blockquote");
    text.textContent = `„${review.text}“`;

    const author = document.createElement("figcaption");
    author.textContent = `${review.name} · ${reviewProducts.get(review.product)}`;

    card.append(label, rating, text, author);
    return card;
  }

  function renderReviews() {
    allReviewsList.replaceChildren();
    readSavedReviews().forEach((review) => allReviewsList.append(createReviewCard(review)));
    sampleReviews.forEach((review) => allReviewsList.append(createReviewCard(review, true)));
  }

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(reviewForm);
    const review = {
      name: String(formData.get("name") || "").trim(),
      product: String(formData.get("product") || ""),
      rating: Number(formData.get("rating")),
      text: String(formData.get("text") || "").trim()
    };

    if (!review.name || !reviewProducts.has(review.product) || !Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5 || !review.text) {
      reviewFormStatus.textContent = "Skontrolujte vyplnenie všetkých polí a vyberte hodnotenie od 1 do 5.";
      return;
    }

    const savedReviews = readSavedReviews();
    savedReviews.unshift(review);
    try {
      localStorage.setItem(reviewStorageKey, JSON.stringify(savedReviews));
      renderReviews();
      reviewForm.reset();
      reviewFormStatus.textContent = "Ďakujeme, vaša recenzia bola pridaná.";
    } catch {
      reviewFormStatus.textContent = "Recenziu sa nepodarilo uložiť v tomto prehliadači.";
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === reviewStorageKey) renderReviews();
  });

  renderReviews();
}

function readLocalAccount() {
  try {
    const account = JSON.parse(localStorage.getItem("luxe-account") || "null");
    return account && typeof account.email === "string" ? account : null;
  } catch {
    return null;
  }
}

function renderLocalAccount() {
  if (!siteAccountForm || !siteAccountOverview) return;
  const account = readLocalAccount();
  const sessionEmail = localStorage.getItem("luxe-account-session");
  const isSignedIn = account && account.email === sessionEmail;
  siteAccountOverview.hidden = !isSignedIn;
  siteAccountForm.hidden = Boolean(isSignedIn);
  siteAccountTabs.forEach((tab) => { tab.hidden = Boolean(isSignedIn); });
  siteAccountStatus.hidden = true;
  if (isSignedIn) {
    document.querySelector("#site-account-name").textContent = account.name || "Vitajte v LUXE";
    document.querySelector("#site-account-email").textContent = account.email;
  }
}

function setAccountMode(mode) {
  activeAccountMode = mode;
  siteAccountTabs.forEach((tab) => {
    const selected = tab.dataset.accountMode === mode;
    tab.setAttribute("aria-pressed", String(selected));
  });
  siteAccountNameField.hidden = mode !== "register";
  siteAccountNameField.querySelector("input").required = mode === "register";
  siteAccountSubmit.textContent = mode === "register" ? "Vytvoriť účet" : "Prihlásiť sa";
  siteAccountForm.elements.namedItem("password").autocomplete = mode === "register" ? "new-password" : "current-password";
  siteAccountStatus.hidden = true;
}

async function hashAccountPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const hash = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: Uint8Array.from(salt), iterations: 120000 }, key, 256);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

if (siteAccountTrigger && siteAccountDialog) {
  siteAccountTrigger.addEventListener("click", () => {
    renderLocalAccount();
    siteAccountDialog.showModal();
    siteAccountTrigger.setAttribute("aria-expanded", "true");
  });
  siteAccountDialog.addEventListener("close", () => siteAccountTrigger.setAttribute("aria-expanded", "false"));
}

siteAccountTabs.forEach((tab) => tab.addEventListener("click", () => setAccountMode(tab.dataset.accountMode)));

siteAccountForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(siteAccountForm);
  const email = String(formData.get("email") || "").trim().toLocaleLowerCase("sk");
  const password = String(formData.get("password") || "");
  let account = readLocalAccount();

  try {
    if (activeAccountMode === "register") {
      if (account?.email === email) {
        throw new Error("Pre tento e-mail už existuje ukážkový účet. Prihláste sa.");
      }
      const salt = [...crypto.getRandomValues(new Uint8Array(16))];
      account = {
        name: String(formData.get("name") || "").trim(),
        email,
        salt,
        passwordHash: await hashAccountPassword(password, salt)
      };
      localStorage.setItem("luxe-account", JSON.stringify(account));
    } else {
      if (!account || account.email !== email) {
        throw new Error("Účet s týmto e-mailom sa v tomto prehliadači nenašiel.");
      }
      const submittedHash = await hashAccountPassword(password, account.salt);
      if (submittedHash !== account.passwordHash) {
        throw new Error("Heslo nesúhlasí.");
      }
    }
    localStorage.setItem("luxe-account-session", email);
    siteAccountForm.reset();
    renderLocalAccount();
  } catch (error) {
    siteAccountStatus.textContent = error instanceof Error
      ? error.message
      : "Účet sa nepodarilo uložiť. Skontrolujte nastavenia prehliadača.";
    siteAccountStatus.hidden = false;
  }
});

siteAccountLogout?.addEventListener("click", () => {
  localStorage.removeItem("luxe-account-session");
  setAccountMode("login");
  renderLocalAccount();
});

const legalDocuments = {
  terms: {
    title: "Všeobecné obchodné podmienky",
    intro: "Informačný prehľad pre zákazníkov e-shopu LUXE. Pred spustením predaja treba doplniť identifikačné údaje predávajúceho a zosúladiť podmienky so skutočným spôsobom predaja.",
    sections: [
      ["Predávajúci a kontakt", "Predávajúcim je prevádzkovateľ e-shopu LUXE. Úplné obchodné meno, sídlo, IČO, zápis v registri a ďalšie povinné údaje treba doplniť pred prijímaním objednávok. Kontakt: info@luxecosmetica.sk."],
      ["Objednávka a cena", "Informácie o produktoch a ich cenách sú uvedené pri jednotlivých produktoch. Objednávka sa odosiela po potvrdení zákazníkom; pred jej dokončením si skontrolujte obsah košíka, cenu a zvolenú dopravu. Prípadné zľavy a ich podmienky musia byť zobrazené zrozumiteľne."],
      ["Platba a doručenie", "Dostupné spôsoby platby, cena dopravy a predpokladaný termín doručenia sa zobrazia v pokladni. Konkrétne možnosti a ceny treba pred spustením potvrdiť podľa zmlúv s dopravcami a platobnou bránou."],
      ["Odstúpenie od zmluvy", "Spotrebiteľ môže pri nákupe na diaľku spravidla odstúpiť od zmluvy do 14 dní od prevzatia tovaru. Zákonné výnimky sa môžu vzťahovať napríklad na tovar v ochrannom obale, ktorý nie je vhodné vrátiť z hygienických dôvodov po jeho porušení. Podrobnosti a vzorový formulár treba doplniť podľa platných právnych predpisov."],
      ["Reklamácie a zodpovednosť za vady", "Práva zo zodpovednosti za vady sa uplatňujú podľa platných právnych predpisov. Aktuálny postup reklamácie, adresa na vrátenie tovaru a lehoty vybavenia musia byť doplnené pred spustením e-shopu."]
    ]
  },
  privacy: {
    title: "Ochrana osobných údajov",
    intro: "Tento e-shop je ukážková verzia. Pri účte sa údaje ukladajú iba v localStorage daného prehliadača; objednávkové údaje sa v tejto ukážke neposielajú na server.",
    sections: [
      ["Prevádzkovateľ", "Prevádzkovateľom je prevádzkovateľ e-shopu LUXE. Pred reálnou prevádzkou treba doplniť jeho úplné obchodné meno, adresu, IČO a kontaktný údaj pre otázky o ochrane osobných údajov."],
      ["Aké údaje sa spracúvajú", "Lokálny ukážkový účet môže obsahovať meno, e-mail a odvodený kontrolný údaj hesla. Košík uchováva identifikátor produktu, názov, cenu a množstvo. Uložené objednávkové údaje v tomto prototype neodchádzajú z prehliadača."],
      ["Účel a právny základ", "V reálnom e-shope sa údaje potrebné na objednávku spracúvajú na plnenie zmluvy a súvisiacich zákonných povinností. Údaje pre marketing možno použiť iba na príslušnom právnom základe, napríklad so súhlasom, ak je potrebný."],
      ["Uchovávanie a práva", "Lehoty uchovávania závisia od účelu a zákonných povinností. Dotknutá osoba môže uplatniť právo na prístup, opravu, vymazanie, obmedzenie spracúvania, námietku alebo prenosnosť, ak sú splnené zákonné podmienky, a podať sťažnosť dozornému orgánu."],
      ["Lokálne údaje a kontakt", "Údaje ukážkového účtu možno vymazať odhlásením účtu a odstránením údajov webu v nastaveniach prehliadača. Otázky k ochrane údajov: info@luxecosmetica.sk. Pred ostrým spustením treba tento text upraviť podľa skutočných procesov spracúvania."]
    ]
  }
};

function renderLegalDocument(topic) {
  const legalDocument = legalDocuments[topic];
  if (!legalDocument || !legalDialog) return;
  legalTitle.textContent = legalDocument.title;
  legalIntro.textContent = legalDocument.intro;
  legalContent.replaceChildren();
  legalDocument.sections.forEach(([heading, text]) => {
    const sectionHeading = document.createElement("h3");
    sectionHeading.textContent = heading;
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    legalContent.append(sectionHeading, paragraph);
  });
  legalTabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.legalTab === topic)));
}

document.querySelectorAll("[data-legal-topic]").forEach((button) => {
  button.addEventListener("click", () => {
    renderLegalDocument(button.dataset.legalTopic);
    legalDialog.showModal();
  });
});
document.querySelectorAll(".luxe-footer-links a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const topic = link.hash === "#vop" ? "terms" : link.hash === "#gdpr" ? "privacy" : null;
    if (!topic) return;
    event.preventDefault();
    renderLegalDocument(topic);
    legalDialog.showModal();
  });
});
legalTabs.forEach((tab) => tab.addEventListener("click", () => renderLegalDocument(tab.dataset.legalTab)));

const currency = new Intl.NumberFormat("sk-SK", {
  style: "currency",
  currency: "EUR"
});

const productDetails = {
  "estee-lauder-anr": {
    name: "Estée Lauder Advanced Night Repair Synchronized Multi-Recovery Complex",
    brand: "Estée Lauder",
    category: "Starostlivosť o pleť",
    categoryKey: "plet",
    size: "30 ml",
    price: 92,
    images: [
      "img/produkt/продукты/estee-lauder-advanced-night-repair-synchronized-multi-recovery-complex-serum-75ml_1.jpg.avif",
      "img/produkt/продукты/mpgiqxyxywcr.png.jpeg"
    ],
    description: "Nočné regeneračné sérum pomáha vyhladzovať jemné linky, podporuje obnovu pleti a zanecháva ju žiarivú a oddýchnutú."
  },
  "la-mer-soft-cream": {
    name: "La Mer The Moisturizing Soft Cream",
    brand: "La Mer",
    category: "Starostlivosť o pleť",
    categoryKey: "plet",
    size: "30 ml",
    price: 226,
    images: [
      "img/produkt/продукты/la-mer-the-moisturizing-soft-cream-30ml.jpg.webp",
      "img/produkt/продукты/i-061400-the-moisturizing-soft-cream-15ml-1-940.webp",
      "img/produkt/продукты/lm_prod_104371_EMEA_4x5_1.png.avif"
    ],
    variants: [
      { size: "15 ml", price: 149 },
      { size: "30 ml", price: 226 },
      { size: "60 ml", price: 431 },
      { size: "100 ml", price: 640 }
    ],
    description: "Luxusný hydratačný krém s hodvábnou textúrou intenzívne vyživuje pokožku, posilňuje jej bariéru a dodáva jej jemnosť."
  },
  "lancome-genifique": {
    name: "Lancôme Génifique Ultimate Serum",
    brand: "Lancôme",
    category: "Starostlivosť o pleť",
    categoryKey: "plet",
    size: "30 ml",
    price: 98,
    images: [
      "img/produkt/продукты/ELY261_in_xl.jpg",
      "img/produkt/продукты/qIxqVR1185792-0-global.jpg.avif"
    ],
    variants: [
      {
        size: "30 ml",
        price: 98
      },
      {
        size: "50 ml",
        price: 149
      }
    ],
    description: "Sérum posilňuje kožnú bariéru, zjednocuje textúru pleti a navracia jej zdravý jas a pružnosť."
  },
  "guerlain-abeille-royale-oil": {
    name: "Guerlain Abeille Royale Youth Watery Oil",
    brand: "Guerlain",
    category: "Starostlivosť o pleť",
    categoryKey: "plet",
    size: "30 ml",
    price: 88,
    images: [
      "img/produkt/продукты/prd-front-74312-2000x2000.jpg.avif",
      "img/produkt/продукты/TjLnzJ1218730-1-global.jpg.avif",
      "img/produkt/продукты/JjEN8B1218730-2-global.jpg.webp",
      "img/produkt/продукты/cg9hvv1218730-7-global.jpg"
    ],
    variants: [
      { size: "15 ml", price: 52.95 },
      { size: "30 ml", price: 88 },
      { size: "75 ml", price: 184 }
    ],
    description: "Ľahký pleťový olej spája silu medu a materskej kašičky, rýchlo sa vstrebáva a zanecháva pleť vyplnenú a hebkú."
  },
  "shiseido-sun-protector": {
    name: "Shiseido Expert Sun Protector Face Cream SPF50+",
    brand: "Shiseido",
    category: "Starostlivosť o pleť",
    categoryKey: "plet",
    size: "50 ml",
    price: 49,
    images: [
      "img/produkt/продукты/prd-front-73234-2000x2000.jpg.avif",
      "img/produkt/продукты/expert-sun-protector-cream-spf-50___250411.jpg.webp",
      "img/produkt/продукты/expert-sun-protector-cream-spf-50___250411.jpg-2.webp"
    ],
    description: "Ochranný krém s SPF50+ vytvára neviditeľný štít proti UV žiareniu a zároveň udržiava pleť hydratovanú počas celého dňa."
  },
  "ysl-lash-clash": {
    name: "YSL Lash Clash Extreme Volume Mascara",
    brand: "YSL",
    category: "Kozmetika na oči",
    categoryKey: "oci",
    size: "9 ml",
    price: 39,
    images: [
      "img/produkt/продукты/lash-clash-extreme-volume___230303.jpg.webp",
      "img/produkt/продукты/lash-clash-extreme-volume___260106.jpg.webp"
    ],
    description: "Luxusná riasenka dodáva mihalniciam výrazný objem, intenzívnu čiernu farbu a dramatický pohľad bez zaťaženia."
  },
  "dior-diorshow-liner": {
    name: "Dior Diorshow On Stage Liner",
    brand: "Dior",
    category: "Kozmetika na oči",
    categoryKey: "oci",
    size: "0,55 ml",
    price: 38,
    images: [
      "img/produkt/продукты/61S30DCY8xS._AC_UF1000,1000_QL80_.jpg",
      "img/produkt/продукты/Y0000006_E000000248_E01_ZHC.jpg.webp"
    ],
    description: "Precízna tekutá očná linka s flexibilným hrotom umožňuje nakresliť dokonalú líniu s dlhotrvajúcim efektom."
  },
  "tom-ford-eye-color-quad": {
    name: "Tom Ford Eye Color Quad",
    brand: "Tom Ford",
    category: "Kozmetika na oči",
    categoryKey: "oci",
    size: "9 g",
    price: 89,
    images: ["img/produkt/продукты/images-2.jpeg"],
    description: "Štvorica harmonicky zladených očných tieňov s hodvábnou textúrou na jemné denné aj sofistikované večerné líčenie."
  },
  "chanel-ombre-premiere-laque": {
    name: "Chanel Ombre Première Laque",
    brand: "Chanel",
    category: "Kozmetika na oči",
    categoryKey: "oci",
    size: "6 ml",
    price: 41,
    images: ["img/produkt/продукты/118397-2.jpg"],
    description: "Tekutý očný tieň s jemným metalickým leskom sa ľahko nanáša a drží na viečku po celý deň bez zlievania."
  },
  "lancome-hypnose-drama": {
    name: "Lancôme Hypnôse Drama Mascara",
    brand: "Lancôme",
    category: "Kozmetika na oči",
    categoryKey: "oci",
    size: "6,5 ml",
    price: 37,
    images: [
      "img/produkt/продукты/LANCOMEHYPNOSEDRAMAMASCARA.jpg",
      "img/produkt/продукты/lancome-hypnose-drama-laohyd011.jpg.avif",
      "img/produkt/продукты/Lancome-Mascara-Waterproof-Hypnose-Drama-Waterproof-01_Excessive_Black-000-3605532202945.jpg"
    ],
    description: "Riasenka okamžite zahusťuje a natáča mihalnice od korienkov po končeky pre elegantný a otvorený pohľad."
  },
  "armani-luminous-silk": {
    name: "Giorgio Armani Luminous Silk Foundation",
    brand: "Giorgio Armani",
    category: "Kozmetika na tvár",
    categoryKey: "tvar",
    size: "30 ml",
    price: 62,
    images: ["img/produkt/продукты/5e92129b-e5c6-5275-b679-7ba9f7c9e401.jpg"],
    description: "Ikonický tekutý make-up zjednocuje tón pleti, vyhladzuje ju a vytvára prirodzene žiarivý hodvábny finiš."
  },
  "dior-forever-concealer": {
    name: "Dior Forever Skin Correct Concealer",
    brand: "Dior",
    category: "Kozmetika na tvár",
    categoryKey: "tvar",
    size: "11 ml",
    price: 44,
    images: ["img/produkt/продукты/109915859.webp"],
    description: "Vysoko krycí krémový korektor spoľahlivo prekrýva nedokonalosti aj kruhy pod očami a hydratuje pleť bez usadzovania v linkách."
  },
  "chanel-joues-contraste": {
    name: "Chanel Joues Contraste Powder Blush",
    brand: "Chanel",
    category: "Kozmetika na tvár",
    categoryKey: "tvar",
    size: "4 g",
    price: 52,
    images: ["img/produkt/продукты/11292380202-1.jpg"],
    description: "Jemne mletá púdrová lícenka dodáva lícam zdravý svieži nádych a prirodzene splýva s pokožkou."
  },
  "givenchy-prisme-libre": {
    name: "Givenchy Prisme Libre Loose Powder",
    brand: "Givenchy",
    category: "Kozmetika na tvár",
    categoryKey: "tvar",
    size: "4 × 3 g",
    price: 58,
    images: ["img/produkt/продукты/k8pwaarriznr.jpg"],
    description: "Štvorfarebný sypký púder zmatňuje pleť, fixuje líčenie a opticky zjemňuje textúru pokožky pre zamatový vzhľad."
  },
  "guerlain-terracotta-light": {
    name: "Guerlain Terracotta Light Bronzing Powder",
    brand: "Guerlain",
    category: "Kozmetika na tvár",
    categoryKey: "tvar",
    size: "10 g",
    price: 56,
    images: ["img/produkt/продукты/s2510287-main-zoom.jpg.webp"],
    description: "Legendárny bronzer dodáva pleti prirodzený slnkom pobozkaný tón a jemne zvýrazňuje kontúry tváre."
  },
  "dior-addict-lip-glow-oil": {
    name: "Dior Addict Lip Glow Oil",
    brand: "Dior",
    category: "Na pery",
    categoryKey: "pery",
    size: "6 ml",
    price: 44,
    images: [
      "img/produkt/продукты/Y0000163_E000001057_E01_RHC.jpg.webp",
      "img/produkt/продукты/Y0000163_E000001062_E01_ZHC.jpg.webp",
      "img/produkt/продукты/Y0000163_E000001060_E01_GHC.jpg.webp"
    ],
    description: "Vyživujúci olej na pery zvýrazňuje ich prirodzený odtieň, dodáva zrkadlový lesk a chráni pery pred vysušením."
  },
  "chanel-rouge-allure-velvet": {
    name: "Chanel Rouge Allure Velvet",
    brand: "Chanel",
    category: "Na pery",
    categoryKey: "pery",
    size: "3,5 g",
    price: 48,
    images: ["img/produkt/продукты/rvqr4homsgnf.jpg"],
    description: "Zamatovo matný rúž s intenzívnym pigmentom zanecháva pery hebké, vláčne a elegantne zvýraznené."
  },
  "ysl-loveshine-candy-glaze": {
    name: "YSL Loveshine Candy Glaze Lip Gloss Stick",
    brand: "YSL",
    category: "Na pery",
    categoryKey: "pery",
    size: "3,2 g",
    price: 43,
    images: ["img/produkt/продукты/4936968817847.jpg.webp"],
    description: "Lesklý balzamový rúž spája sýtu farbu a ošetrujúce zloženie pre šťavnatý a plný vzhľad pier."
  },
  "tom-ford-lip-color": {
    name: "Tom Ford Lip Color Satin Matte",
    brand: "Tom Ford",
    category: "Na pery",
    categoryKey: "pery",
    size: "3,3 g",
    price: 62,
    images: [
      "img/produkt/продукты/tom-ford-3111-5834992-2.jpg.webp",
      "img/produkt/продукты/main.thgimages.com.webp"
    ],
    description: "Luxusný rúž so saténovo matným finišom ponúka vysoké krytie jedným ťahom a komfortné celodenné nosenie."
  },
  "sisley-nutritive-lip-balm": {
    name: "Sisley Nutritive Lip Balm",
    brand: "Sisley",
    category: "Na pery",
    categoryKey: "pery",
    size: "9 g",
    price: 68,
    images: ["img/produkt/продукты/UK200036530_SISLEY.jpg"],
    description: "Intenzívny regeneračný balzam okamžite upokojuje suché pery, vyhladzuje ich a obnovuje ich prirodzenú jemnosť."
  },
  "dior-diorshow-brow-styler": {
    name: "Dior Diorshow Brow Styler",
    brand: "Dior",
    category: "Obočie",
    categoryKey: "obocie",
    size: "0,09 g",
    price: 33,
    images: ["img/produkt/продукты/188934-2.jpg"],
    description: "Ultratenká vysúvacia ceruzka umožňuje precízne dokresliť jednotlivé chĺpky a vytvarovať prirodzene upravené obočie."
  },
  "hourglass-arch-brow-gel": {
    name: "Hourglass Arch Brow Volumizing Fiber Gel",
    brand: "Hourglass",
    category: "Obočie",
    categoryKey: "obocie",
    size: "3 ml",
    price: 36,
    images: ["img/produkt/продукты/51HXz7iIUbL._AC_UF1000,1000_QL80_.jpg"],
    description: "Tónovaný gél s mikrovláknami dodáva obočiu plnosť, jemne ho zafarbí a spoľahlivo fixuje počas celého dňa."
  },
  "chanel-stylo-sourcils": {
    name: "Chanel Stylo Sourcils Waterproof",
    brand: "Chanel",
    category: "Obočie",
    categoryKey: "obocie",
    size: "0,27 g",
    price: 42,
    images: ["img/produkt/продукты/41EMqUzlxqL._AC_UF894,1000_QL80_.jpg"],
    description: "Vodoodolná ceruzka so skoseným hrotom a kefkou na definovanie tvaru a vyplnenie obočia bez rozmazávania."
  },
  "ysl-couture-brow-gel": {
    name: "YSL Couture Brow Gel",
    brand: "YSL",
    category: "Obočie",
    categoryKey: "obocie",
    size: "7,7 ml",
    price: 35,
    images: ["img/produkt/продукты/couture-brow___171108.jpg"],
    description: "Fixačný gél skrotí nepoddajné chĺpky, dodá im jemný lesk a udrží upravený tvar obočia bez pocitu stvrdnutia."
  },
  "givenchy-mister-brow-groom": {
    name: "Givenchy Mister Brow Groom",
    brand: "Givenchy",
    category: "Obočie",
    categoryKey: "obocie",
    size: "5,5 ml",
    price: 31,
    images: ["img/produkt/продукты/zl1sshnxpr27.jpg"],
    description: "Priehľadný fixačný gél s nelepivou textúrou upraví obočie do prirodzeného alebo laminovaného tvaru na celý deň."
  }
};

const productCategories = Object.fromEntries(
  Object.entries(productDetails).map(([id, product]) => [id, product.categoryKey])
);
const homeFeaturedProducts = [
  "estee-lauder-anr",
  "ysl-lash-clash",
  "armani-luminous-silk",
  "dior-addict-lip-glow-oil",
  "dior-diorshow-brow-styler"
];

function createProductImage(product, imageSource = product.images[0], productId = "") {
  const visual = document.createElement("div");
  visual.className = "product-visual product-image-visual";
  visual.setAttribute("aria-label", `Fotografia produktu ${product.name}`);

  const placeholder = document.createElement("span");
  placeholder.className = "product-image-placeholder";
  placeholder.setAttribute("aria-hidden", "true");
  visual.append(placeholder);

  if (!imageSource) return visual;

  const image = document.createElement("img");
  if (productId === "estee-lauder-anr") {
    image.classList.add("product-image-estee-lauder-anr");
  }
  image.alt = `Produkt ${product.name}`;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("load", () => visual.classList.add("has-product-image"), { once: true });
  image.addEventListener("error", () => image.remove(), { once: true });
  image.src = imageSource;
  visual.append(image);
  return visual;
}

function createProductCard(productId) {
  const product = productDetails[productId];
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.productId = productId;
  card.dataset.reveal = "";
  card.dataset.category = product.categoryKey;
  card.dataset.search = `${product.name} ${product.brand} ${product.category} ${product.description}`;

  const visualLink = document.createElement("a");
  visualLink.className = "product-visual-link";
  visualLink.href = `produkt.html?id=${encodeURIComponent(productId)}`;
  visualLink.setAttribute("aria-label", `Zobraziť detail produktu ${product.name}`);
  visualLink.append(createProductImage(product, product.images[0], productId));

  const info = document.createElement("div");
  info.className = "product-info";
  const copy = document.createElement("div");
  const category = document.createElement("p");
  category.className = "product-category";
  category.append(document.createTextNode(product.category.toLocaleUpperCase("sk")), document.createTextNode(" · "), document.createTextNode(product.brand));
  const name = document.createElement("h3");
  const nameLink = document.createElement("a");
  nameLink.className = "product-name-link";
  nameLink.href = visualLink.href;
  nameLink.textContent = product.name;
  name.append(nameLink);
  const size = document.createElement("p");
  size.className = "product-size";
  size.textContent = product.size;
  copy.append(category, name, size);

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = currency.format(product.price);
  info.append(copy, price);

  const addButton = document.createElement("button");
  addButton.className = "add-to-cart";
  addButton.type = "button";
  addButton.dataset.productId = productId;
  addButton.dataset.productName = product.name;
  addButton.dataset.productPrice = String(product.price);
  addButton.dataset.productSize = product.size;
  addButton.setAttribute("aria-label", `Pridať ${product.name} do košíka`);
  addButton.append(document.createTextNode("Pridať do košíka "), Object.assign(document.createElement("span"), { textContent: "+" }));
  addButton.lastElementChild.setAttribute("aria-hidden", "true");

  const cardMain = document.createElement("div");
  cardMain.className = "product-card-main";
  cardMain.append(visualLink, info);
  card.append(cardMain, addButton);
  return card;
}

document.querySelectorAll("#product-grid").forEach((grid) => {
  const productsToShow = grid.classList.contains("catalog-page-grid")
    ? Object.keys(productDetails)
    : homeFeaturedProducts;
  grid.replaceChildren(...productsToShow.map(createProductCard));
});

const searchForm = document.querySelector("#product-search");
const searchInput = document.querySelector("#search-input");
const productCards = [...document.querySelectorAll(".product-card")];
const searchResults = document.querySelector("#search-results");
const categoryFilterButtons = [...document.querySelectorAll("[data-product-category]")];
const catalogEmpty = document.querySelector("#catalog-empty");
const catalogShowAll = document.querySelector("#catalog-show-all");
let activeProductCategory = "all";

function normalizeText(value) {
  return value.toLocaleLowerCase("sk").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const searchSuggestions = document.createElement("ul");
searchSuggestions.className = "search-suggestions";
searchSuggestions.id = "search-suggestions";
searchSuggestions.setAttribute("aria-label", "Produkty");
searchSuggestions.hidden = true;
searchForm?.append(searchSuggestions);
searchInput?.setAttribute("aria-autocomplete", "list");
searchInput?.setAttribute("aria-controls", searchSuggestions.id);
searchInput?.setAttribute("aria-expanded", "false");

function renderSearchSuggestions() {
  if (!searchInput || !searchSuggestions) return;

  const query = normalizeText(searchInput.value.trim());
  const products = Object.entries(productDetails).filter(([, product]) =>
    normalizeText(`${product.name} ${product.brand} ${product.category}`).includes(query)
  );

  searchSuggestions.replaceChildren();
  if (products.length === 0) {
    const emptyResult = document.createElement("li");
    emptyResult.className = "search-suggestions-empty";
    emptyResult.textContent = "Nenašli sa žiadne produkty.";
    searchSuggestions.append(emptyResult);
  } else {
    products.forEach(([productId, product]) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.className = "search-suggestion";
      link.href = `produkt.html?id=${encodeURIComponent(productId)}`;

      const image = createProductImage(product);
      image.classList.add("search-suggestion-image");
      image.setAttribute("aria-hidden", "true");
      const imageElement = image.querySelector("img");
      if (imageElement) imageElement.alt = "";

      const details = document.createElement("span");
      details.className = "search-suggestion-details";
      const name = document.createElement("span");
      name.className = "search-suggestion-name";
      name.textContent = product.name;
      const meta = document.createElement("span");
      meta.className = "search-suggestion-meta";
      meta.textContent = `${product.brand} · ${product.size}`;
      details.append(name, meta);

      const price = document.createElement("span");
      price.className = "search-suggestion-price";
      price.textContent = currency.format(product.price);

      link.append(image, details, price);
      item.append(link);
      searchSuggestions.append(item);
    });
  }

  searchSuggestions.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

function closeSearchSuggestions() {
  searchSuggestions.hidden = true;
  searchInput?.setAttribute("aria-expanded", "false");
}

searchInput?.addEventListener("focus", renderSearchSuggestions);
searchInput?.addEventListener("input", () => {
  renderSearchSuggestions();
  filterProducts();
});
document.addEventListener("click", (event) => {
  if (!searchForm?.contains(event.target)) closeSearchSuggestions();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !searchSuggestions.hidden) {
    searchInput?.focus();
    closeSearchSuggestions();
  }
});

function filterProducts() {
  const query = normalizeText(searchInput?.value.trim() || "");
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesQuery = normalizeText(`${card.dataset.search || ""} ${card.textContent}`).includes(query);
    const matchesCategory = activeProductCategory === "all" || card.dataset.category === activeProductCategory;
    const matches = matchesQuery && matchesCategory;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  if (searchResults) searchResults.textContent = query
    ? visibleCount === 0
      ? "Nenašli sa žiadne produkty."
      : `Počet nájdených produktov: ${visibleCount}.`
    : "";
  if (catalogEmpty) {
    const categoryHasProducts = productCards.some((card) => card.dataset.category === activeProductCategory);
    catalogEmpty.hidden = activeProductCategory === "all" || categoryHasProducts;
  }
}

function setProductCategory(category, updateUrl = true) {
  activeProductCategory = category;
  categoryFilterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.productCategory === category));
  });

  if (updateUrl && categoryFilterButtons.length) {
    const url = new URL(window.location.href);
    if (category === "all") url.searchParams.delete("kategoria");
    else url.searchParams.set("kategoria", category);
    window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }

  filterProducts();
}

if (categoryFilterButtons.length) {
  const categoryFromUrl = new URLSearchParams(window.location.search).get("kategoria");
  const hasCategory = categoryFilterButtons.some((button) => button.dataset.productCategory === categoryFromUrl);
  setProductCategory(hasCategory ? categoryFromUrl : "all", false);

  categoryFilterButtons.forEach((button) => {
    button.addEventListener("click", () => setProductCategory(button.dataset.productCategory));
  });

  window.addEventListener("popstate", () => {
    const category = new URLSearchParams(window.location.search).get("kategoria");
    const isValidCategory = categoryFilterButtons.some((button) => button.dataset.productCategory === category);
    setProductCategory(isValidCategory ? category : "all", false);
  });
}

catalogShowAll?.addEventListener("click", () => setProductCategory("all"));

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (productCards.length === 0) {
      const query = searchInput.value.trim();
      window.location.href = query
        ? `katalog.html?q=${encodeURIComponent(query)}`
        : "katalog.html";
      return;
    }
    filterProducts();
  });
}

const initialSearchQuery = new URLSearchParams(window.location.search).get("q");
if (searchInput && initialSearchQuery) {
  searchInput.value = initialSearchQuery;
}
filterProducts();

const cart = new Map();
try {
  const savedCart = JSON.parse(localStorage.getItem("luxe-cart") || "[]");
  savedCart.forEach((item) => {
    if (item.id && item.name && Number.isFinite(item.price) && Number.isFinite(item.quantity) && item.quantity > 0) {
      const productId = item.productId || item.id;
      const size = item.size || productDetails[productId]?.size || "";
      const cartKey = item.productId ? item.id : `${productId}::${size}`;
      cart.set(cartKey, {
        productId,
        size,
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
const orderSuccess = document.querySelector("#order-success");
const orderSuccessNumber = document.querySelector("#order-success-number");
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
  const product = productDetails[productId];
  return product ? createProductImage(product) : null;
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
  document.querySelector("#detail-category").textContent = `${product.category} · ${product.brand}`;
  document.querySelector("#detail-description").textContent = product.description;
  document.querySelector("#detail-effects").textContent = product.description;
  document.querySelector("#detail-inci").textContent = "Úplné zloženie (INCI) nájdete na obale produktu.";
  document.querySelector("#detail-use").textContent = "Používajte podľa pokynov výrobcu uvedených na obale.";

  const addButton = document.querySelector("#detail-add-to-cart");
  addButton.dataset.productId = productId;
  addButton.dataset.productName = product.name;
  addButton.setAttribute("aria-label", `Pridať ${product.name} do košíka`);

  const gallery = document.querySelector("#product-gallery");
  const mainImage = document.querySelector("#product-gallery-main");
  const variantOptions = document.querySelector("#detail-variant-options");
  const variants = product.variants || [{
    size: product.size,
    price: product.price,
    images: product.images
  }];
  const variantButtons = variants.map((variant, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-variant-button";
    button.textContent = variant.size;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectVariant(index));
    return button;
  });
  variantOptions.replaceChildren(...variantButtons);

  let activeImages = product.images;
  function showView(imageIndex) {
    mainImage.replaceChildren(createProductImage(product, activeImages[imageIndex]));
    mainImage.dataset.galleryView = String(imageIndex);
    gallery.querySelectorAll("[data-gallery-target]").forEach((button) => {
      button.setAttribute("aria-pressed", String(Number(button.dataset.galleryTarget) === imageIndex));
    });
  }

  function selectVariant(index) {
    const variant = variants[index];
    if (!variant) return;

    activeImages = variant.images?.length ? variant.images : product.images;
    document.querySelector("#detail-price").textContent = currency.format(variant.price);
    addButton.dataset.productPrice = String(variant.price);
    addButton.dataset.productSize = variant.size;
    variantButtons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });

    gallery.replaceChildren();
    activeImages.forEach((imageSource, imageIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "product-gallery-thumb";
      button.dataset.galleryTarget = String(imageIndex);
      button.setAttribute("aria-label", `Zobraziť fotografiu ${imageIndex + 1} produktu ${product.name}`);
      button.setAttribute("aria-pressed", String(imageIndex === 0));
      const thumbnail = createProductImage(product, imageSource);
      thumbnail.setAttribute("aria-hidden", "true");
      button.append(thumbnail);
      button.addEventListener("click", () => showView(imageIndex));
      gallery.append(button);
    });
    showView(0);
  }
  const defaultVariantIndex = variants.findIndex((variant) => variant.size === product.size);
  selectVariant(defaultVariantIndex === -1 ? 0 : defaultVariantIndex);
  layout.hidden = false;
  error.hidden = true;
}

renderProductDetail();

function saveCart() {
  const savedCart = [...cart.entries()].map(([id, item]) => ({
    id,
    productId: item.productId,
    size: item.size,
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
    thumbnail.href = `produkt.html?id=${encodeURIComponent(item.productId)}`;
    thumbnail.setAttribute("aria-label", `Zobraziť detail produktu ${item.name}`);
    const productVisual = getProductVisual(item.productId);
    if (productVisual) thumbnail.append(productVisual);

    const details = document.createElement("div");
    details.className = "cart-item-details";
    const name = document.createElement("h3");
    const nameLink = document.createElement("a");
    nameLink.href = `produkt.html?id=${encodeURIComponent(item.productId)}`;
    nameLink.textContent = item.name;
    name.append(nameLink);
    const price = document.createElement("p");
    price.textContent = currency.format(item.price * item.quantity);
    const size = document.createElement("p");
    size.textContent = `${item.size} · ${item.quantity} ks`;
    details.append(name, size, price);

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
    const meta = document.createElement("p");
    meta.textContent = `${item.size || productDetails[item.productId]?.size || ""} · ${item.quantity} ks`;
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

function completeCheckout(form, email) {
  if (!cart.size) return;

  const formData = new FormData(form);
  saveCustomerProfile(formData, email || String(formData.get("email") || ""));
  cart.clear();
  saveCart();
  renderCheckout();

  if (orderSuccess && orderSuccessNumber) {
    const orderNumber = Math.floor(100000 + Math.random() * 900000);
    orderSuccessNumber.textContent = `Číslo objednávky: #LX-${orderNumber}`;
    orderSuccess.showModal();
  }
}

orderSuccess?.addEventListener("cancel", (event) => event.preventDefault());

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
  completeCheckout(checkout.form, checkout.email);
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
    const { productId, productName, productSize } = button.dataset;
    const price = Number(button.dataset.productPrice);

    if (!productId || !productName || !productSize || !Number.isFinite(price) || price <= 0) {
      throw new Error("Produkt v katalógu má neplatné údaje pre košík.");
    }

    const cartKey = `${productId}::${productSize}`;
    const item = cart.get(cartKey);
    if (item) {
      item.quantity += 1;
    } else {
      cart.set(cartKey, { productId, size: productSize, name: productName, price, quantity: 1 });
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
