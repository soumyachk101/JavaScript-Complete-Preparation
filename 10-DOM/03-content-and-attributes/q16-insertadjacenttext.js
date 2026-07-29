/* =============================================================
   10-DOM / 03-content-and-attributes / Q16
   ============================================================= */

// ---- QUESTION ----
// When should you use `insertAdjacentText` instead of `innerHTML +=`?

// ---- EXPLANATION ----
// insertAdjacentText takes the same four positions as insertAdjacentHTML, but
// it inserts a plain TEXT node - no parsing, so no tag can ever be created.
// Use it whenever you are appending a plain string: it is safe against XSS,
// it does not touch the existing children, and it is faster than reparsing.
// innerHTML += would escape nothing, destroy siblings, and rebuild the subtree.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");
  outputBoxElement.textContent = "Log: ";

  const userSuppliedLine = "<b>not bold</b> & safe";
  outputBoxElement.insertAdjacentText("beforeend", userSuppliedLine);

  console.log("visible text:", outputBoxElement.textContent);
  console.log("did a <b> element appear?", outputBoxElement.querySelector("b") !== null);
  console.log("the & was stored escaped in the markup:", outputBoxElement.innerHTML.includes("&amp;"));

  const cardTitleElement = document.querySelector(".card-title");
  cardTitleElement.insertAdjacentText("afterbegin", "* ");
  console.log("title after prepending:", cardTitleElement.textContent);
}

// ---- OUTPUT ----
// Browser: #outputBox reads: Log: <b>not bold</b> & safe
//          and the card title gains a leading "* ".
// Console: visible text: Log: <b>not bold</b> & safe
//          did a <b> element appear? false
//          the & was stored escaped in the markup: true
//          title after prepending: * Product Card

// ---- ANSWER ----
// insertAdjacentText appends a text node - safe and fast, unlike innerHTML +=.
