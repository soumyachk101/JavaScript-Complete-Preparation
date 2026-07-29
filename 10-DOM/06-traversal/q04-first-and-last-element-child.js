/* =============================================================
   10-DOM / 06-traversal / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you grab the first and last child ELEMENT of a container?

// ---- EXPLANATION ----
// firstElementChild and lastElementChild skip text nodes for you, so they land
// on real tags no matter how the HTML is indented.
// Both return null if the container has no element children at all - so a
// null check matters when the container might be empty.
// These are the safe everyday choice.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  const firstTaskItem = taskListElement.firstElementChild;
  const lastTaskItem = taskListElement.lastElementChild;

  console.log("first:", firstTaskItem.tagName, "-", firstTaskItem.textContent.trim());
  console.log("last:", lastTaskItem.tagName, "-", lastTaskItem.textContent.trim());

  firstTaskItem.style.fontWeight = "bold";
  lastTaskItem.style.fontStyle = "italic";

  const emptyOutputBox = document.getElementById("outputBox");
  console.log("empty container's firstElementChild:", emptyOutputBox.firstElementChild);
}

// ---- OUTPUT ----
// Browser: "Buy milk" turns bold and "Call the plumber" turns italic.
// Console: first: LI - Buy milk
//          last: LI - Call the plumber
//          empty container's firstElementChild: null

// ---- ANSWER ----
// firstElementChild / lastElementChild give the first and last real element, and
// null when there is none.
