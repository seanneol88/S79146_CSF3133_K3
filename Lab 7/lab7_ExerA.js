/* ==========================================================================
   Additional Lab Exercise 7 - Problem A
   EcoKampus Volunteer Day  -  lab7_ExerA.js

   The given script, corrected (the six JavaScript errors are marked in the
   HTML comment at the top of lab7_ExerA.html) and then extended: percentage
   text, a Reset button, the "Registration full!" message with the Join button
   disabled, and three FAQ items that open and close independently.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1.  Automatic slideshow  (7.4)
   -------------------------------------------------------------------------- */

let slideIndex = 0;

function showSlides() {
  // Error 3: the class is "slide", not "slides"
  const slides = document.getElementsByClassName("slide");

  // Hide every slide before showing the next one
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Move on, wrapping back round to the first slide
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // Error 4: the counter is already incremented, so the array index is one less
  slides[slideIndex - 1].style.display = "block";

  // Error 5: pass the function itself, not the result of calling it
  setTimeout(showSlides, 3000);
}

showSlides();

/* --------------------------------------------------------------------------
   2.  Progress bar  (7.6, extended in step 6)
   -------------------------------------------------------------------------- */

const joinButton = document.getElementById("join");     // Error 6: id is "join"
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

const STEP = 10;          // each sign-up fills another 10% of the places
const FULL = 100;

let progress = 0;

/* Write the percentage into the bar, the text and the message. */
function renderProgress() {
  bar.style.width = progress + "%";       // Error 7: a "%" is part of the value
  percentText.textContent = progress;

  if (progress >= FULL) {
    // Extension: the full message, and the button cannot be clicked again
    message.textContent = "Registration full!";
    joinButton.disabled = true;
  } else {
    message.textContent = "";
    joinButton.disabled = false;
  }
}

/* "Join as Volunteer" adds 10% until the list is full. */
joinButton.addEventListener("click", function () {
  if (progress >= FULL) {
    return;                               // Error 8: not beyond 100%
  }

  progress = Math.min(progress + STEP, FULL);   // never 110%
  renderProgress();
});

/* Extension: Reset empties the list and unlocks the Join button. */
resetButton.addEventListener("click", function () {
  progress = 0;
  renderProgress();
});

renderProgress();      // draw the starting state

/* --------------------------------------------------------------------------
   3.  Collapsible FAQ  (7.7, extended with two more questions)
   Each question is its own .faq-item, so opening one leaves the others alone.
   -------------------------------------------------------------------------- */

// Error 9: a class selector needs the dot, and there is more than one button
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const panel = button.nextElementSibling;

    // Error 10: toggle the class instead of assigning to style.display
    button.classList.toggle("active");
    panel.classList.toggle("active");

    button.setAttribute("aria-expanded", button.classList.contains("active"));
  });
});
