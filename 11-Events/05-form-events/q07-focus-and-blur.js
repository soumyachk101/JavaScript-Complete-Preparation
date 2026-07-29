/* =============================================================
   11-Events / 05-form-events / Q07
   ============================================================= */

// ---- QUESTION ----
// What do the "focus" and "blur" events tell you about a field?

// ---- EXPLANATION ----
// "focus" fires when a field becomes the active element, by click, by Tab
// or by calling element.focus() in code. "blur" fires when it loses that
// focus again.
// They are the natural pair for highlighting the active field or for
// validating a field the moment the user walks away from it.
// Note that a blurred field also loses the browser text cursor, so do not
// try to read a selection range after blur.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const focusNameInput = document.getElementById("focusNameInput");

  focusNameInput.addEventListener("focus", function (focusEvent) {
    console.log("focus on:", focusEvent.target.id);
  });

  focusNameInput.addEventListener("blur", function (blurEvent) {
    console.log("blur off:", blurEvent.target.id);
  });

  // focus() and blur() really move the browser focus, so the events fire.
  focusNameInput.focus();
  focusNameInput.blur();
}

// ---- OUTPUT ----
// Browser: the field gains and instantly loses its focus outline.
// Console: focus on: focusNameInput
//          blur off: focusNameInput

// ---- ANSWER ----
// "focus" fires when a field becomes active and "blur" fires when it stops
// being active.
