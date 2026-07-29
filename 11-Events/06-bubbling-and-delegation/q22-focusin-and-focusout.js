/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q22
   ============================================================= */

// ---- QUESTION ----
// Which events replace focus and blur when you need delegation?

// ---- EXPLANATION ----
// focusin and focusout do exactly what focus and blur do, except they bubble.
// The browser fires them alongside the non-bubbling pair, so a single listener
// on a form can watch every field entering and leaving.
// focusin fires just BEFORE the element gets focus, focusout just before it
// loses it, and relatedTarget tells you where the focus is going.
// The trap is spelling them focusIn or focusOut - the names are all lowercase.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const formBox = document.getElementById("formBox");
  const nameInput = document.getElementById("nameInput");
  const cityInput = document.getElementById("cityInput");

  formBox.addEventListener("focusin", function (focusEvent) {
    console.log("entered field:", focusEvent.target.id, "bubbles:", focusEvent.bubbles);
  });

  formBox.addEventListener("focusout", function (focusEvent) {
    console.log("left field:", focusEvent.target.id);
  });

  nameInput.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
  nameInput.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
  cityInput.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: tabbing between the two inputs logs the same enter and leave lines.
// Console: entered field: nameInput bubbles: true
//          left field: nameInput
//          entered field: cityInput bubbles: true

// ---- ANSWER ----
// Use focusin and focusout for delegated focus handling; they are the bubbling twins
// of focus and blur.
