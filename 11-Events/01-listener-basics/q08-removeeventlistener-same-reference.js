/* =============================================================
   11-Events / 01-listener-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What does `removeEventListener` need in order to actually remove a
// listener?

// ---- EXPLANATION ----
// removeEventListener matches on three things: the event type, the exact
// same function reference, and the same capture setting.
// If any of the three differs, nothing is removed and no error is thrown,
// which makes the bug silent and confusing.
// So the handler must be stored in a named function or a variable when you
// register it, not written inline at the call site.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const removeMeButton = document.getElementById("removeMeButton");

  function handleRemovableClick() {
    console.log("removable handler ran");
  }

  removeMeButton.addEventListener("click", handleRemovableClick);

  removeMeButton.click();

  removeMeButton.removeEventListener("click", handleRemovableClick);
  console.log("listener removed using the same function reference");

  removeMeButton.click();
  console.log("second click produced no handler output");
}

// ---- OUTPUT ----
// Browser: the Remove me button stops reacting after the removal.
// Console: removable handler ran
//          listener removed using the same function reference
//          second click produced no handler output

// ---- ANSWER ----
// removeEventListener needs the same type, the same function reference and
// the same capture flag, otherwise it quietly does nothing.
