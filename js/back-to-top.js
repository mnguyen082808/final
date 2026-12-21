/*
   BACK TO TOP BUTTON

   The button is hidden when the page first loads. Once the user scrolls
   down past 400px, JavaScript adds the "show" class, and CSS fades the
   button in. Clicking it smoothly scrolls the page back to the top.
*/

// select the button (it's at the bottom of every page's HTML)
const backToTopButton = document.querySelector(".back-to-top");

// how far down (in pixels) the user must scroll before the button appears
const showAfter = 400;

// show or hide the button depending on how far the page is scrolled
function toggleBackToTop() {
    if (window.scrollY > showAfter) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
}

// scroll back to the top of the page when the button is clicked
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// run toggleBackToTop() every time the page scrolls
window.addEventListener("scroll", toggleBackToTop);

// run scrollToTop() when the button is clicked
backToTopButton.addEventListener("click", scrollToTop);

// check once on load, in case the page opens already scrolled down
toggleBackToTop();
