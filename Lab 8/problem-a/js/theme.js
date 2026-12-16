/* ==========================================================================
   ADDITIONAL LAB EXERCISE 8 - PROBLEM A
   Pantai Permai Resort - js/theme.js

   Bootstrap's bundle already runs the navbar toggler, the carousel, the modal
   and the accordion. This file adds the resort's own behaviour:

     1. the year in the footer
     2. closing the mobile menu once a link is tapped
     3. highlighting the navigation link of the section on screen
     4. the booking form: check-out after check-in, Bootstrap validation and a
        success message when every field is valid

   Everything runs after the DOM is parsed because the <script> sits at the end
   of <body>, just before </body>.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Footer year
     Keeps the copyright line correct without editing the page every January.
     --------------------------------------------------------------------- */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. Close the collapsed menu after a link is tapped
     On a phone the menu covers the page, so it should get out of the way as
     soon as the guest chooses a section.
     --------------------------------------------------------------------- */
  var menu = document.getElementById("mainMenu");

  if (menu && window.bootstrap) {
    var menuCollapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
          menuCollapse.hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Highlight the nav link of the section on screen
     An IntersectionObserver watches each section the navigation points at; the
     one crossing the middle of the viewport becomes .active (and gets
     aria-current). The first link stays active at the very top of the page.
     --------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".navbar-resort .nav-link")
  );

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function markActive(sectionId) {
    navLinks.forEach(function (link) {
      var isCurrent = link.getAttribute("href") === "#" + sectionId;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          markActive(entry.target.id);
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     4. Booking form
     --------------------------------------------------------------------- */
  var form = document.getElementById("bookingForm");
  var success = document.getElementById("bookingSuccess");

  if (form) {
    var checkIn = document.getElementById("checkIn");
    var checkOut = document.getElementById("checkOut");

    /* Check-out has to be later than check-in. The rule lives on the check-out
       field with setCustomValidity, so Bootstrap's .invalid-feedback for that
       field appears if the guest picks an impossible pair of dates. */
    function checkDates() {
      if (!checkIn || !checkOut) {
        return;
      }
      var message = "";

      if (checkIn.value && checkOut.value && checkOut.value <= checkIn.value) {
        message = "Check-out must be after check-in.";
      }
      checkOut.setCustomValidity(message);
    }

    if (checkIn) {
      // Arriving later should push a too-early departure date forward
      checkIn.addEventListener("change", function () {
        if (checkOut && (!checkOut.value || checkOut.value <= checkIn.value)) {
          var next = new Date(checkIn.value);
          next.setDate(next.getDate() + 1);
          checkOut.value = next.toISOString().slice(0, 10);
        }
        checkDates();
      });
    }

    if (checkOut) {
      checkOut.addEventListener("change", checkDates);
      checkOut.addEventListener("input", checkDates);
    }

    form.addEventListener("submit", function (event) {
      // No server behind this page: stop the browser from navigating away
      event.preventDefault();
      event.stopPropagation();
      checkDates();

      if (form.checkValidity()) {
        form.reset();
        form.classList.remove("was-validated");
        if (success) {
          success.classList.remove("d-none");
          success.focus();
          success.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } else {
        if (success) {
          success.classList.add("d-none");
        }
        form.classList.add("was-validated");

        // Move the guest to the first field that needs attention
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
      }
    });
  }
})();
