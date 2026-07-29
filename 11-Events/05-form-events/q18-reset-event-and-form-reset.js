/* =============================================================
   11-Events / 05-form-events / Q18
   ============================================================= */

// ---- QUESTION ----
// When does the "reset" event fire and what are the field values at that
// moment?

// ---- EXPLANATION ----
// form.reset() puts every control back to the value written in the HTML,
// not to an empty string, and it fires a cancelable "reset" event first.
// The event fires BEFORE the fields are cleared, so inside the handler you
// still see the old values. That is exactly why it is cancelable: you can
// preventDefault() and keep the user's work.
// Read the cleared values after reset() returns, or in a later task.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const resetDemoForm = document.getElementById("resetDemoForm");
  const resetNameInput = document.getElementById("resetNameInput");

  resetDemoForm.addEventListener("reset", function (resetEvent) {
    console.log("reset event fired, cancelable:", resetEvent.cancelable);
    console.log("value during the event:", resetNameInput.value);
  });

  resetNameInput.value = "typed by the user";
  console.log("value before reset:", resetNameInput.value);

  resetDemoForm.reset();
  console.log("value after reset:", resetNameInput.value);
}

// ---- OUTPUT ----
// Browser: the field snaps back to its HTML default "guest".
// Console: value before reset: typed by the user
//          reset event fired, cancelable: true
//          value during the event: typed by the user
//          value after reset: guest

// ---- ANSWER ----
// form.reset() fires a cancelable "reset" event before restoring the HTML
// default values, so the handler still sees the old input.
