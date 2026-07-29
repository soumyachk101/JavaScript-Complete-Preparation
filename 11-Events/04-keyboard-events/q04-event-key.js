/* =============================================================
   11-Events / 04-keyboard-events / Q04
   ============================================================= */

// ---- QUESTION ----
// What exactly does event.key give you on a keyboard event?

// ---- EXPLANATION ----
// event.key is the VALUE the key produced. For a character key it is the
// character itself: "a", "A", "7", "?" and " " for the space bar.
// For a key with no character it is a descriptive name instead: "Enter",
// "Escape", "ArrowUp", "Backspace", "Shift", "Tab".
// The trap: key is case sensitive. Holding Shift gives you "A", not "a", so
// compare with toLowerCase() when case should not matter.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    console.log("key value:", JSON.stringify(keyEvent.key), "length:", keyEvent.key.length);
  });

  const keysToDemonstrate = [
    { key: "a", code: "KeyA" },
    { key: "A", code: "KeyA" },
    { key: " ", code: "Space" },
    { key: "Enter", code: "Enter" },
    { key: "ArrowLeft", code: "ArrowLeft" }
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
// Browser: nothing visibly changes; each key logs its own value.
// Console: key value: "a" length: 1
//          key value: "A" length: 1
//          key value: " " length: 1
//          key value: "Enter" length: 5
//          key value: "ArrowLeft" length: 9

// ---- ANSWER ----
// event.key is the character the key produced, or a named string like
// "Enter" for keys that produce no character.
