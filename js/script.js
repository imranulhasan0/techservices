document.addEventListener("DOMContentLoaded", function () {
  // Smooth Scrolling for Navigation Links
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (targetId !== "#") {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  // Action for CTA Quote Button
  const quoteBtn = document.getElementById("quoteBtn");
  if (quoteBtn) {
    quoteBtn.addEventListener("click", function () {
      alert("Thank you for your interest! A quote request form will open shortly.");
    });
  }
});