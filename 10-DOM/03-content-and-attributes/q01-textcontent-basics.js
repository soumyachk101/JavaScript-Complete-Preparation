/* =============================================================
   10-DOM / 03-content-and-attributes / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you read and change the text of an element with `textContent`?

// ---- EXPLANATION ----
// textContent gives ALL the text inside an element (including hidden
// text), and setting it erases everything inside and places new text.
// It's fast and SAFE - whatever text you give will show up as text, not as a tag.
// Trap: setting it also removes any child elements inside.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardTitleElement = document.querySelector(".card-title");
  console.log("Before:", cardTitleElement.textContent);

  cardTitleElement.textContent = "New Title";
  console.log("After:", cardTitleElement.textContent);

  const productCardElement = document.getElementById("productCard");
  console.log("All of the card's text together:", productCardElement.textContent.trim().slice(0, 30));
}

// ---- OUTPUT ----
// Browser: the card's heading changes to "New Title".
// Console: Before: Product Card
//          After: New Title
//          All of the card's text together: New Title
//          This is som...

// ---- ANSWER ----
// textContent reads/writes all the text inside; setting it erases the previous content.
