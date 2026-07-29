/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q03
   ============================================================= */

// ---- QUESTION ----
// What do the numbers in event.eventPhase mean?

// ---- EXPLANATION ----
// event.eventPhase is a number that tells you where in the journey you are:
// 1 = CAPTURING_PHASE, 2 = AT_TARGET, 3 = BUBBLING_PHASE.
// It is read from the event while a listener runs, so the same event object
// reports different numbers to different listeners.
// The trap: a listener on the target element itself always reports 2, even if
// you registered it with capture true.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function (clickEvent) {
    console.log("outerBox eventPhase:", clickEvent.eventPhase);
  }, { capture: true });

  innerButton.addEventListener("click", function (clickEvent) {
    console.log("innerButton eventPhase:", clickEvent.eventPhase);
  }, { capture: true });

  innerButton.addEventListener("click", function (clickEvent) {
    console.log("innerButton eventPhase again:", clickEvent.eventPhase);
  });

  outerBox.addEventListener("click", function (clickEvent) {
    console.log("outerBox eventPhase:", clickEvent.eventPhase);
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visible; the numbers appear in the console.
// Console: outerBox eventPhase: 1
//          innerButton eventPhase: 2
//          innerButton eventPhase again: 2
//          outerBox eventPhase: 3

// ---- ANSWER ----
// eventPhase is 1 while capturing, 2 at the target, 3 while bubbling; at the target
// the capture flag no longer matters.
