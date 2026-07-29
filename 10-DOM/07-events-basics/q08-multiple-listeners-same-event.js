/* =============================================================
   10-DOM / 07-events-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// Can one element have several listeners for the same event?

// ---- EXPLANATION ----
// Yes - addEventListener appends, so all handlers run, in the order they
// were added.
// This lets separate features attach to the same button without knowing
// about each other, which is why frameworks and analytics scripts can coexist.
// One catch: adding the exact same function reference twice for the same
// event is ignored, so the duplicate never runs.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  function logAnalytics() {
    console.log("Handler 3: analytics (added twice, runs once).");
  }

  actionButton.addEventListener("click", function () {
    console.log("Handler 1: save the form.");
  });
  actionButton.addEventListener("click", function () {
    console.log("Handler 2: close the dialog.");
  });
  actionButton.addEventListener("click", logAnalytics);
  actionButton.addEventListener("click", logAnalytics);

  actionButton.click();
}

// ---- OUTPUT ----
// Browser: one click on the Action button produces three log lines.
// Console: Handler 1: save the form.
//          Handler 2: close the dialog.
//          Handler 3: analytics (added twice, runs once).

// ---- ANSWER ----
// Many listeners can share one event and run in registration order; exact duplicates are ignored.
