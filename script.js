// Dark Mode Toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleBtn.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// Contact Form Submit
const form = document.getElementById("contact-form");
const response = document.getElementById("form-response");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  response.textContent = "Thank you! Your message has been sent.";
  form.reset();
});
