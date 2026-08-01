/* =============================================================
   11-Events / 07-advanced-listeners / Q14
   ============================================================= */

// ---- QUESTION ----
// How can you avoid attaching the same listener function to an element twice?

// ---- EXPLANATION ----
// addEventListener silently ignores a call that would add an identical
// listener - same function reference, same event type, same capture flag -
// so calling it twice with the exact same function is already safe.
// The real risk is passing a new anonymous function each time, which the
// browser cannot recognize as a duplicate, so it happily stacks up extra
// listeners. Keeping a named function reference (or a flag) is the fix.
// The trap is checking element.onclick to detect an existing listener - that
// only sees listeners assigned through the onclick property, never ones added
// with addEventListener.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const attachCheckButton = document.getElementById("attachCheckButton");
  let clickCount = 0;

  function handleAttachCheckClick() {
    clickCount = clickCount + 1;
    console.log("handler ran, total runs:", clickCount);
  }

  attachCheckButton.addEventListener("click", handleAttachCheckClick);
  attachCheckButton.addEventListener("click", handleAttachCheckClick);
  console.log("added the same function reference twice, browser deduplicated it");

  attachCheckButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the button only logs one run, even though addEventListener was called twice.
// Console: added the same function reference twice, browser deduplicated it
//          handler ran, total runs: 1

// ---- ANSWER ----
// Adding the identical function reference twice is a no-op; duplicates only
// happen when each call passes a new anonymous function.
