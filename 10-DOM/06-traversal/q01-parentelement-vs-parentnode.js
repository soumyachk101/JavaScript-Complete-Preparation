/* =============================================================
   10-DOM / 06-traversal / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `parentElement` and `parentNode`?

// ---- EXPLANATION ----
// Both walk one step UP the tree. For almost every element they return the
// same thing, because the parent of a normal element is another element.
// They differ only at the very top: the parent of <html> is the document,
// which is a node but not an element.
// So parentNode gives you the document there, while parentElement gives null.
// Rule of thumb: use parentElement - it is the one you almost always mean.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const firstTaskItem = document.querySelector("#taskList .task");

  console.log("parentElement:", firstTaskItem.parentElement.tagName);
  console.log("parentNode:", firstTaskItem.parentNode.tagName);
  console.log("Are they the same?", firstTaskItem.parentElement === firstTaskItem.parentNode);

  const rootElement = document.documentElement;
  console.log("html's parentElement:", rootElement.parentElement);
  console.log("html's parentNode:", rootElement.parentNode.nodeName);
}

// ---- OUTPUT ----
// Browser: nothing visible changes - this one only reports to the console.
// Console: parentElement: UL
//          parentNode: UL
//          Are they the same? true
//          html's parentElement: null
//          html's parentNode: #document

// ---- ANSWER ----
// They are the same for normal elements; only at <html> does parentNode give the
// document while parentElement gives null. Prefer parentElement.
