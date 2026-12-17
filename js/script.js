/* =========================================================
   Kaleab Hagos Portfolio - script.js
   Features:
   1. Contact form validation (preventDefault, empty + email checks)
   2. Dark / Light mode toggle (classList.toggle)
   3. Time-based greeting in the Hero section
   4. Project category filter buttons
   5. Project details modal text + footer year
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------------------------------------------------------
     1. CONTACT FORM VALIDATION (mandatory feature)
     --------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  // Simple email pattern: text@text.text with no spaces
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show a red (error) or green (success) message in the feedback paragraph
  function showFeedback(text, type) {
    feedback.textContent = text;
    feedback.className = "mt-3 mb-0 " + type; // "error" or "success"
  }

  // Remove red borders from all fields
  function clearInvalid() {
    [nameInput, emailInput, messageInput].forEach(function (field) {
      field.classList.remove("is-invalid");
    });
  }

  form.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();
    clearInvalid();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Check 1: no field may be empty
    if (name === "") {
      nameInput.classList.add("is-invalid");
      nameInput.focus();
      showFeedback("Please enter your full name.", "error");
      return;
    }
    if (email === "") {
      emailInput.classList.add("is-invalid");
      emailInput.focus();
      showFeedback("Please enter your email address.", "error");
      return;
    }

    // Check 2: email format must be valid
    if (!emailPattern.test(email)) {
      emailInput.classList.add("is-invalid");
      emailInput.focus();
      showFeedback("That email address looks wrong. Use a format like name@example.com.", "error");
      return;
    }
    if (message === "") {
      messageInput.classList.add("is-invalid");
      messageInput.focus();
      showFeedback("Please write a message.", "error");
      return;
    }

    // All checks passed: show confirmation and clear the form
    showFeedback("Thank you, " + name + "! Your message was sent.", "success");
    form.reset();
  });

  /* ---------------------------------------------------------
     2. DARK MODE / LIGHT MODE TOGGLE
     --------------------------------------------------------- */
  const themeToggle = document.getElementById("themeToggle");

  // Apply a theme to the page and update the button text
  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    // Tells Bootstrap components (form fields, modal, etc.) which theme to use
    document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  // Restore the visitor's saved choice (if any)
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
  applyTheme(savedTheme === "dark");

  themeToggle.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) { /* ignore */ }
  });

  /* ---------------------------------------------------------
     3. TIME-BASED GREETING (Hero section)
     --------------------------------------------------------- */
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let greetingText;

  if (hour < 12) {
    greetingText = "Good morning, welcome to my portfolio";
  } else if (hour < 18) {
    greetingText = "Good afternoon, welcome to my portfolio";
  } else {
    greetingText = "Good evening, welcome to my portfolio";
  }
  greeting.textContent = greetingText;

  /* ---------------------------------------------------------
     4. PROJECT CATEGORY FILTER
     --------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");

      // Highlight the active button
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      // Show only cards whose categories include the chosen filter
      projectItems.forEach(function (item) {
        const categories = item.getAttribute("data-category").split(" ");
        const show = filter === "all" || categories.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------------------------------------------------------
     5. PROJECT MODAL TEXT + FOOTER YEAR
     --------------------------------------------------------- */
  const projectModal = document.getElementById("projectModal");
  projectModal.addEventListener("show.bs.modal", function (event) {
    const trigger = event.relatedTarget; // the button that was clicked
    document.getElementById("projectModalTitle").textContent = trigger.getAttribute("data-title");
    document.getElementById("projectModalText").textContent = trigger.getAttribute("data-text");
  });

  // Current year in the copyright line
  document.getElementById("year").textContent = new Date().getFullYear();
});
