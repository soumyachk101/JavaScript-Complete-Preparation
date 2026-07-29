/* =============================================================
   11-Events / 04-keyboard-events / Q07
   ============================================================= */

// ---- QUESTION ----
// What are event.keyCode and event.which, and why are they deprecated?

// ---- EXPLANATION ----
// Old code checked numbers: 13 for Enter, 27 for Escape, 32 for Space.
// Those numbers were never truly standardised, they differed between
// browsers and between keydown and keypress, and they say nothing useful on
// non-US layouts.
// Both keyCode and which are deprecated. Read them if you must maintain old
// code, but write new checks against event.key or event.code.
// Note: a synthetic KeyboardEvent has keyCode 0 unless you pass it yourself.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("old style keyCode:", keyEvent.keyCode, "which:", keyEvent.which);
    console.log("modern style key:", keyEvent.key);
  });

  // keyCode is passed explicitly here; a real Enter press sets it to 13.
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", {
    key: "Enter",
    code: "Enter",
    keyCode: 13,
    which: 13,
    bubbles: true,
    cancelable: true
  }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the console shows both styles side by side.
// Console: old style keyCode: 13 which: 13
//          modern style key: Enter

// ---- ANSWER ----
// keyCode and which are deprecated numeric codes; compare event.key or
// event.code strings instead.
