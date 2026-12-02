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
  openTableReservation();
});
