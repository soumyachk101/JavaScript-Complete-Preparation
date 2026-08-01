/* =============================================================
   11-Events / 07-advanced-listeners / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you remove several listeners on different elements with a single
// call?

// ---- EXPLANATION ----
// One AbortController's signal can be handed to any number of addEventListener
// calls, on any number of elements. Calling abort() once removes every
// listener that shared that signal, in one shot.
// This replaces a manual list of removeEventListener calls, one per element
// and event name, with a single cleanup line.
// The trap is sharing a signal across listeners that should have independent
// lifetimes - aborting then kills all of them together, not just one.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const multiButtonOne = document.getElementById("multiButtonOne");
  const multiButtonTwo = document.getElementById("multiButtonTwo");
  const multiAbortButton = document.getElementById("multiAbortButton");
  const sharedController = new AbortController();

  multiButtonOne.addEventListener("click", function () {
    console.log("multiButtonOne heard the click");
  }, { signal: sharedController.signal });

  multiButtonTwo.addEventListener("click", function () {
    console.log("multiButtonTwo heard the click");
  }, { signal: sharedController.signal });

  multiButtonOne.click();
  multiButtonTwo.click();
  sharedController.abort();
  console.log("both listeners removed with one abort() call");
  multiButtonOne.click();
  multiButtonTwo.click();
  console.log("no new logs above from either button");

  multiAbortButton.addEventListener("click", function () {
    sharedController.abort();
  });
}

// ---- OUTPUT ----
// Browser: both buttons log once, abort() runs, then both buttons go silent.
// Console: multiButtonOne heard the click
//          multiButtonTwo heard the click
//          both listeners removed with one abort() call
//          no new logs above from either button

// ---- ANSWER ----
// Share one AbortController's signal across every addEventListener call you
// want to retire together, then call abort() once.
