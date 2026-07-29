/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens when you call stopPropagation() in a capture phase listener?

// ---- EXPLANATION ----
// In the capture phase the event is still on its way DOWN, so stopping it
// there kills everything below: the target listeners never run and the whole
// bubble trip never happens.
// This is the strongest possible block, and it is how "click shields" and
// modal overlays swallow clicks for the widgets underneath.
// The trap is doing this by accident on document and wondering why every
// button on the page suddenly stopped working.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const middleBox = document.getElementById("middleBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function (clickEvent) {
    console.log("outerBox capture blocks the event on the way down");
    clickEvent.stopPropagation();
  }, { capture: true });

  middleBox.addEventListener("click", function () {
    console.log("middleBox capture never runs");
  }, { capture: true });

  innerButton.addEventListener("click", function () {
    console.log("innerButton never runs");
  });

  outerBox.addEventListener("click", function () {
    console.log("outerBox bubble never runs");
  });

  innerButton.click();
  console.log("done");
}

// ---- OUTPUT ----
// Browser: the inner button looks dead - its own listener is never reached.
// Console: outerBox capture blocks the event on the way down
//          done

// ---- ANSWER ----
// stopPropagation() during capture stops the event before it reaches the target, so
// nothing below the blocker ever fires.
