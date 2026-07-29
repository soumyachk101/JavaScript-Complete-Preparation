/* =============================================================
   10-DOM / 04-styles-and-classes / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you take a class off an element, and what happens if it was never there?

// ---- EXPLANATION ----
// classList.remove("name") deletes that one class and leaves the others alone.
// Removing a class the element does not have is a harmless no-op - no error,
// no warning - so you never need to check with contains() first.
// You can remove several in one call by passing several names.
// Once the class is gone the element falls back to whatever CSS still matches.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const removeClassBoxElement = document.getElementById("removeClassBox");

  console.log("classes before:", removeClassBoxElement.className);

  removeClassBoxElement.classList.remove("highlight");
  console.log("after removing highlight:", removeClassBoxElement.className);

  removeClassBoxElement.classList.remove("does-not-exist");
  console.log("removing a missing class is fine:", removeClassBoxElement.className);

  removeClassBoxElement.classList.remove("card", "box");
  console.log("removing two at once:", JSON.stringify(removeClassBoxElement.className));
}

// ---- OUTPUT ----
// Browser: the box loses its yellow highlight, then its card look, then its border.
// Console: classes before: box card highlight
//          after removing highlight: box card
//          removing a missing class is fine: box card
//          removing two at once: ""

// ---- ANSWER ----
// classList.remove("name") drops a class, accepts several names, and quietly ignores ones that are not there.
