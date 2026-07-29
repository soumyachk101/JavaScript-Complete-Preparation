/* =============================================================
   10-DOM / 04-styles-and-classes / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you check whether an element currently has a given class?

// ---- EXPLANATION ----
// classList.contains("name") returns a plain true or false.
// It matches whole class names only, so contains("high") is false even when the
// element has "highlight" - which is exactly why you should not test classes by
// searching inside the className string.
// Class names are case sensitive: "Highlight" and "highlight" are different.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const containsBoxElement = document.getElementById("containsBox");

  console.log("classes:", containsBoxElement.className);
  console.log("contains highlight?", containsBoxElement.classList.contains("highlight"));
  console.log("contains hidden?", containsBoxElement.classList.contains("hidden"));
  console.log("contains a partial name 'high'?", containsBoxElement.classList.contains("high"));
  console.log("but a naive string search says:", containsBoxElement.className.includes("high"));
  console.log("case matters, 'Highlight'?", containsBoxElement.classList.contains("Highlight"));

  if (containsBoxElement.classList.contains("highlight")) {
    containsBoxElement.textContent = "Yes, I am highlighted right now.";
  }
}

// ---- OUTPUT ----
// Browser: the highlighted box's text changes to "Yes, I am highlighted right now."
// Console: classes: box highlight
//          contains highlight? true
//          contains hidden? false
//          contains a partial name 'high'? false
//          but a naive string search says: true
//          case matters, 'Highlight'? false

// ---- ANSWER ----
// classList.contains("name") is an exact, case-sensitive true/false test - never use className.includes for this.
