/* =============================================================
   10-DOM / 06-traversal / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you find the nearest ANCESTOR that matches a CSS selector?

// ---- EXPLANATION ----
// closest(selector) walks UP the tree from the current element and returns the
// first ancestor that matches - the mirror image of querySelector, which walks down.
// It returns null if it reaches the top without a match, so guard the result.
// This is the one method that turns "I have the button that was clicked" into
// "I have the card that button belongs to".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const secondCardButton = document.querySelectorAll(".card-button")[1];

  const owningCard = secondCardButton.closest(".card");
  console.log("found ancestor:", owningCard.tagName, owningCard.dataset.cardId);
  console.log("its title:", owningCard.querySelector(".card-title").textContent);

  const owningContainer = secondCardButton.closest("#cardContainer");
  console.log("further up:", owningContainer.id);

  const noSuchAncestor = secondCardButton.closest(".does-not-exist");
  console.log("no match gives:", noSuchAncestor);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: found ancestor: DIV 2
//          its title: Second card
//          further up: cardContainer
//          no match gives: null

// ---- ANSWER ----
// closest(selector) searches upward through the ancestors and returns the first
// match, or null.
