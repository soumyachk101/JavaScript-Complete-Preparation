/* =============================================================
   11-Events / 07-advanced-listeners / Q19
   ============================================================= */

// ---- QUESTION ----
// What is the difference between passing true and passing an options object as
// the third argument to addEventListener?

// ---- EXPLANATION ----
// The oldest form of addEventListener only accepted a boolean third argument
// meaning "use capture" (true) or "use bubble" (false, the default). Modern
// browsers also accept an options object like { capture: true, once: true,
// passive: true, signal }, which covers capture plus the newer features.
// A bare true is shorthand for { capture: true } and still works today for
// backward compatibility, but it cannot express once, passive, or signal.
// The trap is passing true when you actually need once or passive too - the
// boolean form only ever controls the capture flag.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const optionsButton = document.getElementById("optionsButton");

  optionsButton.addEventListener("click", function () {
    console.log("added with boolean true, equivalent to { capture: true }");
  }, true);

  optionsButton.addEventListener("click", function () {
    console.log("added with an options object, supports once/passive/signal too");
  }, { capture: false, once: true });

  optionsButton.click();
}

// ---- OUTPUT ----
// Browser: clicking runs the capture listener first, then the bubble listener, both once.
// Console: added with boolean true, equivalent to { capture: true }
//          added with an options object, supports once/passive/signal too

// ---- ANSWER ----
// A boolean third argument only ever sets capture; the options object also
// supports once, passive, and signal.
