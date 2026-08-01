/* =============================================================
   11-Events / 08-practice-widgets / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you build a star rating widget where clicking a star sets the rating?

// ---- EXPLANATION ----
// One delegated click listener on the star container reads data-star off the
// clicked button to get the chosen number, then loops every star button and
// marks it "selected" if its own data-star value is less than or equal to
// that number.
// Keeping the numeric rating in a variable (not just in CSS classes) means
// other code can read the current rating without scraping the DOM.
// The trap is only styling the exact clicked star instead of every star up to
// it - a rating widget needs all the stars up to the chosen one to light up,
// not just one.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const starRating = document.getElementById("starRating");
  let currentRating = 0;

  starRating.addEventListener("click", function (clickEvent) {
    const starButton = clickEvent.target.closest(".star-button");
    if (starButton === null) {
      return;
    }
    currentRating = Number(starButton.dataset.star);
    starRating.querySelectorAll(".star-button").forEach(function (button) {
      button.classList.toggle("selected", Number(button.dataset.star) <= currentRating);
    });
    console.log("rating set to", currentRating);
  });

  starRating.querySelector('[data-star="3"]').click();
}

// ---- OUTPUT ----
// Browser: clicking the third star lights up stars one through three.
// Console: rating set to 3

// ---- ANSWER ----
// Read the clicked star's number, store it, then mark every star at or below
// that number as selected in one pass.
