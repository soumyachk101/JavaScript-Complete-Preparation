/* =============================================================
   10-DOM / 06-traversal / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you filter the text nodes out of `childNodes` yourself?

// ---- EXPLANATION ----
// Every node carries a numeric nodeType: 1 = element, 3 = text, 8 = comment.
// The readable constants live on Node: Node.ELEMENT_NODE, Node.TEXT_NODE.
// Filtering childNodes by nodeType === 1 rebuilds exactly what children gives you.
// Worth doing once by hand so you understand what children is hiding from you.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const allChildNodes = Array.from(taskListElement.childNodes);

  const elementNodes = allChildNodes.filter(function (childNode) {
    return childNode.nodeType === Node.ELEMENT_NODE;
  });

  const textNodes = allChildNodes.filter(function (childNode) {
    return childNode.nodeType === Node.TEXT_NODE;
  });

  console.log("total childNodes:", allChildNodes.length);
  console.log("element nodes kept:", elementNodes.length);
  console.log("text nodes dropped:", textNodes.length);
  console.log("matches children?", elementNodes.length === taskListElement.children.length);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: total childNodes: 7
//          element nodes kept: 3
//          text nodes dropped: 4
//          matches children? true

// ---- ANSWER ----
// Filter childNodes by nodeType === Node.ELEMENT_NODE (1) - that reproduces children.
