/* =============================================================
   10-DOM / 06-traversal / Q05
   ============================================================= */

// ---- QUESTION ----
// Why does `firstChild` often give you a text node instead of the tag you wanted?

// ---- EXPLANATION ----
// firstChild and lastChild return the first and last NODE, not the first element.
// Because you press Enter and indent your HTML, the first thing inside a
// container is usually a whitespace text node - so firstChild returns that.
// The classic symptom: firstChild.textContent is an empty-looking string, or
// firstChild.classList is undefined because a text node has no classList.
// Fix: use firstElementChild.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  const firstNode = taskListElement.firstChild;
  console.log("firstChild nodeName:", firstNode.nodeName);
  console.log("firstChild nodeType:", firstNode.nodeType);
  console.log("its content as JSON:", JSON.stringify(firstNode.textContent));
  console.log("does it have classList?", firstNode.classList === undefined ? "no" : "yes");

  const firstElement = taskListElement.firstElementChild;
  console.log("firstElementChild nodeName:", firstElement.nodeName);
  console.log("its text:", firstElement.textContent.trim());
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: firstChild nodeName: #text
//          firstChild nodeType: 3
//          its content as JSON: "\n  "
//          does it have classList? no
//          firstElementChild nodeName: LI
//          its text: Buy milk

// ---- ANSWER ----
// firstChild returns the whitespace text node created by your indentation; use
// firstElementChild when you want the tag.
