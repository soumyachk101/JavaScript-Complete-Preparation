/* =============================================================
   10-DOM / 02-selecting-elements / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does `cardElement.querySelector("div p")` sometimes match unexpected elements,
// and what does `:scope` fix?

// ---- BEKKHA (Bangla) ----
// element.querySelector-e selector-ta MATCH hoy puro document-er context-e,
// sudhu result gulo oi element-er bhitorer hote hoy.
// Tai "div p" likhle bahirer kono div-o selector-er part hote pare.
// ":scope" likhle bola hoy "amar theke shuru koro" - jemon ":scope > p".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const productCardElement = document.getElementById("productCard");

  const anyParagraphInside = productCardElement.querySelectorAll("p");
  console.log("Bhitorer sob p:", anyParagraphInside.length);

  const directChildParagraph = productCardElement.querySelectorAll(":scope > p");
  console.log("Sudhu direct child p:", directChildParagraph.length);

  const scopedTitleElement = productCardElement.querySelector(":scope > .card-title");
  console.log("Scoped title:", scopedTitleElement.textContent);
}

// ---- OUTPUT ----
// Console: Bhitorer sob p: 1
//          Sudhu direct child p: 1
//          Scoped title: Product Card

// ---- UTTOR (short answer) ----
// Selector document-context-e match hoy; ":scope" diye nijer theke shuru korte bolo.
