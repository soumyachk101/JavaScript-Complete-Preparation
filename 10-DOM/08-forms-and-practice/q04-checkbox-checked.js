/* =============================================================
   10-DOM / 08-forms-and-practice / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you read and react to a checkbox being ticked?

// ---- EXPLANATION ----
// A checkbox does not report its state through `.value` — `.value` is the
// fixed string that would be submitted. The live state is the boolean
// `.checked`.
// Listen for the "change" event, not "click", so keyboard users count too.
// Setting `.checked = true` from code ticks the box but does NOT fire
// "change", so dispatch the event yourself if a handler must run.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const termsCheckboxElement = document.getElementById("termsCheckbox");
  const submitButtonElement = document.getElementById("submitButton");

  console.log("value (fixed):", termsCheckboxElement.value);
  console.log("checked (live):", termsCheckboxElement.checked);

  termsCheckboxElement.addEventListener("change", function (changeEvent) {
    const isAccepted = changeEvent.target.checked;
    submitButtonElement.disabled = !isAccepted;
    console.log("terms accepted?", isAccepted);
  });

  termsCheckboxElement.checked = true;
  termsCheckboxElement.dispatchEvent(new Event("change"));
}

// ---- OUTPUT ----
// Browser: the terms box gets ticked and the Submit button becomes enabled.
// Console: value (fixed): yes
//          checked (live): false
//          terms accepted? true

// ---- ANSWER ----
// `.checked` is the boolean state; `.value` is only the string that gets submitted.
