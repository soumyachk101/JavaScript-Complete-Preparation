/* =============================================================
   11-Events / 04-keyboard-events / Q19
   ============================================================= */

// ---- QUESTION ----
// What is the difference between listening for keyboard events on document
// and listening on one focused input?

// ---- EXPLANATION ----
// A keyboard event starts at the focused element and then bubbles up to
// document, so a document listener hears every key from anywhere on the page
// while an input listener only hears keys typed into that input.
// Use document for global shortcuts and an input for field specific rules.
// The trap: a global shortcut like the single key "n" also fires while the
// user is typing a note. Check keyEvent.target and bail out when the key
// landed in a form field.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const noteInput = document.getElementById("noteInput");

  document.addEventListener("keydown", function (keyEvent) {
    const typedIntoField = keyEvent.target.tagName === "INPUT";
    console.log("document heard:", keyEvent.key, "target:", keyEvent.target.tagName, "typing:", typedIntoField);
    if (!typedIntoField && keyEvent.key === "n") {
      console.log("global shortcut n -> new note");
    }
  });

  noteInput.addEventListener("keydown", function (keyEvent) {
    console.log("input heard:", keyEvent.key);
  });

  // Typed inside the field: the input listener runs, then it bubbles to document.
  noteInput.dispatchEvent(new KeyboardEvent("keydown", { key: "n", code: "KeyN", bubbles: true, cancelable: true }));

  // Pressed with nothing focused: only the document listener runs.
  document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "n", code: "KeyN", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the shortcut stays quiet while you type.
// Console: input heard: n
//          document heard: n target: INPUT typing: true
//          document heard: n target: BODY typing: false
//          global shortcut n -> new note

// ---- ANSWER ----
// Key events bubble to document, so a document listener catches everything;
// check event.target to keep global shortcuts out of text fields.
