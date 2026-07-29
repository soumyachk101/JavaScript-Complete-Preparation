/* =============================================================
   11-Events / 04-keyboard-events / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you react to a key being pressed down on a text field with the
// "keydown" event?

// ---- EXPLANATION ----
// "keydown" fires the moment a key goes down, before the browser has done
// anything with that key. The handler receives a KeyboardEvent that carries
// everything you need: which key it was, which modifiers were held, and
// whether the key is repeating.
// keydown fires for EVERY key, including Escape, Tab and the arrows, which
// is exactly why it is the event you reach for first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("keydown fired, key was:", keyEvent.key);
    console.log("event type:", keyEvent.type);
  });

  console.log("Listener attached. Now type in the search field.");

  // A real key press cannot happen in a headless run, so fire a synthetic one.
  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "a", code: "KeyA", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; typing in the search field logs lines.
// Console: Listener attached. Now type in the search field.
//          keydown fired, key was: a
//          event type: keydown

// ---- ANSWER ----
// element.addEventListener("keydown", handler) runs handler as soon as a key
// goes down, and the KeyboardEvent tells you which key it was.
