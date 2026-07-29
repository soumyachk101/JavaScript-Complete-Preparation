/* =============================================================
   10-DOM / 05-create-insert-remove / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you insert a whole chunk of markup from a template string?

// ---- EXPLANATION ----
// insertAdjacentHTML(position, htmlString) takes the same four positions as
// insertAdjacentElement, but parses a string of HTML instead of taking a node.
// It is the clean way to add a block built from a template literal, and unlike
// innerHTML += it does not re-parse and rebuild the siblings that were already
// there - so their event listeners survive.
// Never put user-supplied text straight into that string; interpolate values you
// control, or build the element with createElement and textContent instead.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardContainerElement = document.getElementById("cardContainer");
  const cardTitle = "Template card";
  const cardPrice = 25;

  const cardMarkup = `
    <div class="card" data-price="${cardPrice}">
      <h3 class="card-title">${cardTitle}</h3>
      <p class="card-body">Built from a template string.</p>
    </div>
  `;

  cardContainerElement.insertAdjacentHTML("beforeend", cardMarkup);

  const insertedCard = cardContainerElement.lastElementChild;
  console.log("cards in the container:", cardContainerElement.querySelectorAll(".card").length);
  console.log("the string became real elements:", insertedCard.tagName);
  console.log("its title:", insertedCard.querySelector(".card-title").textContent);
  console.log("its data-price:", insertedCard.dataset.price);
}

// ---- OUTPUT ----
// Browser: a new card with the heading "Template card" appears at the bottom of
//          the card container.
// Console: cards in the container: 2
//          the string became real elements: DIV
//          its title: Template card
//          its data-price: 25

// ---- ANSWER ----
// insertAdjacentHTML parses a markup string at one of the four positions, without rebuilding the existing siblings.
