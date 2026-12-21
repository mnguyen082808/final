/*
   ARCHIVE SLIDESHOW

   Shows one edition cover at a time. Only the slide with the "active"
   class is visible (CSS hides the rest). The arrow buttons, the dots,
   and the left/right arrow keys change which slide is active.
*/

// select the parts of the slideshow
const slides = document.querySelectorAll(".slide-item");
const prevButton = document.querySelector(".slide-button.prev");
const nextButton = document.querySelector(".slide-button.next");
const dotsContainer = document.querySelector(".slide-dots");
const counter = document.querySelector(".slide-counter");

// the slide currently showing (0 = the first slide)
let currentSlide = 0;

// create one dot button for each slide
slides.forEach(function (slide, index) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", "Show edition " + (index + 1));

    // clicking a dot jumps straight to that slide
    dot.addEventListener("click", function () {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".slide-dots .dot");

// show the slide at position "index" and hide the others
function showSlide(index) {
    // wrap around: after the last slide go back to the first, and the other way
    if (index >= slides.length) {
        index = 0;
    } else if (index < 0) {
        index = slides.length - 1;
    }

    // remove "active" from the old slide and dot
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    // add "active" to the new slide and dot
    currentSlide = index;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

    // update the "1 of 4" text under the slideshow
    counter.textContent = (currentSlide + 1) + " of " + slides.length;
}

// arrow buttons move one slide back or forward
prevButton.addEventListener("click", function () {
    showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", function () {
    showSlide(currentSlide + 1);
});

// the left and right arrow keys on the keyboard also change slides
document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
    } else if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
    }
});

// start on the first slide
showSlide(0);
