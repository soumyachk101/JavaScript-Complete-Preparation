/* =============================================================
   10-DOM / 06-traversal / Q18
   ============================================================= */

// ---- QUESTION ----
// Which traversal results are live, and which are a frozen snapshot?

// ---- EXPLANATION ----
// LIVE (they update themselves when the DOM changes):
//   element.children, getElementsByClassName, getElementsByTagName.
// STATIC (a snapshot taken at the moment you called it):
//   querySelectorAll, and any array you built with Array.from or spread.
// Insert an element between the two reads and the difference is obvious: the
// live collection has grown, the static one has not.
// Neither is wrong - but you must know which one you are holding.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  const liveChildren = taskListElement.children;
  const staticNodeList = document.querySelectorAll("#taskList > li");
  const copiedArray = Array.from(liveChildren);

  console.log("before - live:", liveChildren.length);
  console.log("before - static:", staticNodeList.length);
  console.log("before - copy:", copiedArray.length);

  const extraTaskItem = document.createElement("li");
  extraTaskItem.className = "task";
  extraTaskItem.textContent = "Water the plants";
  taskListElement.appendChild(extraTaskItem);

  console.log("after - live:", liveChildren.length);
  console.log("after - static:", staticNodeList.length);
  console.log("after - copy:", copiedArray.length);
}

// ---- OUTPUT ----
// Browser: "Water the plants" appears at the end of the list.
// Console: before - live: 3
//          before - static: 3
//          before - copy: 3
//          after - live: 4
//          after - static: 3
//          after - copy: 3

// ---- ANSWER ----
// children and the getElementsBy* methods are live; querySelectorAll and any
// converted array are static snapshots.
