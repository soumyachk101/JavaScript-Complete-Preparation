/* =============================================================
   10-DOM / 07-events-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you remove a listener with `removeEventListener`?

// ---- EXPLANATION ----
// removeEventListener needs the same three things you registered with: the
// same event name, the SAME function reference, and a matching capture flag.
// That means the handler must be a named function stored in a variable, so
// you can hand the exact same reference to both calls.
// Removing listeners matters when a widget is torn down or a button should
// only work until some condition is met.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const removeMeButton = document.getElementById("removeMeButton");

  function handleRemovableClick() {
    console.log("Handler ran.");
  }

  removeMeButton.addEventListener("click", handleRemovableClick);
  removeMeButton.click();

  removeMeButton.removeEventListener("click", handleRemovableClick);
  console.log("Listener removed.");

  removeMeButton.click();
  console.log("Clicked again - nothing above this line from the handler.");
}

// ---- OUTPUT ----
// Browser: the "Remove me" button stops responding after the removal.
// Console: Handler ran.
//          Listener removed.
//          Clicked again - nothing above this line from the handler.

// ---- ANSWER ----
// removeEventListener only works when you pass the exact same function reference you added.
