/* =============================================================
   11-Events / 04-keyboard-events / Q03
   ============================================================= */

// ---- QUESTION ----
// What was the "keypress" event and why should you never use it in new code?

// ---- EXPLANATION ----
// keypress only fired for keys that produced a character, so Escape, Tab,
// Backspace and the arrow keys were silently skipped. Its keyCode number
// also meant something different than the keyCode on keydown, which caused
// endless confusion.
// It is deprecated and removed from the spec: browsers keep it alive only
// for old pages. Use keydown for "which key", and the "input" event for
// "what is the text now".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("keydown sees:", keyEvent.key);
  });

  searchInputField.addEventListener("keypress", function (keyEvent) {
    console.log("keypress sees:", keyEvent.key, "(deprecated event)");
  });

  // A character key: in a real browser this pair really happens.
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "c", code: "KeyC", bubbles: true, cancelable: true }));
  searchInputField.dispatchEvent(new KeyboardEvent("keypress", { key: "c", code: "KeyC", bubbles: true, cancelable: true }));

  // Escape produces no character, so a real browser fires ONLY the keydown.
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the console shows the missing keypress.
// Console: keydown sees: c
//          keypress sees: c (deprecated event)
//          keydown sees: Escape

// ---- ANSWER ----
// keypress is deprecated because it ignored non-character keys and reported
// confusing codes; use keydown plus the input event instead.
