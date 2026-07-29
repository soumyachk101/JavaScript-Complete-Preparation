/* =============================================================
   10-DOM / 02-selecting-elements / Q02
   ============================================================= */

// ---- QUESTION ----
// What does `getElementById` return when no element with that id exists?

// ---- EXPLANATION ----
// If not found, it returns null - not undefined, not an empty object.
// Writing .textContent or .style on null throws a TypeError, and that
// script stops right there.
// So wherever an element might or might not exist, check first (with if or
// optional chaining `?.`).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const missingElement = document.getElementById("thereIsNoSuchId");
  console.log("Result:", missingElement);
  console.log("Type:", typeof missingElement);

  if (missingElement) {
    missingElement.textContent = "will never run";
  } else {
    console.log("Element doesn't exist - safely skipped.");
  }

  console.log("With optional chaining:", missingElement?.textContent);
}

// ---- OUTPUT ----
// Console: Result: null
//          Type: object
//          Element doesn't exist - safely skipped.
//          With optional chaining: undefined

// ---- ANSWER ----
// If not found, it gives null - check with if or `?.` before using it.
