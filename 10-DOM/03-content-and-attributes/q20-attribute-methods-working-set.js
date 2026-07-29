/* =============================================================
   10-DOM / 03-content-and-attributes / Q20
   ============================================================= */

// ---- QUESTION ----
// How do getAttribute, setAttribute, hasAttribute and removeAttribute work together?

// ---- EXPLANATION ----
// These four are the complete attribute API and they follow one rule:
// everything is a STRING.
// hasAttribute -> does it exist at all (true even when the value is empty).
// getAttribute -> the string value, or null when it is missing.
// setAttribute -> create it or overwrite it; a non-string value is coerced.
// removeAttribute -> delete it entirely (never throws if it was not there).
// A useful pattern is the read-modify-write cycle shown below.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const productCardElement = document.getElementById("productCard");

  console.log("has data-price?", productCardElement.hasAttribute("data-price"));
  const currentPrice = Number(productCardElement.getAttribute("data-price"));

  productCardElement.setAttribute("data-price", currentPrice + 100);
  console.log("after the raise:", productCardElement.getAttribute("data-price"));
  console.log("stored as a string:", typeof productCardElement.getAttribute("data-price"));

  productCardElement.setAttribute("title", "Card raised by 100");
  console.log("all attribute names now:", productCardElement.getAttributeNames().join(", "));

  productCardElement.removeAttribute("title");
  console.log("has title after removing?", productCardElement.hasAttribute("title"));
  console.log("getAttribute on a missing one:", productCardElement.getAttribute("title"));
}

// ---- OUTPUT ----
// Browser: hovering the card briefly shows a "Card raised by 100" tooltip,
//          then the tooltip disappears again.
// Console: has data-price? true
//          after the raise: 599
//          stored as a string: string
//          all attribute names now: id, class, data-price, title
//          has title after removing? false
//          getAttribute on a missing one: null

// ---- ANSWER ----
// has -> get -> set -> remove is the full attribute cycle, and every value is a string.
