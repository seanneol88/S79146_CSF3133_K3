/* ==========================================================================
   Lab Exercise 7  —  lab7.js
   The behaviour for the seven components on the page:

     7.4  showSlides()      one slide at a time, fading, every three seconds
     7.6  increaseProgress() / resetProgress()  the interactive checklist bar
          revealSkills()   fills each skill bar once it scrolls into view
     7.7  the .collapsible buttons toggle their own panel
     plus a form handler that confirms the message was "sent" and a small
     scroll-spy that highlights the current section in the side menu.
   ========================================================================== */

/* ==========================================================================
   7.4  Slideshow
   ========================================================================== */
let slideIndex = 0;

function showSlides() {
  const slides = document.querySelectorAll("#work .slide");

  if (slides.length === 0) {
    return;                      // nothing to show on this page
  }

  // Hide every slide first
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Move on, wrapping back round to the first slide
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";

  // And again in three seconds
  setTimeout(showSlides, 3000);
}

/* ==========================================================================
   7.6  Checklist progress bar
   ========================================================================== */
let progress = 0;

function increaseProgress() {
  const bar = document.getElementById("progress-bar");
  const label = document.getElementById("progress-label");

  if (!bar) {
    return;
  }

  if (progress >= 100) {
    alert("Progress is complete!");
    return;
  }

  progress += 10;
  if (progress > 100) {
    progress = 100;
  }

  bar.style.width = progress + "%";
  if (label) {
    label.textContent = progress + "% complete";
  }

  if (progress === 100) {
    alert("Progress is complete!");
  }
}

function resetProgress() {
  const bar = document.getElementById("progress-bar");
  const label = document.getElementById("progress-label");

  progress = 0;

  if (bar) {
    bar.style.width = "0%";
  }
  if (label) {
    label.textContent = "0% complete";
  }
}

/* ==========================================================================
   7.6  Skill bars — set each fill to its data-level once it is visible
   ========================================================================== */
function fillSkillBars() {
  document.querySelectorAll(".fill").forEach(function (fill) {
    fill.style.width = fill.getAttribute("data-level") + "%";
  });
}

function revealSkills() {
  const fills = document.querySelectorAll(".fill");

  // Older browsers (and the test harness) may not have IntersectionObserver:
  // fill the bars straight away so the page is never left blank.
  if (!("IntersectionObserver" in window) || fills.length === 0) {
    fillSkillBars();
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute("data-level") + "%";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(function (fill) {
    observer.observe(fill);
  });
}

/* ==========================================================================
   7.7  Collapsible panels
   ========================================================================== */
function setUpCollapsibles() {
  const buttons = document.querySelectorAll(".collapsible");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const panel = button.nextElementSibling;

      button.classList.toggle("active");
      if (panel) {
        panel.classList.toggle("active");
      }

      button.setAttribute("aria-expanded", button.classList.contains("active"));
    });
  });
}

/* ==========================================================================
   7.2  Contact form — report success without a trip to the server
   ========================================================================== */
function setUpForm() {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");

  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();                 // nothing is actually sent
    const nameField = document.getElementById("name");
    const name = nameField ? nameField.value.trim() : "";

    if (note) {
      note.textContent = name
        ? "Thank you, " + name + " — your message has been noted."
        : "Thank you — your message has been noted.";
    }

    form.reset();
  });
}

/* ==========================================================================
   Scroll spy — highlight the side-nav link for the section on screen
   ========================================================================== */
function setUpScrollSpy() {
  const links = Array.from(document.querySelectorAll(".side-nav .nav-link"));

  if (links.length === 0) {
    return;
  }

  const sections = links
    .map(function (link) {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  if (sections.length === 0 || !("IntersectionObserver" in window)) {
    return;
  }

  const spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }

      sections.forEach(function (pair) {
        pair.link.classList.toggle("active", pair.section === entry.target);
      });
    });
  }, { rootMargin: "-45% 0px -45% 0px" });

  sections.forEach(function (pair) {
    spy.observe(pair.section);
  });
}

/* ==========================================================================
   Start everything once the document is parsed
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  showSlides();
  revealSkills();
  setUpCollapsibles();
  setUpForm();
  setUpScrollSpy();
});
