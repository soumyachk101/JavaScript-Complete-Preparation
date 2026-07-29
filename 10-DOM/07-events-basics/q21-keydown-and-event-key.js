/* =============================================================
   10-DOM / 07-events-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you read which key the user pressed with `keydown` and `event.key`?

// ---- EXPLANATION ----
// event.key is the character or name produced by the key: "a", "A", "Enter",
// "Escape", "ArrowUp".
// event.code is the physical key position ("KeyA") and ignores the layout,
// which is what games want; for text and shortcuts you want event.key.
// The modifier flags ctrlKey, shiftKey, altKey and metaKey ride along on the
// same event, so a shortcut check is one condition.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInput = document.getElementById("userNameInput");

  userNameInput.addEventListener("keydown", function (keyEvent) {
    console.log("key:", keyEvent.key, "| code:", keyEvent.code, "| ctrl:", keyEvent.ctrlKey);

    if (keyEvent.key === "Escape") {
      keyEvent.currentTarget.value = "";
      console.log("Escape pressed - input cleared.");
    }
  });

  userNameInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape" }));
}

// ---- OUTPUT ----
// Browser: typing in the name input logs each key; pressing Escape empties it.
// Console: key: Escape | code: Escape | ctrl: false
//          Escape pressed - input cleared.

// ---- ANSWER ----
// keydown gives you event.key for the character or key name, plus the modifier flags.
