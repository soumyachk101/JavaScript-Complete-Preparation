/* =============================================================
   11-Events / 04-keyboard-events / Q15
   ============================================================= */

// ---- QUESTION ----
// What is event.repeat, and why does it matter when a key is held down?

// ---- EXPLANATION ----
// Holding a key down makes the operating system auto repeat it, so keydown
// fires again and again while keyup fires only once at the very end.
// Every repeated keydown has event.repeat set to true; only the first one has
// it false.
// This matters for actions that must happen once per press, such as jumping
// in a game or toggling a panel. Guard those with `if (keyEvent.repeat)
// return;`, and leave repeat alone for actions that should repeat, like
// moving a cursor.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  let jumpCount = 0;

  document.addEventListener("keydown", function (keyEvent) {
    if (keyEvent.code !== "Space") {
      return;
    }
    if (keyEvent.repeat) {
      console.log("auto repeat ignored, repeat:", keyEvent.repeat);
      return;
    }
    jumpCount = jumpCount + 1;
    console.log("jump number", jumpCount);
  });

  // Holding the space bar: one first press, then two auto repeats.
  document.dispatchEvent(new KeyboardEvent("keydown", { key: " ", code: "Space", bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: " ", code: "Space", repeat: true, bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: " ", code: "Space", repeat: true, bubbles: true, cancelable: true }));

  console.log("total jumps:", jumpCount);
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; holding space still counts as one jump.
// Console: jump number 1
//          auto repeat ignored, repeat: true
//          auto repeat ignored, repeat: true
//          total jumps: 1

// ---- ANSWER ----
// event.repeat is true on every auto repeated keydown, so return early on it
// when an action must run once per physical press.
