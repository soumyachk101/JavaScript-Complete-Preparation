/* =============================================================
   10-DOM / 02-selecting-elements / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does `cardElement.querySelector("div p")` sometimes match unexpected elements,
// and what does `:scope` fix?

// ---- EXPLANATION ----
// On element.querySelector, the selector is MATCHED against the whole
// document's context, only the results need to be inside that element.
// So writing "div p" could pick up some outer div as part of the selector match.
// Writing ":scope" says "start from me" - like ":scope > p".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const productCardElement = document.getElementById("productCard");

  const anyParagraphInside = productCardElement.querySelectorAll("p");
  console.log("all p inside:", anyParagraphInside.length);

  const directChildParagraph = productCardElement.querySelectorAll(":scope > p");
  console.log("only direct child p:", directChildParagraph.length);

  const scopedTitleElement = productCardElement.querySelector(":scope > .card-title");
  console.log("scoped title:", scopedTitleElement.textContent);
}

// ---- OUTPUT ----
// Console: all p inside: 1
//          only direct child p: 1
//          scoped title: Product Card

// ---- ANSWER ----
// The selector matches in the document's context; use ":scope" to start from the element itself.
