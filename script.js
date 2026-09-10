document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // 3. Interactive Skills Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update active state on buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      // Show/Hide cards
      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 4. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const inputs = contactForm.querySelectorAll("input, textarea");
      inputs.forEach((input) => {
        const formGroup = input.parentElement;
        if (!input.value.trim()) {
          formGroup.classList.add("error");
          isValid = false;
        } else {
          formGroup.classList.remove("error");
        }
      });

      if (isValid) {
        formStatus.style.color = "#2d4635";
        formStatus.textContent =
          "Thank you! Your message has been prepared for transmission.";
        contactForm.reset();
      } else {
        formStatus.style.color = "#a82020";
        formStatus.textContent = "Please fill out all required fields.";
      }
    });
  }
});
