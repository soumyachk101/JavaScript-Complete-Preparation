/* =============================================================
   10-DOM / 01-dom-introduction / Q06
   ============================================================= */

// ---- QUESTION ----
// What do the nodeType numbers 1, 3 and 8 mean?

// ---- EXPLANATION ----
// nodeType is a number that tells you what kind of node it is.
// 1 = element, 3 = text, 8 = comment, 9 = document itself.
// You can also check nodeName - a text node's nodeName is "#text".
// Trap: instead of memorizing numbers, writing `node.nodeType ===
// Node.ELEMENT_NODE` makes the code much more readable.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.childNodes.forEach(function (childNode) {
    console.log(childNode.nodeType, childNode.nodeName);
  });

  console.log("what is ELEMENT_NODE?", Node.ELEMENT_NODE);
  console.log("what is TEXT_NODE?", Node.TEXT_NODE);
  console.log("document's own nodeType:", document.nodeType);
}

// ---- OUTPUT ----
// Console: 3 #text
//          1 LI
//          3 #text
//          1 LI
//          3 #text
//          1 LI
//          3 #text
//          what is ELEMENT_NODE? 1
//          what is TEXT_NODE? 3
//          document's own nodeType: 9

// ---- ANSWER ----
// 1 = element, 3 = text, 8 = comment, 9 = document.
