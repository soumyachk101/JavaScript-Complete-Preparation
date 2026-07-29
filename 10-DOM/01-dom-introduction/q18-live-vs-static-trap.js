/* =============================================================
   10-DOM / 01-dom-introduction / Q18
   ============================================================= */

// ---- QUESTION ----
// What bug can a live HTMLCollection cause inside a loop that removes elements?

// ---- EXPLANATION ----
// Removing an element from a live collection immediately shrinks the
// collection's length, but the loop's index keeps increasing -> some items get skipped.
// Fix: convert it to an array ([...collection]), or loop backward.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const liveTaskCollection = taskListElement.getElementsByClassName("task");

  console.log("At the start:", liveTaskCollection.length);

  const safeTaskArray = Array.from(liveTaskCollection);
  safeTaskArray.forEach(function (taskItemElement) {
    taskItemElement.remove();
  });

  console.log("After converting to an array and deleting:", liveTaskCollection.length);
  console.log("Looping directly over the live collection would have left some items.");
}

// ---- OUTPUT ----
// Browser: the task list becomes completely empty.
// Console: At the start: 3
//          After converting to an array and deleting: 0
//          Looping directly over the live collection would have left some items.

// ---- ANSWER ----
// Looping and deleting from a live collection skips indexes - convert with Array.from first.
