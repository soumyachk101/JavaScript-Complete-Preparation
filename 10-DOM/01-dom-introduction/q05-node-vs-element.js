/* =============================================================
   10-DOM / 01-dom-introduction / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a "node" and an "element" in the DOM?

// ---- BEKKHA (Bangla) ----
// Node holo tree-r je kono ekta point - text, comment, element sob-i node.
// Element holo sudhu tag (div, li, p) - node-er ekta chhoto subset.
// Tai `children` (element only) ar `childNodes` (sob node) alada answer dey.
// Trap: HTML-e enter/space-o text node hoye jay, tai childNodes boro hoy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskListElement = document.getElementById("taskList");
  console.log("childNodes (sob node):", taskListElement.childNodes.length);
  console.log("children (sudhu element):", taskListElement.children.length);

  const firstNode = taskListElement.childNodes[0];
  console.log("Prothom node-er type number:", firstNode.nodeType);
  console.log("Prothom element-er tag:", taskListElement.children[0].tagName);
}

// ---- OUTPUT ----
// Console: childNodes (sob node): 7
//          children (sudhu element): 3
//          Prothom node-er type number: 3   (3 mane text node - whitespace)
//          Prothom element-er tag: LI

// ---- UTTOR (short answer) ----
// Sob element node, kintu sob node element noy - text ar comment-o node.
