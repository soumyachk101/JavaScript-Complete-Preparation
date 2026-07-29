/* =============================================================
   11-Events / 04-keyboard-events / Q06
   ============================================================= */

// ---- QUESTION ----
// When Shift is held or the keyboard layout changes, which of event.key and
// event.code changes, and which one should you use?

// ---- EXPLANATION ----
// The physical key next to Caps Lock is code "KeyA" on every keyboard. On a
// US layout it makes "a", with Shift it makes "A", and on a French AZERTY
// layout the very same physical key makes "q".
// So event.key follows the layout and the modifiers, event.code does not.
// Use key when you care about the character the user meant to type, and
// code when you care about the position, such as WASD movement in a game.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("code:", keyEvent.code, "-> key:", JSON.stringify(keyEvent.key), "shiftKey:", keyEvent.shiftKey);
  });

  // Same physical key, three different produced characters.
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "a", code: "KeyA", bubbles: true, cancelable: true }));
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "A", code: "KeyA", shiftKey: true, bubbles: true, cancelable: true }));
  // What the same physical key sends on a French AZERTY layout:
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "q", code: "KeyA", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the console shows one code with three keys.
// Console: code: KeyA -> key: "a" shiftKey: false
//          code: KeyA -> key: "A" shiftKey: true
//          code: KeyA -> key: "q" shiftKey: false

// ---- ANSWER ----
// event.key changes with Shift and with the layout; event.code stays fixed to
// the physical key, so pick key for characters and code for positions.
