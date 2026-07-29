/* =============================================================
   10-DOM / 03-content-and-attributes / Q08
   ============================================================= */

// ---- QUESTION ----
// How is `outerHTML` different from `innerHTML`?

// ---- EXPLANATION ----
// innerHTML = the markup INSIDE the element.
// outerHTML = the markup including the element ITSELF.
// Writing to outerHTML replaces the element itself - a new element takes its place.
// Trap: after replacing, your old variable holds a detached old element,
// with no connection to the new one on the page.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardTextElement = document.querySelector(".card-text");

  console.log("innerHTML:", cardTextElement.innerHTML.slice(0, 30));
  console.log("outerHTML:", cardTextElement.outerHTML.slice(0, 40));

  cardTextElement.outerHTML = '<p class="card-text">The whole tag got replaced</p>';

  console.log("Is the old variable still on the page?", document.contains(cardTextElement));
  console.log("What's on the page now:", document.querySelector(".card-text").textContent);
}

// ---- OUTPUT ----
// Browser: the card's paragraph changes to "The whole tag got replaced".
// Console: innerHTML: This text is some sam
//          outerHTML: <p class="card-text">This text is
//          Is the old variable still on the page? false
//          What's on the page now: The whole tag got replaced

// ---- ANSWER ----
// innerHTML changes the inside, outerHTML replaces the whole tag.
