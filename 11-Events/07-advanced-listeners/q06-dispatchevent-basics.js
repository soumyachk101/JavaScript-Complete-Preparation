/* =============================================================
   11-Events / 07-advanced-listeners / Q06
   ============================================================= */

// ---- QUESTION ----
// What does element.dispatchEvent() actually do, and what does it return?

// ---- EXPLANATION ----
// dispatchEvent() runs every matching listener on that element synchronously,
// as if the browser itself had fired the event - the call does not return
// until all listeners finish.
// It returns false if any listener called preventDefault() on a cancelable
// event, and true otherwise, which lets the caller check whether the action
// was cancelled.
// The trap is expecting dispatchEvent to be async like a real user click -
// it is not, it runs the listeners right there on the call stack.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const customEventTarget = document.getElementById("customEventTarget");

  customEventTarget.addEventListener("widget:cancelme", function (cancelEvent) {
    console.log("listener ran, about to cancel");
    cancelEvent.preventDefault();
  });

  const cancelableEvent = new CustomEvent("widget:cancelme", { cancelable: true });
  const wasNotCancelled = customEventTarget.dispatchEvent(cancelableEvent);
  console.log("dispatchEvent returned:", wasNotCancelled);
}

// ---- OUTPUT ----
// Browser: dispatching the event runs the listener before the next line executes.
// Console: listener ran, about to cancel
//          dispatchEvent returned: false

// ---- ANSWER ----
// dispatchEvent() runs matching listeners synchronously and returns false only
// if a listener cancelled a cancelable event.
