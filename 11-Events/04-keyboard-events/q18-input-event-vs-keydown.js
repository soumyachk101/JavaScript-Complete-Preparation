/* =============================================================
   11-Events / 04-keyboard-events / Q18
   ============================================================= */

// ---- QUESTION ----
// Why should you read a text field's value in the "input" event instead of
// in "keydown"?

// ---- EXPLANATION ----
// keydown runs BEFORE the character is inserted, so inputField.value inside a
// keydown handler is still the old text - always one character behind.
// The input event fires after the value has actually changed, and it also
// catches paste, drag and drop, autofill and speech input, none of which
// involve a key at all.
// Rule: keydown for "which key was pressed", input for "what does the field
// say now".
// Note: dispatching a synthetic key event does not change the value, so this
// demo sets the value by hand before firing the input event.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const noteInput = document.getElementById("noteInput");
  noteInput.value = "cat";

  noteInput.addEventListener("keydown", function (keyEvent) {
    console.log("keydown for", keyEvent.key, "-> value is still:", noteInput.value);
  });

  noteInput.addEventListener("input", function (inputEvent) {
    console.log("input event -> value is now:", inputEvent.target.value);
  });

  // The real browser sequence for typing the letter s at the end of "cat":
  noteInput.dispatchEvent(new KeyboardEvent("keydown", { key: "s", code: "KeyS", bubbles: true, cancelable: true }));
  noteInput.value = "cats";
  noteInput.dispatchEvent(new Event("input", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the note field shows "cats".
// Console: keydown for s -> value is still: cat
//          input event -> value is now: cats

// ---- ANSWER ----
// keydown sees the value before the change; the input event sees it after,
// so read field values in the input event.
