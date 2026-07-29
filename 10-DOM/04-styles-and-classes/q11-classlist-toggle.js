/* =============================================================
   10-DOM / 04-styles-and-classes / Q11
   ============================================================= */

// ---- QUESTION ----
// How does classList.toggle work, and what does it return?

// ---- EXPLANATION ----
// toggle("name") removes the class if it is there and adds it if it is not.
// It saves you the whole "if contains then remove else add" dance.
// It RETURNS a boolean: true means the class is present after the call, false
// means it was removed. That return value is perfect for keeping a variable
// or a button label in sync with the visual state.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const toggleBoxElement = document.getElementById("toggleBox");

  console.log("classes at the start:", toggleBoxElement.className);

  const isOnAfterFirst = toggleBoxElement.classList.toggle("highlight");
  console.log("first toggle -> present?", isOnAfterFirst, "|", toggleBoxElement.className);

  const isOnAfterSecond = toggleBoxElement.classList.toggle("highlight");
  console.log("second toggle -> present?", isOnAfterSecond, "|", toggleBoxElement.className);

  const isOnAfterThird = toggleBoxElement.classList.toggle("highlight");
  console.log("third toggle -> present?", isOnAfterThird, "|", toggleBoxElement.className);
}

// ---- OUTPUT ----
// Browser: the box ends up highlighted (three flips from off is on).
// Console: classes at the start: box
//          first toggle -> present? true | box highlight
//          second toggle -> present? false | box
//          third toggle -> present? true | box highlight

// ---- ANSWER ----
// toggle("name") flips a class on or off and returns true if the class is present afterwards.
