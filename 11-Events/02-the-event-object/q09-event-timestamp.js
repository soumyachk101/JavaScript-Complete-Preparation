/* =============================================================
   11-Events / 02-the-event-object / Q09
   ============================================================= */

// ---- QUESTION ----
// What value does event.timeStamp carry and what is it useful for?

// ---- EXPLANATION ----
// event.timeStamp is a number of milliseconds counted from the moment the
// page started loading, not from 1970.
// It is handy for measuring the gap between two events, for example to build
// your own double click or to throttle rapid input.
// It can be a fractional number because it comes from a high resolution clock.
// The trap is feeding it into new Date(), which produces a date in 1970
// because the origin is the page load and not the unix epoch.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const timeButton = document.getElementById("timeButton");
  let previousStamp = null;

  timeButton.addEventListener("click", function (clickEvent) {
    console.log("timeStamp type:", typeof clickEvent.timeStamp);
    console.log("counted from page load:", clickEvent.timeStamp >= 0);
    if (previousStamp !== null) {
      console.log("gap is not negative:", clickEvent.timeStamp - previousStamp >= 0);
    }
    previousStamp = clickEvent.timeStamp;
  });

  timeButton.click();
  timeButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the button logs the timing checks.
// Console: timeStamp type: number
//          counted from page load: true
//          timeStamp type: number
//          counted from page load: true
//          gap is not negative: true

// ---- ANSWER ----
// event.timeStamp is milliseconds since page load, best used for measuring gaps.
