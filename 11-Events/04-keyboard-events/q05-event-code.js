/* =============================================================
   11-Events / 04-keyboard-events / Q05
   ============================================================= */

// ---- QUESTION ----
// What does event.code report, and how is it different from event.key?

// ---- EXPLANATION ----
// event.code is the PHYSICAL key position on the keyboard, named as if the
// keyboard were a standard US QWERTY one: "KeyA", "Digit1", "Space",
// "ArrowUp", "ShiftLeft", "ShiftRight".
// It never changes with the character produced, so it can tell the left
// Shift from the right Shift, and the number row 1 from the numpad 1
// ("Digit1" versus "Numpad1"), which event.key cannot do.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("key:", JSON.stringify(keyEvent.key), "code:", keyEvent.code);
  });

  const keysToDemonstrate = [
    { key: "1", code: "Digit1" },
    { key: "1", code: "Numpad1" },
    { key: "Shift", code: "ShiftLeft" },
    { key: "Shift", code: "ShiftRight" }
  ];

  keysToDemonstrate.forEach(function (keyDescription) {
    searchInputField.dispatchEvent(new KeyboardEvent("keydown", {
      key: keyDescription.key,
      code: keyDescription.code,
      bubbles: true,
      cancelable: true
    }));
  });
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the console shows the same key with
//          different physical codes.
// Console: key: "1" code: Digit1
//          key: "1" code: Numpad1
//          key: "Shift" code: ShiftLeft
//          key: "Shift" code: ShiftRight

// ---- ANSWER ----
// event.code names the physical key position and stays the same no matter
// which character that key produces.
