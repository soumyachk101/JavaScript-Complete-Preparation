/* =============================================================
   11-Events / 04-keyboard-events / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you tell whether Ctrl or Shift was held down during a key event?

// ---- EXPLANATION ----
// Every keyboard event carries boolean modifier flags: event.ctrlKey and
// event.shiftKey are true while those keys are held.
// They describe the state DURING the event, so you read them on the same
// event as the real key - you never track "is Ctrl down" yourself.
// The trap: Shift also changes event.key, so a Shift plus "a" arrives as key
// "A" with shiftKey true. Lowercase the key before comparing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    if (keyEvent.key === "Control" || keyEvent.key === "Shift") {
      return;
    }
    console.log("key:", keyEvent.key, "ctrlKey:", keyEvent.ctrlKey, "shiftKey:", keyEvent.shiftKey);
    if (keyEvent.ctrlKey && keyEvent.shiftKey && keyEvent.key.toLowerCase() === "p") {
      console.log("Ctrl + Shift + P -> open the command palette.");
    }
  });

  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "p", code: "KeyP", bubbles: true, cancelable: true }));
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "p", code: "KeyP", ctrlKey: true, bubbles: true, cancelable: true }));
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "P", code: "KeyP", ctrlKey: true, shiftKey: true, bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the modifier state is logged per key.
// Console: key: p ctrlKey: false shiftKey: false
//          key: p ctrlKey: true shiftKey: false
//          key: P ctrlKey: true shiftKey: true
//          Ctrl + Shift + P -> open the command palette.

// ---- ANSWER ----
// event.ctrlKey and event.shiftKey are booleans on the key event itself that
// tell you which modifiers were held.
