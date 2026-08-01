/* =============================================================
   11-Events / 07-advanced-listeners / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you remove an event listener using AbortController instead of
// removeEventListener?

// ---- EXPLANATION ----
// Create an AbortController, pass its signal in the options object when
// adding the listener, then call controller.abort() whenever you want the
// listener gone. The browser removes it automatically.
// This avoids keeping a reference to the exact same function you passed to
// addEventListener, which removeEventListener requires.
// The trap is aborting the wrong controller, or aborting before the listener
// ever got a chance to run once.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const abortDemoButton = document.getElementById("abortDemoButton");
  const abortNowButton = document.getElementById("abortNowButton");
  const controller = new AbortController();

  abortDemoButton.addEventListener("click", function () {
    console.log("abortDemoButton clicked while listener is still attached");
  }, { signal: controller.signal });

  abortDemoButton.click();
  controller.abort();
  console.log("listener removed via controller.abort()");
  abortDemoButton.click();
  console.log("second click produced no log line above");

  abortNowButton.addEventListener("click", function () {
    controller.abort();
  });
}

// ---- OUTPUT ----
// Browser: the first click logs, abort() runs, and the second click is silent.
// Console: abortDemoButton clicked while listener is still attached
//          listener removed via controller.abort()
//          second click produced no log line above

// ---- ANSWER ----
// Pass { signal: controller.signal } when adding the listener, then call
// controller.abort() to remove it without needing the original function reference.
