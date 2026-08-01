/* =============================================================
   11-Events / 07-advanced-listeners / Q13
   ============================================================= */

// ---- QUESTION ----
// Can you combine the once option with an AbortController signal on the same
// listener?

// ---- EXPLANATION ----
// Yes - { once: true, signal: controller.signal } is valid together. The
// listener still self-removes after its first run because of once, and it
// can also be removed early by calling controller.abort() before it ever
// fires.
// This is useful when you want "run at most one time, but also let me cancel
// it early if the user does something else first" - for example a one-time
// confirmation click that becomes irrelevant if the user closes the dialog.
// The trap is assuming once alone gives you early cancellation - it does not,
// once only removes the listener after it has already run.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const onceAbortButton = document.getElementById("onceAbortButton");
  const controller = new AbortController();

  onceAbortButton.addEventListener("click", function () {
    console.log("ran once, will not run again even without aborting");
  }, { once: true, signal: controller.signal });

  onceAbortButton.click();
  onceAbortButton.click();
  console.log("second click produced no new log above");

  controller.abort();
  console.log("abort() after once already fired is harmless, listener is already gone");
}

// ---- OUTPUT ----
// Browser: only the first click logs anything, later clicks and the abort do nothing new.
// Console: ran once, will not run again even without aborting
//          second click produced no new log above
//          abort() after once already fired is harmless, listener is already gone

// ---- ANSWER ----
// once and signal can be combined - the listener removes itself after the
// first run, or earlier if abort() is called first.
