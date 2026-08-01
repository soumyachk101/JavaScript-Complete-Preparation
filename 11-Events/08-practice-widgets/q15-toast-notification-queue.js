/* =============================================================
   11-Events / 08-practice-widgets / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you queue toast notifications so they show one at a time instead of
// all stacking up at once?

// ---- EXPLANATION ----
// Push each new toast message onto an array instead of displaying it right
// away. A single "show next" routine checks whether a toast is currently
// visible; if not, it shifts the next message off the queue, displays it, and
// schedules itself to run again after a timeout.
// This keeps display logic in one place and guarantees only one toast is
// visible at a time, no matter how many triggerToast() calls happen back to
// back.
// The trap is calling display logic directly from the trigger button - that
// shows every toast immediately and they all overlap instead of queueing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const toastTriggerButton = document.getElementById("toastTriggerButton");
  const toastContainer = document.getElementById("toastContainer");
  const toastQueue = [];
  let toastVisible = false;

  function showNextToast() {
    if (toastVisible || toastQueue.length === 0) {
      return;
    }
    toastVisible = true;
    const message = toastQueue.shift();
    toastContainer.textContent = message;
    console.log("showing toast:", message);
    setTimeout(function () {
      toastContainer.textContent = "";
      toastVisible = false;
      console.log("toast dismissed:", message);
      showNextToast();
    }, 1500);
  }

  function triggerToast(message) {
    toastQueue.push(message);
    showNextToast();
  }

  toastTriggerButton.addEventListener("click", function () {
    triggerToast("Saved successfully");
  });

  triggerToast("First toast");
  triggerToast("Second toast");
  console.log("queue length right after both triggers:", toastQueue.length);
}

// ---- OUTPUT ----
// Browser: "First toast" shows, then after 1.5s disappears and "Second toast" takes its place.
// Console: showing toast: First toast
//          queue length right after both triggers: 1
//          toast dismissed: First toast   (after 1500ms)
//          showing toast: Second toast

// ---- ANSWER ----
// Push messages into an array and let one gatekeeper function show the next
// message only once the previous toast's timeout has cleared.
