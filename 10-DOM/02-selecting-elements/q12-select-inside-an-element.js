/* =============================================================
   10-DOM / 02-selecting-elements / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you search for elements only inside one specific element?

// ---- EXPLANATION ----
// querySelector/querySelectorAll can be called not just on document, but
// on ANY element: cardElement.querySelector(".card-title").
// It then only searches inside that element - avoiding name collisions on
// large pages, and it's faster too.
// This idea is the basis of component-style code.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const productCardElement = document.getElementById("productCard");

  const cardTitleElement = productCardElement.querySelector(".card-title");
  const cardButtonElement = productCardElement.querySelector("button");

  console.log("Card's title:", cardTitleElement.textContent);
  console.log("Card's button:", cardButtonElement.textContent);

  console.log("Buttons inside the card:", productCardElement.querySelectorAll("button").length);
  console.log("Buttons on the whole page:", document.querySelectorAll("button").length);
}

// ---- OUTPUT ----
// Console: Card's title: Product Card
//          Card's button: Click me
//          Buttons inside the card: 1
//          Buttons on the whole page: 9

// ---- ANSWER ----
// element.querySelector(...) only searches inside that element - a smaller scope.
