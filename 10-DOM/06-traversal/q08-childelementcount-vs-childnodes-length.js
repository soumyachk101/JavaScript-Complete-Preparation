/* =============================================================
   10-DOM / 06-traversal / Q08
   ============================================================= */

// ---- QUESTION ----
// Which count should you trust: `childElementCount` or `childNodes.length`?

// ---- EXPLANATION ----
// childElementCount counts element children only - the same number as
// children.length, but without building a collection first.
// childNodes.length counts whitespace text nodes too, so it is almost never
// the number a human means by "how many items are in this list".
// Use childElementCount for "is this container empty?" checks.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const cardContainerElement = document.getElementById("cardContainer");
  const outputBoxElement = document.getElementById("outputBox");

  console.log("taskList childElementCount:", taskListElement.childElementCount);
  console.log("taskList childNodes.length:", taskListElement.childNodes.length);
  console.log("cards on the page:", cardContainerElement.childElementCount);

  const isOutputBoxEmpty = outputBoxElement.childElementCount === 0;
  console.log("is #outputBox empty?", isOutputBoxEmpty);

  outputBoxElement.textContent = "Tasks: " + taskListElement.childElementCount +
    " | Cards: " + cardContainerElement.childElementCount;
}

// ---- OUTPUT ----
// Browser: #outputBox shows - Tasks: 3 | Cards: 3
// Console: taskList childElementCount: 3
//          taskList childNodes.length: 7
//          cards on the page: 3
//          is #outputBox empty? true

// ---- ANSWER ----
// childElementCount is the count you actually want; childNodes.length is inflated
// by whitespace text nodes.
