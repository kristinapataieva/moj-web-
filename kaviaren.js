const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(contactForm).get("name").trim();
  formStatus.textContent = `Ďakujeme, ${name}. Ozveme sa vám čo najskôr.`;
  contactForm.reset();
});

document.querySelector("#reserve-button")?.addEventListener("click", () => {
  const messageField = document.querySelector("#contact-message");
  document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  if (messageField) {
    messageField.value = "Dobrý deň, chcel(a) by som si rezervovať stôl.";
    messageField.focus({ preventScroll: true });
  }
});
