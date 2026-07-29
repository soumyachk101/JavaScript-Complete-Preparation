/* =============================================================
   11-Events / 04-keyboard-events / Q02
   ============================================================= */

// ---- QUESTION ----
// What does "keyup" do, and in which order do keydown and keyup fire for a
// single key press?

// ---- EXPLANATION ----
// One press of one key is really two events: keydown when the key goes down,
// keyup when your finger comes off it. The order is always keydown first,
// then keyup, with the character insertion happening in between.
// The trap: people put "read the field value" logic in keydown and get the
// value from BEFORE the character was typed. keyup runs after the change,
// so it sees the new value.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("1. keydown for:", keyEvent.key);
  });

  searchInputField.addEventListener("keyup", function (keyEvent) {
    console.log("2. keyup for:", keyEvent.key);
  });

  // One real press = these two events, in this order.
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "b", code: "KeyB", bubbles: true, cancelable: true }));
  searchInputField.dispatchEvent(new KeyboardEvent("keyup", { key: "b", code: "KeyB", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; each key press logs two lines.
// Console: 1. keydown for: b
//          2. keyup for: b

// ---- ANSWER ----
// keydown fires first and keyup fires when the key is released, so keyup is
// the one that already sees the typed character.
