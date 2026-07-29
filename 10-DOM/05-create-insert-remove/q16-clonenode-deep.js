/* =============================================================
   10-DOM / 05-create-insert-remove / Q16
   ============================================================= */

// ---- QUESTION ----
// What does cloneNode(true) copy, and what goes wrong with ids?

// ---- EXPLANATION ----
// cloneNode(true) - a deep clone - copies the element and its entire subtree:
// children, text, attributes, everything.
// The trap: attributes include the id, so a deep clone of an element with an id
// gives you two elements with the SAME id. That is invalid HTML, and
// getElementById will only ever hand you the first one.
// Fix it by clearing or rewriting the id on the clone before you insert it.
// Event listeners are still not copied - only inline on* attributes survive.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const sourceCardElement = document.getElementById("sourceCard");
  const cardContainerElement = document.getElementById("cardContainer");
  const deepCopy = sourceCardElement.cloneNode(true);

  console.log("deep copy children:", deepCopy.children.length);
  console.log("deep copy title:", deepCopy.querySelector(".card-title").textContent);
  console.log("duplicated id:", deepCopy.id);

  cardContainerElement.append(deepCopy);
  console.log("elements with that id now:", document.querySelectorAll("#sourceCard").length);
  console.log("getElementById still returns the original:", document.getElementById("sourceCard") === sourceCardElement);

  deepCopy.id = "clonedCard";
  deepCopy.querySelector(".card-title").textContent = "Cloned card";
  console.log("after fixing, elements with the old id:", document.querySelectorAll("#sourceCard").length);
}

// ---- OUTPUT ----
// Browser: a full copy of the card appears, then its heading changes to
//          "Cloned card".
// Console: deep copy children: 2
//          deep copy title: Source card
//          duplicated id: sourceCard
//          elements with that id now: 2
//          getElementById still returns the original: true
//          after fixing, elements with the old id: 1

// ---- ANSWER ----
// cloneNode(true) copies the whole subtree - remember to change the cloned id, or you get duplicates.
