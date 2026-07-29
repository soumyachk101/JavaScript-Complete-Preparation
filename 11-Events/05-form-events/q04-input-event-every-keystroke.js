/* =============================================================
   11-Events / 05-form-events / Q04
   ============================================================= */

// ---- QUESTION ----
// What does the "input" event do and how often does it fire?

// ---- EXPLANATION ----
// The "input" event fires every single time the value of a field changes:
// each keystroke, each paste, each delete, even a drag-and-drop of text.
// It fires AFTER the value has been updated, so inputEvent.target.value
// already contains the new text when your handler runs.
// The trap is doing expensive work here, such as a network call per letter.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("input", function (inputEvent) {
    console.log("input fired, value is now:", inputEvent.target.value);
  });

  // Simulate three keystrokes: set the value, then dispatch the event.
  searchInputField.value = "c";
  searchInputField.dispatchEvent(new Event("input", { bubbles: true }));

  searchInputField.value = "ca";
  searchInputField.dispatchEvent(new Event("input", { bubbles: true }));

  searchInputField.value = "cat";
  searchInputField.dispatchEvent(new Event("input", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the search field ends up showing "cat".
// Console: input fired, value is now: c
//          input fired, value is now: ca
//          input fired, value is now: cat

// ---- ANSWER ----
// "input" fires on every change to the value, immediately after the value
// has already been updated.
