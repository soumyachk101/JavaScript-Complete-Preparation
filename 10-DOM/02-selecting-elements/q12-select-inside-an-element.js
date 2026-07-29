/* =============================================================
   10-DOM / 02-selecting-elements / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you search for elements only inside one specific element?

// ---- BEKKHA (Bangla) ----
// querySelector/querySelectorAll sudhu document-e noy, JE KONO element-e
// call kora jay: cardElement.querySelector(".card-title").
// Tokhon sudhu oi element-er bhitore khoje - boro page-e nam collision
// theke bachay ar druto-o hoy.
// Ei ideata component-style code-er base.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const productCardElement = document.getElementById("productCard");

  const cardTitleElement = productCardElement.querySelector(".card-title");
  const cardButtonElement = productCardElement.querySelector("button");

  console.log("Card-er title:", cardTitleElement.textContent);
  console.log("Card-er button:", cardButtonElement.textContent);

  console.log("Card-er bhitore button koyta:", productCardElement.querySelectorAll("button").length);
  console.log("Puro page-e button koyta:", document.querySelectorAll("button").length);
}

// ---- OUTPUT ----
// Console: Card-er title: Product Card
//          Card-er button: Click me
//          Card-er bhitore button koyta: 1
//          Puro page-e button koyta: 9

// ---- UTTOR (short answer) ----
// element.querySelector(...) sudhu sei element-er bhitore khoje - scope chhoto hoy.
