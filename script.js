/* ==========================================================================
   Minimal Vanilla JavaScript — Asfandyar Khan Personal Portfolio
   Handles mobile navigation menu toggle, Back to Top visibility, and
   safe activation of external profile links once real URLs are entered.
   ========================================================================== */

(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTopBtn = document.getElementById("backToTop");
  const profileLinks = document.querySelectorAll("[data-placeholder-link]");

  // 1. Mobile navigation toggle
  if (navToggle && primaryNav) {
    const closeMenu = function () {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 2. Show Back to Top button after scrolling down
  if (backToTopBtn) {
    const toggleBackToTop = function () {
      if (window.scrollY > 320) {
        backToTopBtn.classList.remove("is-hidden");
      } else {
        backToTopBtn.classList.add("is-hidden");
      }
    };

    toggleBackToTop();
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
  }

  // 3. Automatically enable target="_blank" when real http(s) URLs are added
  profileLinks.forEach(function (link) {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("http://") || href.startsWith("https://")) {
      link.classList.remove("is-placeholder");
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  });
})();
