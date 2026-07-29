/* =============================================================
   10-DOM / 05-create-insert-remove / Q15
   ============================================================= */

// ---- QUESTION ----
// What does cloneNode(false) copy, and what does it leave behind?

// ---- EXPLANATION ----
// cloneNode(false) - a shallow clone - copies the element itself and all its
// attributes (id, class, data-*), but NOT a single child. Even the text inside
// is a child node, so the copy comes out empty.
// The clone is detached: it has no parent until you insert it.
// Event listeners added with addEventListener are never copied, in either mode.
// Shallow cloning is handy when you want the same "shell" but fresh contents.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const sourceCardElement = document.getElementById("sourceCard");
  const shallowCopy = sourceCardElement.cloneNode(false);

  console.log("original children:", sourceCardElement.children.length);
  console.log("shallow copy children:", shallowCopy.children.length);
  console.log("shallow copy text:", JSON.stringify(shallowCopy.textContent));
  console.log("class was copied:", shallowCopy.className);
  console.log("isConnected before inserting:", shallowCopy.isConnected);

  shallowCopy.id = "shallowCard";
  shallowCopy.textContent = "Empty shell, filled by hand";
  document.getElementById("cardContainer").append(shallowCopy);

  console.log("after inserting, isConnected:", shallowCopy.isConnected);
}

// ---- OUTPUT ----
// Browser: a second card appears reading "Empty shell, filled by hand", with the
//          same card styling as the original.
// Console: original children: 2
//          shallow copy children: 0
//          shallow copy text: ""
//          class was copied: card
//          isConnected before inserting: false
//          after inserting, isConnected: true

// ---- ANSWER ----
// cloneNode(false) copies the element and its attributes only - no children, no text, no listeners.
