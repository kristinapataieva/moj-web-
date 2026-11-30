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

const searchForm = document.querySelector("#product-search");
const searchInput = document.querySelector("#search-input");
const productCards = [...document.querySelectorAll(".product-card")];
const searchResults = document.querySelector("#search-results");
const categoryFilterButtons = [...document.querySelectorAll("[data-product-category]")];
const catalogEmpty = document.querySelector("#catalog-empty");
const catalogShowAll = document.querySelector("#catalog-show-all");
let activeProductCategory = "all";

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

const productCategories = {
  "glow-serum": "plet",
  "daily-cream": "plet",
  "calming-oil": "plet",
  "night-cream": "plet",
  "hydra-tonic": "plet",
  "lip-balm": "pery",
  "body-butter": "plet",
  "clear-mask": "plet"
};

productCards.forEach((card) => {
  const productId = card.querySelector(".add-to-cart")?.dataset.productId;
  if (!productId) return;
  if (productCategories[productId]) card.dataset.category = productCategories[productId];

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

if (searchInput) searchInput.addEventListener("input", filterProducts);

const initialSearchQuery = new URLSearchParams(window.location.search).get("q");
if (searchInput && initialSearchQuery) {
  searchInput.value = initialSearchQuery;
}
filterProducts();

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
