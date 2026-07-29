/* =============================================================
   11-Events / 05-form-events / Q02
   ============================================================= */

// ---- QUESTION ----
// Why should the submit listener sit on the form instead of on the button?

// ---- EXPLANATION ----
// The "submit" event fires on the FORM, never on the button. A click
// listener on the button only catches one way of submitting: the mouse.
// Pressing Enter inside a text field also submits the form and produces no
// click at all, so a button-only handler silently misses it.
// Put the listener on the form and every submission route goes through it.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoForm = document.getElementById("demoForm");
  const demoSubmitButton = document.getElementById("demoSubmitButton");

  demoForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    console.log("form submit handler ran");
  });

  demoSubmitButton.addEventListener("click", function (clickEvent) {
    console.log("button click handler ran, target:", clickEvent.target.id);
  });

  // Clicking a submit button first fires click, then submit on the form.
  demoSubmitButton.click();

  // Pressing Enter in a field submits too, and produces no click at all.
  demoForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing moves; both handlers only log.
// Console: button click handler ran, target: demoSubmitButton
//          form submit handler ran
//          form submit handler ran

// ---- ANSWER ----
// "submit" belongs to the form. A click listener on the button misses
// Enter-key submissions, so always listen on the form element.
