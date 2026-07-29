/* =============================================================
   10-DOM / 07-events-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// Which common fields does every event object carry, such as `type` and `timeStamp`?

// ---- EXPLANATION ----
// Every event has `type` (the name string you listened for), `timeStamp`
// (milliseconds since the page started, not a real clock time), and `bubbles`
// / `cancelable` which say how it travels and whether it can be blocked.
// `type` is handy when one shared handler serves several event names.
// `timeStamp` is useful for measuring the gap between two events.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  function reportEventFields(anyEvent) {
    console.log("type:", anyEvent.type);
    console.log("timeStamp is a number:", typeof anyEvent.timeStamp);
    console.log("bubbles:", anyEvent.bubbles);
    console.log("cancelable:", anyEvent.cancelable);
  }

  actionButton.addEventListener("click", reportEventFields);
  actionButton.addEventListener("mouseenter", reportEventFields);

  actionButton.click();
}

// ---- OUTPUT ----
// Browser: hovering the Action button logs a "mouseenter" block, clicking logs a "click" block.
// Console: type: click
//          timeStamp is a number: number
//          bubbles: true
//          cancelable: true

// ---- ANSWER ----
// Every event carries type, timeStamp, bubbles and cancelable - `type` lets one handler serve many events.
