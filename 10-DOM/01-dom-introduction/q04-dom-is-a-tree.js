/* =============================================================
   10-DOM / 01-dom-introduction / Q04
   ============================================================= */

// ---- QUESTION ----
// Why is the DOM called a "tree", and who is the root of that tree?

// ---- EXPLANATION ----
// In HTML, tags sit inside other tags, so the structure forms a parent ->
// child chain -> that's the tree.
// The root is `document`, below it is <html>, then <head> and <body>.
// Understanding this chain makes traversal (parent, children, sibling) much easier.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const rootHtmlElement = document.documentElement;
  console.log("Root element:", rootHtmlElement.tagName);
  console.log("Root's children:", rootHtmlElement.children.length);

  const firstTaskItem = document.querySelector("#taskList .task");
  let currentNode = firstTaskItem;
  const pathToTop = [];
  while (currentNode) {
    pathToTop.push(currentNode.tagName);
    currentNode = currentNode.parentElement;
  }
  console.log("Path going upward:", pathToTop.join(" -> "));
}

// ---- OUTPUT ----
// Console: Root element: HTML
//          Root's children: 2
//          Path going upward: LI -> UL -> BODY -> HTML

// ---- ANSWER ----
// The DOM tree's root is document (with root element <html>); every element
// sits below it in a parent-child chain.
