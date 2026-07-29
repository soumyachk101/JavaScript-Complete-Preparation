/* =============================================================
   10-DOM / 03-content-and-attributes / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you read any HTML attribute with `getAttribute`?

// ---- EXPLANATION ----
// getAttribute("name") gives the value WRITTEN in the HTML, as a string.
// If the attribute doesn't exist, it gives null.
// The return is ALWAYS a string - use Number() if you need a number.
// This also works for reading a custom attribute (data-price).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const productCardElement = document.getElementById("productCard");

  console.log("id:", productCardElement.getAttribute("id"));
  console.log("class:", productCardElement.getAttribute("class"));
  console.log("data-price:", productCardElement.getAttribute("data-price"));
  console.log("Type:", typeof productCardElement.getAttribute("data-price"));
  console.log("converted to a number:", Number(productCardElement.getAttribute("data-price")) * 2);
  console.log("an attribute that doesn't exist:", productCardElement.getAttribute("data-discount"));
}

// ---- OUTPUT ----
// Console: id: productCard
//          class: card
//          data-price: 499
//          Type: string
//          converted to a number: 998
//          an attribute that doesn't exist: null

// ---- ANSWER ----
// getAttribute gives a string (or null if missing) - convert it yourself if you need a number.
