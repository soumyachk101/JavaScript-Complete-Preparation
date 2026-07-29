/* =============================================================
   10-DOM / 06-traversal / Q02
   ============================================================= */

// ---- QUESTION ----
// Why does `childNodes` return more items than `children` for the same element?

// ---- EXPLANATION ----
// children gives you ELEMENTS only - an HTMLCollection of tags.
// childNodes gives you every child NODE, which includes the text nodes created
// by the newlines and spaces you use to indent your HTML.
// A tidy, indented list with 3 <li> has 3 children but 7 childNodes:
// text, li, text, li, text, li, text.
// This surprises everybody once. Use children unless you genuinely need text nodes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  console.log("children (elements only):", taskListElement.children.length);
  console.log("childNodes (every node):", taskListElement.childNodes.length);

  console.log("children type:", taskListElement.children.constructor.name);
  console.log("childNodes type:", taskListElement.childNodes.constructor.name);

  const firstChildNodeName = taskListElement.childNodes[0].nodeName;
  console.log("first childNode is a:", firstChildNodeName);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: children (elements only): 3
//          childNodes (every node): 7
//          children type: HTMLCollection
//          childNodes type: NodeList
//          first childNode is a: #text

// ---- ANSWER ----
// children holds only elements; childNodes also holds the whitespace text nodes
// your HTML indentation creates.
