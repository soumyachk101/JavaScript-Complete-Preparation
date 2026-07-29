/* =============================================================
   10-DOM / 01-dom-introduction / Q13
   ============================================================= */

// ---- QUESTION ----
// What is the `DOMContentLoaded` event and when does it fire?

// ---- EXPLANATION ----
// DOMContentLoaded fires when HTML is fully parsed and the DOM tree is
// built - it doesn't wait for images/CSS to load.
// Even if the script has to be in <head>, writing code inside this event is safe.
// Trap: if the event already fired, a listener added afterward never runs
// - so checking document.readyState is a good idea.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("Script started. readyState:", document.readyState);

  document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded fired!");
  });

  if (document.readyState !== "loading") {
    console.log("DOM already ready - so the listener above may not run.");
  }
}

// ---- OUTPUT ----
// Console: Script started. readyState: interactive
//          DOM already ready - so the listener above may not run.
// (If the script were in <head>, you would see "DOMContentLoaded fired!")

// ---- ANSWER ----
// DOMContentLoaded = HTML parsing done, DOM ready - it doesn't wait for images.
