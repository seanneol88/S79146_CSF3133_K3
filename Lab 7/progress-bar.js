/* ==========================================================================
   7.6  Progress bar  —  progress-bar.js
   Every click reads the current width, adds 10%, writes it back and updates
   the label. At 100% the bar stops growing and an alert confirms the job.
   ========================================================================== */

let progress = 0;   // percentage, kept in a variable so it can be reset

function increaseProgress() {
  const bar = document.getElementById("progress-bar");
  const label = document.getElementById("progress-label");

  if (progress >= 100) {
    // Already full: nothing left to add.
    alert("Progress is complete!");
    return;
  }

  progress += 10;
  if (progress > 100) {
    progress = 100;                  // never let the fill overflow the track
  }

  bar.style.width = progress + "%";
  label.textContent = progress + "% complete";

  if (progress === 100) {
    alert("Progress is complete!");
  }
}

/* Enhancement from the handout: a Reset button returns the bar to 0%. */
function resetProgress() {
  progress = 0;
  document.getElementById("progress-bar").style.width = "0%";
  document.getElementById("progress-label").textContent = "0% complete";
}
