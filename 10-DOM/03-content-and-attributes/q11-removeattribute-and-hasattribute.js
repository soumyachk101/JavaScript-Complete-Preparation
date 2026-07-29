/* =============================================================
   10-DOM / 03-content-and-attributes / Q11
   ============================================================= */

// ---- QUESTION ----
// How do `removeAttribute` and `hasAttribute` work?

// ---- EXPLANATION ----
// hasAttribute("disabled") -> true/false, true even if the value is empty.
// removeAttribute("disabled") -> removes the attribute entirely.
// This is essential for boolean attributes (disabled, checked, required):
// setAttribute("disabled", "false") still leaves it disabled!
// To turn it off, you need removeAttribute (or set the property = false).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const submitButtonElement = document.getElementById("submitButton");

  submitButtonElement.setAttribute("disabled", "");
  console.log("does disabled exist?", submitButtonElement.hasAttribute("disabled"));
  console.log("is the button really disabled?", submitButtonElement.disabled);

  submitButtonElement.setAttribute("disabled", "false");
  console.log('still disabled after setting "false"?', submitButtonElement.disabled);

  submitButtonElement.removeAttribute("disabled");
  console.log("disabled after removing?", submitButtonElement.disabled);
}

// ---- OUTPUT ----
// Browser: the Submit button first turns gray (disabled), then works again at the end.
// Console: does disabled exist? true
//          is the button really disabled? true
//          still disabled after setting "false"? true
//          disabled after removing? false

// ---- ANSWER ----
// hasAttribute checks, removeAttribute removes; a boolean attribute isn't turned off by writing "false".
