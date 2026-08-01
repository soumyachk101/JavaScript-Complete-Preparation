/* =============================================================
   11-Events / 07-advanced-listeners / Q11
   ============================================================= */

// ---- QUESTION ----
// What happens to other listeners if one event handler throws an error?

// ---- EXPLANATION ----
// A thrown error inside one listener does not stop other listeners registered
// for the same event on the same or other elements - the browser reports the
// error (visible in the console or via window's error event) and moves on to
// the next listener.
// This is different from a normal function call, where a thrown error would
// stop execution at that point unless caught higher up.
// The trap is assuming one broken handler blocks the rest of the app - it
// does not, but it also does not get retried, so its own work is simply lost.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const errorButton = document.getElementById("errorButton");

  window.addEventListener("error", function (windowErrorEvent) {
    console.log("window caught the error:", windowErrorEvent.message);
  });

  errorButton.addEventListener("click", function () {
    console.log("first listener ran, about to throw");
    throw new Error("boom from the first listener");
  });

  errorButton.addEventListener("click", function () {
    console.log("second listener still ran despite the throw above");
  });

  errorButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the button throws in the console but the second listener still runs.
// Console: first listener ran, about to throw
//          window caught the error: Uncaught Error: boom from the first listener
//          second listener still ran despite the throw above

// ---- ANSWER ----
// A thrown error inside one listener does not stop sibling listeners from
// running - each one runs independently.
