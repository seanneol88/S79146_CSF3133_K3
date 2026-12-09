/* ==========================================================================
   7.7  Collapsible sections  —  collapsible.js
   The handout's version toggles style.display between "none" and "block" on a
   single panel. The enhancement on the next page asks for a smooth animation
   and several sections, so this version:
     * collects every button with querySelectorAll()
     * adds or removes the .active class on the panel that follows the button
     * lets CSS animate max-height instead of switching display on and off
   ========================================================================== */

const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    // The panel is the next element after the button
    const panel = button.nextElementSibling;

    button.classList.toggle("active");
    panel.classList.toggle("active");
  });
});
