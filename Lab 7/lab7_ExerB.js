/* ==========================================================================
   Additional Lab Exercise 7 - Problem B
   KampusFit Club Membership Page  -  lab7_ExerB.js

     1.  Progress bar: +25% for every completed field, -25% when one is cleared
     2.  The "Ready to submit!" message at 100%
     3.  A confirmation message when the form is submitted
   ========================================================================== */

/* --------------------------------------------------------------------------
   1.  Progress bar
   -------------------------------------------------------------------------- */

const form = document.getElementById("join-form");
const bar = document.getElementById("progress-bar");
const percentText = document.getElementById("progress-percent");
const message = document.getElementById("progress-message");

/* The four fields the bar counts, and the value each is worth.
   Four fields × 25% = 100%. */
const fields = [
  document.getElementById("name"),
  document.getElementById("email"),
  document.getElementById("phone"),
  document.getElementById("activity")
];

const STEP = 25;
const FULL = 100;

/* Count the fields that hold something, then draw the bar. */
function updateProgress() {
  let filled = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filled++;
    }
  });

  const progress = filled * STEP;

  bar.style.width = progress + "%";
  percentText.textContent = progress;

  // 2. At 100% the form is ready to be sent
  if (progress >= FULL) {
    message.textContent = "Ready to submit!";
  } else {
    message.textContent = "";
  }
}

/* "input" fires while typing and when a field is emptied again; "change" covers
   the drop-down menu, which fires no "input" event in every browser. */
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

updateProgress();      // draw the starting state (0%)

/* --------------------------------------------------------------------------
   2.  Submitting the form
   There is no server behind this page, so the submit is intercepted and the
   page says what would have happened instead of reloading.
   -------------------------------------------------------------------------- */
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const note = document.getElementById("form-note");

  note.textContent = "Thank you, " + name + "! Your registration has been received.";

  // Start the next member from an empty form, and an empty bar
  form.reset();
  updateProgress();
});
