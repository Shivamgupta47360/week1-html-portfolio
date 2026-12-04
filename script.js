// The theme button switches the page's data-theme value; CSS variables update every section.
// Its pressed state and label stay in sync so keyboard and screen-reader users know the mode.
const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", () => {
  const isDark = document.body.dataset.theme !== "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
});

// The form handler trims the email and checks a simple address pattern when submitted.
// Invalid input shows an announced error and focuses the field; valid input gets clear feedback.
const contactForm = document.querySelector("#contact-form");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#email-error");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const isValid = emailPattern.test(email);

  emailInput.setAttribute("aria-invalid", String(!isValid));
  emailError.classList.toggle("success", isValid);
  emailError.textContent = isValid
    ? "Email looks valid. This demo does not send messages."
    : "Please enter a valid email address.";

  if (!isValid) emailInput.focus();
});

emailInput.addEventListener("input", () => {
  if (emailInput.getAttribute("aria-invalid") === "true") {
    emailInput.removeAttribute("aria-invalid");
    emailError.textContent = "";
    emailError.classList.remove("success");
  }
});

// The top button listens for scrolling and appears after the visitor moves down the page.
// Clicking it uses smooth scrolling to return to the start without a page reload.
const backToTopButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
  backToTopButton.hidden = window.scrollY < 320;
}, { passive: true });

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
