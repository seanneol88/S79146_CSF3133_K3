/* ==========================================================================
   7.4  Image slideshow  —  slideshow.js
   The handout's algorithm, unchanged:
     1. start the index at 0
     2. hide every slide
     3. add one to the index
     4. wrap back to 1 once the index runs past the last slide
     5. show that slide, then ask the browser to call the function again in 3s
   ========================================================================== */

let slideIndex = 0;

showSlides();   // kick the loop off as soon as the page loads

function showSlides() {
  const slides = document.getElementsByClassName("slide");

  // 1. hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // 2. move to the next slide, wrapping round to the first
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // 3. show it (the arrays are 0-based, the counter is 1-based)
  slides[slideIndex - 1].style.display = "block";

  // 4. and do it all again in three seconds
  setTimeout(showSlides, 3000);
}
