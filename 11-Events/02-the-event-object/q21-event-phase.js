/* =============================================================
   11-Events / 02-the-event-object / Q21
   ============================================================= */

// ---- QUESTION ----
// What does event.eventPhase tell you while the event is travelling?

// ---- EXPLANATION ----
// An event moves down from the root to the target and then back up again.
// eventPhase is a number naming the leg it is on: 1 is capturing, 2 is at the
// target itself, and 3 is bubbling.
// The same event object reports different phase numbers to different listeners,
// so a parent registered with capture sees 1 and the same parent registered
// normally sees 3.
// The trap is expecting the target's own listener to report 3; a listener on
// the target always reports 2 regardless of the capture flag.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const phaseOuter = document.getElementById("phaseOuter");
  const phaseInner = document.getElementById("phaseInner");

  function reportPhase(clickEvent) {
    console.log(clickEvent.currentTarget.id, "phase:", clickEvent.eventPhase);
  }

  phaseOuter.addEventListener("click", reportPhase, true);
  phaseInner.addEventListener("click", reportPhase);
  phaseOuter.addEventListener("click", reportPhase);

  phaseInner.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the inner box logs three lines.
// Console: phaseOuter phase: 1
//          phaseInner phase: 2
//          phaseOuter phase: 3

// ---- ANSWER ----
// eventPhase is 1 while capturing, 2 at the target, and 3 while bubbling back up.
