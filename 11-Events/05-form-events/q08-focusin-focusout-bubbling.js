/* =============================================================
   11-Events / 05-form-events / Q08
   ============================================================= */

// ---- QUESTION ----
// Why does a "focus" listener on a wrapper never fire, while "focusin" does?

// ---- EXPLANATION ----
// "focus" and "blur" do not bubble. They fire on the field itself and stop
// there, so a listener on a parent element never hears them.
// "focusin" and "focusout" are the bubbling twins of the same moments, so a
// listener on any ancestor does hear them.
// The trap: people put a focus listener on a wrapper div, see nothing in
// the console, and conclude that focus events are broken.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const fieldWrapper = document.getElementById("fieldWrapper");
  const wrappedInput = document.getElementById("wrappedInput");

  fieldWrapper.addEventListener("focus", function () {
    console.log("wrapper heard focus (this never runs)");
  });

  fieldWrapper.addEventListener("focusin", function (focusInEvent) {
    console.log("wrapper heard focusin from:", focusInEvent.target.id);
  });

  fieldWrapper.addEventListener("focusout", function (focusOutEvent) {
    console.log("wrapper heard focusout from:", focusOutEvent.target.id);
  });

  wrappedInput.focus();
  wrappedInput.blur();
}

// ---- OUTPUT ----
// Browser: the wrapped input flashes its focus outline.
// Console: wrapper heard focusin from: wrappedInput
//          wrapper heard focusout from: wrappedInput

// ---- ANSWER ----
// focus and blur do not bubble; use focusin and focusout when you need to
// listen from a parent element.
