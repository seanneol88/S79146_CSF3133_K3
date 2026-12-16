/* ==========================================================================
   FutureTech Solutions  -  js/site.js
   Lab Module 8, Lab Exercise 8

   The Bootstrap bundle already supplies the navbar toggle, the carousel and the
   accordion. This file adds the site's own behaviour:

     1. the year in the footer
     2. a back-to-top button that appears once the page is scrolled
     3. the animated statistics on the home page
     4. Bootstrap's client-side validation for the contact form
     5. closing the mobile menu after a link is followed
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Footer year
     --------------------------------------------------------------------- */
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. Back to top
     --------------------------------------------------------------------- */
  const backToTop = document.querySelector(".back-to-top");

  if (backToTop) {
    const toggleBackToTop = function () {
      backToTop.classList.toggle("show", window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. Statistics  (12 +, 96%, 40)
     Each .stat-value carries data-target and data-suffix. The numbers count up
     once, the first time the strip scrolls into view.
     --------------------------------------------------------------------- */
  const stats = document.querySelectorAll(".stat-value");

  if (stats.length) {
    const runCounter = function (element) {
      const target = Number(element.dataset.target || 0);
      const suffix = element.dataset.suffix || "";
      const duration = 1200;
      const started = performance.now();

      const step = function (now) {
        const progress = Math.min((now - started) / duration, 1);
        element.textContent = Math.round(target * progress) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      stats.forEach(function (stat) {
        observer.observe(stat);
      });
    } else {
      // No observer: show the final figures straight away
      stats.forEach(function (stat) {
        stat.textContent = (stat.dataset.target || "") + (stat.dataset.suffix || "");
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Contact form validation
     Bootstrap's .was-validated class reveals the .valid-feedback /
     .invalid-feedback blocks; the success alert is ours.
     --------------------------------------------------------------------- */
  const form = document.getElementById("contactForm");

  if (form) {
    const success = document.getElementById("formSuccess");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (form.checkValidity()) {
        // No server behind this page: confirm in place, then clear the form
        if (success) {
          success.classList.remove("d-none");
          success.focus();
        }
        form.reset();
        form.classList.remove("was-validated");
      } else {
        form.classList.add("was-validated");
        if (success) {
          success.classList.add("d-none");
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Close the collapsed menu after a link is tapped on a small screen
     --------------------------------------------------------------------- */
  const menu = document.getElementById("navbarNav");

  if (menu && window.bootstrap) {
    const collapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
          collapse.hide();
        }
      });
    });
  }
})();
