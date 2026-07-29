/* =============================================================
   10-DOM / 04-styles-and-classes / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you add a CSS class to an element with classList.add?

// ---- EXPLANATION ----
// classList is a live list of the element's classes, and add() puts one more
// on the end. The styling itself stays in the stylesheet, which is exactly
// where a designer expects to find it.
// add() is safe to call twice - a class already present is not duplicated,
// and no error is thrown.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const addClassBoxElement = document.getElementById("addClassBox");

  console.log("classes before:", addClassBoxElement.className);

  addClassBoxElement.classList.add("highlight");
  console.log("classes after add:", addClassBoxElement.className);

  addClassBoxElement.classList.add("highlight");
  console.log("adding it again does not duplicate:", addClassBoxElement.className);
  console.log("how many classes:", addClassBoxElement.classList.length);

  const computedStyles = window.getComputedStyle(addClassBoxElement);
  console.log("the class really styled it:", computedStyles.backgroundColor);
}

// ---- OUTPUT ----
// Browser: the box turns yellow with bold text, because .highlight says so.
// Console: classes before: box
//          classes after add: box highlight
//          adding it again does not duplicate: box highlight
//          how many classes: 2
//          the class really styled it: rgb(255, 255, 0)

// ---- ANSWER ----
// classList.add("name") appends a class, never duplicates it, and leaves the styling in your CSS.
