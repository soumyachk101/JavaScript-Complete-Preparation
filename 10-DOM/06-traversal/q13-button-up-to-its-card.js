/* =============================================================
   10-DOM / 06-traversal / Q13
   ============================================================= */

// ---- QUESTION ----
// From a button inside a card, how do you reach the card and read its data?

// ---- EXPLANATION ----
// This is the single most useful traversal pattern in real code.
// You have the button; you need the whole row or card it belongs to, so you can
// read its id, update its title, or remove it.
// Never chain parentElement.parentElement - one extra wrapper in the markup and
// it breaks. closest(".card") survives markup changes because it searches by
// meaning, not by counting steps.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const thirdCardButton = document.querySelectorAll(".card-button")[2];

  const owningCard = thirdCardButton.closest(".card");
  const cardIdentifier = owningCard.dataset.cardId;
  const cardTitleElement = owningCard.querySelector(".card-title");

  console.log("button text:", thirdCardButton.textContent);
  console.log("card id:", cardIdentifier);
  console.log("card title:", cardTitleElement.textContent);

  cardTitleElement.textContent = "Card " + cardIdentifier + " was reached";
  owningCard.style.borderColor = "green";

  const fragileWay = thirdCardButton.parentElement.parentElement;
  console.log("fragile parent chain landed on:", fragileWay.id);
}

// ---- OUTPUT ----
// Browser: the third card's title becomes "Card 3 was reached" and its border
//          turns green.
// Console: button text: Open third
//          card id: 3
//          card title: Third card
//          fragile parent chain landed on: cardContainer

// ---- ANSWER ----
// Use button.closest(".card") - it finds the owning container by selector instead
// of counting parentElement steps.
