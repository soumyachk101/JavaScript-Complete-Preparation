/* =============================================================
   11-Events / 07-advanced-listeners / Q21
   ============================================================= */

// ---- QUESTION ----
// How can you avoid dispatching a flood of custom events when many small
// changes happen close together?

// ---- EXPLANATION ----
// Instead of dispatching a custom event immediately on every single change,
// collect the changed items into an array and schedule one dispatch (for
// example with a microtask or a short timer). When the batch fires, one
// event carries every change in its detail payload.
// This mirrors debouncing but for outbound events instead of inbound input,
// and it keeps listeners from re-running their (possibly expensive) work once
// per tiny change.
// The trap is dispatching inside the same loop that produces the changes -
// that defeats the point and listeners still see one event per change.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const batchTarget = document.getElementById("batchTarget");
  let pendingChanges = [];
  let batchScheduled = false;

  function queueChange(changeName) {
    pendingChanges.push(changeName);
    if (batchScheduled) {
      return;
    }
    batchScheduled = true;
    queueMicrotask(function () {
      const changesEvent = new CustomEvent("batch:changed", { detail: { changes: pendingChanges } });
      batchTarget.dispatchEvent(changesEvent);
      pendingChanges = [];
      batchScheduled = false;
    });
  }

  batchTarget.addEventListener("batch:changed", function (changesEvent) {
    console.log("one event carried", changesEvent.detail.changes.length, "changes:", changesEvent.detail.changes.join(", "));
  });

  queueChange("rename");
  queueChange("resize");
  queueChange("recolor");
  console.log("three changes queued, only one event will fire on the next microtask");
}

// ---- OUTPUT ----
// Browser: three rapid changes still only trigger one batch:changed listener run.
// Console: three changes queued, only one event will fire on the next microtask
//          one event carried 3 changes: rename, resize, recolor

// ---- ANSWER ----
// Collect changes into an array and dispatch a single batched event on a
// microtask or short timer instead of one event per change.
