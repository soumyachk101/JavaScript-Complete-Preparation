/* =============================================================
   11-Events / 02-the-event-object / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you build an event by hand and fire it at an element?

// ---- EXPLANATION ----
// new Event(name, options) builds the event object and
// element.dispatchEvent(theEvent) delivers it to that element's listeners.
// The options object controls the flags: bubbles and cancelable both default
// to false, so an event that must reach parents needs bubbles: true.
// dispatchEvent returns false when a listener cancelled the event and true
// otherwise, which is how the code that fired it learns the outcome.
// The trap is forgetting bubbles: true and then wondering why a delegated
// listener on a parent never fires.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const pingBox = document.getElementById("pingBox");

  pingBox.addEventListener("ping", function (pingEvent) {
    console.log("type:", pingEvent.type);
    console.log("bubbles:", pingEvent.bubbles);
    console.log("isTrusted:", pingEvent.isTrusted);
  });

  const wasNotCancelled = pingBox.dispatchEvent(new Event("ping", { bubbles: true }));
  console.log("dispatchEvent returned:", wasNotCancelled);
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; four lines appear in the console.
// Console: type: ping
//          bubbles: true
//          isTrusted: false
//          dispatchEvent returned: true

// ---- ANSWER ----
// new Event(name, options) plus element.dispatchEvent(event) fires an event from code.
