/* =============================================================
   10-DOM / 07-events-basics / Q25
   ============================================================= */

// ---- QUESTION ----
// How do you create and dispatch your own event with `CustomEvent`?

// ---- EXPLANATION ----
// new CustomEvent("name", { detail: ... }) makes an event of your own, and
// element.dispatchEvent(...) fires it right there, synchronously.
// Whatever you put in `detail` arrives on the listener as event.detail - that
// is the official slot for your payload.
// Custom events default to bubbles: false, so pass { bubbles: true } if a
// parent should hear it.
// They let separate parts of a page talk without importing each other.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const outputBox = document.getElementById("outputBox");

  document.addEventListener("task:completed", function (taskEvent) {
    console.log("Heard task:completed at document level.");
    console.log("detail:", taskEvent.detail.taskId, taskEvent.detail.title);
    outputBox.textContent = "Completed: " + taskEvent.detail.title;
  });

  const completedEvent = new CustomEvent("task:completed", {
    bubbles: true,
    detail: { taskId: "t2", title: "Buy milk" }
  });

  taskListElement.dispatchEvent(completedEvent);
}

// ---- OUTPUT ----
// Browser: the output box shows "Completed: Buy milk".
// Console: Heard task:completed at document level.
//          detail: t2 Buy milk

// ---- ANSWER ----
// new CustomEvent(name, { bubbles, detail }) plus dispatchEvent sends your own event with a payload.
