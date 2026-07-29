/* =============================================================
   11-Events / 04-keyboard-events / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you block every non digit key in a number only input field?

// ---- EXPLANATION ----
// Cancel the keydown for anything that is not a digit - but only after you
// have let the editing keys through.
// Beginners block everything except 0-9 and then Backspace, Tab, the arrows
// and Ctrl+V all stop working, which makes the field unusable.
// The rule of thumb: allow it when a modifier is held, when the key name is
// longer than one character (those are the named keys), or when the single
// character is a digit. Block the rest.
// Always re-validate on the server; a blocked key is not real validation.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const digitsOnlyField = document.getElementById("digitsOnlyField");

  digitsOnlyField.addEventListener("keydown", function (keyEvent) {
    const isEditingKey = keyEvent.key.length > 1;
    const modifierHeld = keyEvent.ctrlKey || keyEvent.metaKey;
    const isDigit = keyEvent.key >= "0" && keyEvent.key <= "9" && keyEvent.key.length === 1;

    if (isEditingKey || modifierHeld || isDigit) {
      console.log("allowed:", keyEvent.key);
      return;
    }
    keyEvent.preventDefault();
    console.log("blocked:", keyEvent.key);
  });

  const keysToTry = [
    { key: "5", code: "Digit5" },
    { key: "x", code: "KeyX" },
    { key: "Backspace", code: "Backspace" },
    { key: ".", code: "Period" }
  ];

  keysToTry.forEach(function (keyDescription) {
    digitsOnlyField.dispatchEvent(new KeyboardEvent("keydown", {
      key: keyDescription.key,
      code: keyDescription.code,
      bubbles: true,
      cancelable: true
    }));
  });
}

// ---- OUTPUT ----
// Browser: the digits only field accepts numbers, Backspace and arrows, and
//          silently ignores letters and dots.
// Console: allowed: 5
//          blocked: x
//          allowed: Backspace
//          blocked: .

// ---- ANSWER ----
// preventDefault() the keydown for single character keys that are not digits,
// while letting named keys and modifier combinations through.
