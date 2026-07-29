/* =============================================================
   11-Events / 04-keyboard-events / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you run some code only when the user presses Enter in a text field?

// ---- EXPLANATION ----
// Listen for keydown and compare event.key with the exact string "Enter".
// That one check covers the main Enter key and the numpad Enter, because
// both produce the same key value.
// The trap: dispatching a synthetic KeyboardEvent does NOT type anything into
// the field, so the demo sets commandInput.value first. In a real browser the
// user's typing has already filled the value by the time Enter is pressed.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const commandInput = document.getElementById("commandInput");

  commandInput.addEventListener("keydown", function (keyEvent) {
    if (keyEvent.key === "Enter") {
      console.log("Enter pressed, submitting:", commandInput.value);
      commandInput.value = "";
    } else {
      console.log("Not Enter, ignoring:", keyEvent.key);
    }
  });

  // A synthetic key event never changes value, so set the text ourselves.
  commandInput.value = "deploy the site";

  commandInput.dispatchEvent(new KeyboardEvent("keydown", { key: "x", code: "KeyX", bubbles: true, cancelable: true }));
  commandInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the command field is emptied once Enter is handled.
// Console: Not Enter, ignoring: x
//          Enter pressed, submitting: deploy the site

// ---- ANSWER ----
// Check `keyEvent.key === "Enter"` inside a keydown listener to act on Enter.
