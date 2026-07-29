/* =============================================================
   10-DOM / 02-selecting-elements / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you select an element by a custom `data-*` attribute?

// ---- EXPLANATION ----
// To select data-id="2", write: '[data-id="2"]'.
// This technique is used a lot in list apps - identifying which row was
// clicked via data-id.
// Trap: a data value is ALWAYS a string, so use String() to match against a number.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const secondTaskElement = document.querySelector('[data-id="2"]');
  console.log("data-id 2:", secondTaskElement.textContent);

  const wantedId = 3;
  const thirdTaskElement = document.querySelector('[data-id="' + wantedId + '"]');
  console.log("selector built from a number:", thirdTaskElement.textContent);

  const allTaggedItemList = document.querySelectorAll("[data-id]");
  console.log("elements with a data-id:", allTaggedItemList.length);

  console.log("Card's product id:", document.querySelector("[data-product-id]").dataset.productId);
}

// ---- OUTPUT ----
// Console: data-id 2: Learn events
//          selector built from a number: Build a todo app
//          elements with a data-id: 3
//          Card's product id: p-100

// ---- ANSWER ----
// Use the '[data-id="2"]' selector to select by a data attribute; the value is a string.
