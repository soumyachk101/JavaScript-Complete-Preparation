/* =============================================================
   10-DOM / 01-dom-introduction / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a "node" and an "element" in the DOM?

// ---- EXPLANATION ----
// A node is any point in the tree - text, comment, element are all nodes.
// An element is only a tag (div, li, p) - a smaller subset of nodes.
// So `children` (elements only) and `childNodes` (all nodes) give different
// answers. Trap: an enter/space in HTML also becomes a text node, so
// childNodes ends up larger.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  console.log("childNodes (all nodes):", taskListElement.childNodes.length);
  console.log("children (elements only):", taskListElement.children.length);

  const firstNode = taskListElement.childNodes[0];
  console.log("first node's type number:", firstNode.nodeType);
  console.log("first element's tag:", taskListElement.children[0].tagName);
}

// ---- OUTPUT ----
// Console: childNodes (all nodes): 7
//          children (elements only): 3
//          first node's type number: 3   (3 means a text node - whitespace)
//          first element's tag: LI

// ---- ANSWER ----
// Every element is a node, but not every node is an element - text and comments are nodes too.
