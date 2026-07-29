/* =============================================================
   11-Events / 04-keyboard-events / Q13
   ============================================================= */

// ---- QUESTION ----
// What does event.altKey tell you, and what should you watch out for when
// building Alt based shortcuts?

// ---- EXPLANATION ----
// event.altKey is true while Alt on Windows and Linux, or Option on macOS,
// is held down. It reads exactly like ctrlKey and shiftKey.
// The trap is that Option on a Mac is a character modifier: Option plus n
// produces a dead key, and event.key becomes a completely different string.
// So Alt shortcuts are much safer keyed off event.code, which does not move
// when the produced character changes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  document.addEventListener("keydown", function (keyEvent) {
    if (!keyEvent.altKey) {
      console.log("no Alt held for key:", keyEvent.key);
      return;
    }
    console.log("Alt held, key:", JSON.stringify(keyEvent.key), "code:", keyEvent.code);
    if (keyEvent.code === "KeyN") {
      console.log("Alt + N -> create a new note.");
    }
  });

  document.dispatchEvent(new KeyboardEvent("keydown", { key: "n", code: "KeyN", bubbles: true, cancelable: true }));
  // On macOS the same physical key with Option held reports a different key value.
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Dead", code: "KeyN", altKey: true, bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the console shows Alt shifting key but
//          not code.
// Console: no Alt held for key: n
//          Alt held, key: "Dead" code: KeyN
//          Alt + N -> create a new note.

// ---- ANSWER ----
// event.altKey is true while Alt or Option is held; match such shortcuts on
// event.code because Option changes the character in event.key.
