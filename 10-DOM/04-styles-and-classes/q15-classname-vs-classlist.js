/* =============================================================
   10-DOM / 04-styles-and-classes / Q15
   ============================================================= */

// ---- QUESTION ----
// What is the difference between element.className and element.classList?

// ---- EXPLANATION ----
// className is one plain STRING - the whole class attribute. Assigning to it
// throws away every class the element had and installs your string instead.
// classList is a DOMTokenList - a live, array-like object with add, remove,
// toggle, contains and replace, which change one token at a time.
// className is fine for reading or for deliberately resetting all classes;
// for anything else classList is safer, because it cannot clobber a neighbour.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const classNameBoxElement = document.getElementById("classNameBox");

  console.log("className is a", typeof classNameBoxElement.className, "->", classNameBoxElement.className);
  console.log("classList is a", classNameBoxElement.classList.constructor.name);
  console.log("classList as an array:", Array.from(classNameBoxElement.classList));

  classNameBoxElement.className = "card";
  console.log("after className = 'card':", classNameBoxElement.className);

  classNameBoxElement.classList.add("highlight");
  console.log("classList.add only appends:", classNameBoxElement.className);
}

// ---- OUTPUT ----
// Browser: the box loses its border (the "box" class is gone) but keeps the card look and regains the highlight.
// Console: className is a string -> box card highlight
//          classList is a DOMTokenList
//          classList as an array: [ 'box', 'card', 'highlight' ]
//          after className = 'card': card
//          classList.add only appends: card highlight

// ---- ANSWER ----
// className is the whole class attribute as a string and overwrites everything; classList edits one class at a time.
