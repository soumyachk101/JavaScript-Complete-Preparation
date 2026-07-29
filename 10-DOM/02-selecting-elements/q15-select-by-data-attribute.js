/* =============================================================
   10-DOM / 02-selecting-elements / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you select an element by a custom `data-*` attribute?

// ---- BEKKHA (Bangla) ----
// data-id="2" ke select korte likho: '[data-id="2"]'.
// Ei technique-ta list app-e onek use hoy - kon row-e click holo seta
// data-id diye chena jay.
// Trap: data value SOB SOMOY string, tai number milate hole String() koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const secondTaskElement = document.querySelector('[data-id="2"]');
  console.log("data-id 2:", secondTaskElement.textContent);

  const wantedId = 3;
  const thirdTaskElement = document.querySelector('[data-id="' + wantedId + '"]');
  console.log("Number theke banano selector:", thirdTaskElement.textContent);

  const allTaggedItemList = document.querySelectorAll("[data-id]");
  console.log("data-id ache emon element:", allTaggedItemList.length);

  console.log("Card-er product id:", document.querySelector("[data-product-id]").dataset.productId);
}

// ---- OUTPUT ----
// Console: data-id 2: Learn events
//          Number theke banano selector: Build a todo app
//          data-id ache emon element: 3
//          Card-er product id: p-100

// ---- UTTOR (short answer) ----
// '[data-id="2"]' selector diye data attribute-e select koro; value string hoy.
