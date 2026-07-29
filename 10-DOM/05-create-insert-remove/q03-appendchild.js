/* =============================================================
   10-DOM / 05-create-insert-remove / Q03
   ============================================================= */

// ---- QUESTION ----
// How does appendChild work, and what does it give you back?

// ---- EXPLANATION ----
// parent.appendChild(node) puts the node in as the LAST child of the parent.
// It takes exactly one Node - not a string, not two nodes - and it returns the
// same node it just inserted, which is handy for chaining or for keeping a
// reference in one line.
// If you hand it a string it throws a TypeError, because a string is not a Node.
// It is the oldest and most widely supported insertion method.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardContainerElement = document.getElementById("cardContainer");

  const newParagraph = document.createElement("p");
  newParagraph.textContent = "appendChild put me last";

  const returnedNode = cardContainerElement.appendChild(newParagraph);

  console.log("returns the inserted node:", returnedNode === newParagraph);
  console.log("last child text:", cardContainerElement.lastElementChild.textContent);

  try {
    cardContainerElement.appendChild("just a string");
  } catch (appendError) {
    console.log("appendChild with a string throws:", appendError.name);
  }
}

// ---- OUTPUT ----
// Browser: "appendChild put me last" appears at the bottom of the card container.
// Console: returns the inserted node: true
//          last child text: appendChild put me last
//          appendChild with a string throws: TypeError

// ---- ANSWER ----
// appendChild(node) adds one node at the end and returns that node; strings are not allowed.
