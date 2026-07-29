/* =============================================================
   10-DOM / 03-content-and-attributes / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you read any HTML attribute with `getAttribute`?

// ---- BEKKHA (Bangla) ----
// getAttribute("nam") HTML-e LEKHA value-ta string hishebe dey.
// Attribute na thakle null dey.
// Return SOB SOMOY string - number chaile Number() korte hobe.
// Custom attribute (data-price) porhteo eta kaj kore.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const productCardElement = document.getElementById("productCard");

  console.log("id:", productCardElement.getAttribute("id"));
  console.log("class:", productCardElement.getAttribute("class"));
  console.log("data-price:", productCardElement.getAttribute("data-price"));
  console.log("Type:", typeof productCardElement.getAttribute("data-price"));
  console.log("Number kore:", Number(productCardElement.getAttribute("data-price")) * 2);
  console.log("Nei emon attribute:", productCardElement.getAttribute("data-discount"));
}

// ---- OUTPUT ----
// Console: id: productCard
//          class: card
//          data-price: 499
//          Type: string
//          Number kore: 998
//          Nei emon attribute: null

// ---- UTTOR (short answer) ----
// getAttribute string dey (na thakle null) - number lagle nije convert koro.
