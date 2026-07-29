/* =============================================================
   10-DOM / 06-traversal / Q07
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when you use `nextSibling` instead of `nextElementSibling`?

// ---- EXPLANATION ----
// nextSibling and previousSibling move to the next NODE, so between two
// indented tags they land on the whitespace text node in between.
// The bug looks like this: item.nextSibling.classList.add("active") throws
// "Cannot read properties of undefined", because a text node has no classList.
// You would have to step twice to reach the real element, which is fragile -
// change the indentation and the number of steps changes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const firstTaskItem = taskListElement.firstElementChild;

  const rawNextNode = firstTaskItem.nextSibling;
  console.log("nextSibling nodeName:", rawNextNode.nodeName);
  console.log("its content as JSON:", JSON.stringify(rawNextNode.textContent));

  console.log("stepping twice gets:", rawNextNode.nextSibling.nodeName);
  console.log("nextElementSibling gets:", firstTaskItem.nextElementSibling.nodeName);

  const sameElement = rawNextNode.nextSibling === firstTaskItem.nextElementSibling;
  console.log("two steps == one element step?", sameElement);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: nextSibling nodeName: #text
//          its content as JSON: "\n  "
//          stepping twice gets: LI
//          nextElementSibling gets: LI
//          two steps == one element step? true

// ---- ANSWER ----
// nextSibling stops on the whitespace text node between tags; nextElementSibling
// skips straight to the element.
