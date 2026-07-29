/* =============================================================
   11-Events / 04-keyboard-events / Q16
   ============================================================= */

// ---- QUESTION ----
// How does calling preventDefault() inside keydown stop a character from
// appearing in the input?

// ---- EXPLANATION ----
// Inserting the typed character is the DEFAULT ACTION of a keydown event.
// Cancel that event and the browser skips the insertion, so no input event
// fires and the value never changes.
// keyup is far too late - the character is already in by then, which is the
// classic mistake.
// A synthetic KeyboardEvent never inserts text in the first place, so this
// demo reads event.defaultPrevented to prove the cancellation happened.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const noteInput = document.getElementById("noteInput");

  noteInput.addEventListener("keydown", function (keyEvent) {
    if (keyEvent.key === "z") {
      keyEvent.preventDefault();
      console.log("blocked the letter z");
    }
  });

  const blockedKeyEvent = new KeyboardEvent("keydown", { key: "z", code: "KeyZ", bubbles: true, cancelable: true });
  noteInput.dispatchEvent(blockedKeyEvent);
  console.log("z defaultPrevented:", blockedKeyEvent.defaultPrevented, "-> no character inserted");

  const allowedKeyEvent = new KeyboardEvent("keydown", { key: "y", code: "KeyY", bubbles: true, cancelable: true });
  noteInput.dispatchEvent(allowedKeyEvent);
  console.log("y defaultPrevented:", allowedKeyEvent.defaultPrevented, "-> character inserted normally");
}

// ---- OUTPUT ----
// Browser: typing z into the note field does nothing; every other letter works.
// Console: blocked the letter z
//          z defaultPrevented: true -> no character inserted
//          y defaultPrevented: false -> character inserted normally

// ---- ANSWER ----
// preventDefault() on keydown cancels the character insertion, so the key
// never reaches the field.
