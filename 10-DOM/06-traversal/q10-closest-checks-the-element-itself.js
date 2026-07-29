/* =============================================================
   10-DOM / 06-traversal / Q10
   ============================================================= */

// ---- QUESTION ----
// Does `closest` start at the parent, or at the element itself?

// ---- EXPLANATION ----
// closest tests the element ITSELF first, and only then walks up.
// So card.closest(".card") returns that same card, not its grandparent card.
// This is a feature, not a quirk: in event delegation the click may land either
// on the button or on the row itself, and closest handles both cases with one call.
// If you truly want to skip yourself, start from parentElement.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const firstCardElement = document.querySelector(".card");

  const closestFromItself = firstCardElement.closest(".card");
  console.log("closest found itself?", closestFromItself === firstCardElement);

  const closestFromParent = firstCardElement.parentElement.closest(".card");
  console.log("starting from the parent instead:", closestFromParent);

  const cardTitleElement = firstCardElement.querySelector(".card-title");
  console.log("from the title, closest .card id:", cardTitleElement.closest(".card").dataset.cardId);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: closest found itself? true
//          starting from the parent instead: null
//          from the title, closest .card id: 1

// ---- ANSWER ----
// closest includes the element itself in the search; start from parentElement if
// you need to skip it.
