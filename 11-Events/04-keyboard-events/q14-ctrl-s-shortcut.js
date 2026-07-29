/* =============================================================
   11-Events / 04-keyboard-events / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you build a Ctrl+S shortcut that saves your document instead of
// opening the browser's Save Page dialog?

// ---- EXPLANATION ----
// Listen on document for keydown, check the modifier and the key together,
// then call keyEvent.preventDefault() to cancel the browser's own action.
// Without preventDefault the Save Page dialog still appears on top of your
// save, which looks broken.
// preventDefault only works if the event is cancelable, and it must be
// called synchronously inside the handler - not later inside a promise.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const statusBox = document.getElementById("statusBox");

  document.addEventListener("keydown", function (keyEvent) {
    const saveModifierHeld = keyEvent.ctrlKey || keyEvent.metaKey;
    if (saveModifierHeld && keyEvent.key.toLowerCase() === "s") {
      keyEvent.preventDefault();
      statusBox.textContent = "Document saved.";
      console.log("Ctrl+S handled, defaultPrevented:", keyEvent.defaultPrevented);
    }
  });

  const saveShortcutEvent = new KeyboardEvent("keydown", { key: "s", code: "KeyS", ctrlKey: true, bubbles: true, cancelable: true });
  document.dispatchEvent(saveShortcutEvent);
  console.log("browser Save Page dialog suppressed:", saveShortcutEvent.defaultPrevented);

  const plainKeyEvent = new KeyboardEvent("keydown", { key: "s", code: "KeyS", bubbles: true, cancelable: true });
  document.dispatchEvent(plainKeyEvent);
  console.log("plain s defaultPrevented:", plainKeyEvent.defaultPrevented);
}

// ---- OUTPUT ----
// Browser: the status box reads "Document saved." and no Save Page dialog opens.
// Console: Ctrl+S handled, defaultPrevented: true
//          browser Save Page dialog suppressed: true
//          plain s defaultPrevented: false

// ---- ANSWER ----
// Check the modifier plus the key on keydown and call preventDefault() to
// replace the browser's built in shortcut with your own.
