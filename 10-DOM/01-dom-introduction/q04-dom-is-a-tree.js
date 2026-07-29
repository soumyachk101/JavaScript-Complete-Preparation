/* =============================================================
   10-DOM / 01-dom-introduction / Q04
   ============================================================= */

// ---- QUESTION ----
// Why is the DOM called a "tree", and who is the root of that tree?

// ---- BEKKHA (Bangla) ----
// HTML-e tag-er bhitor tag thake, tai structure-ta parent -> child chain
// hoye jay -> setai tree.
// Root holo `document`, tar niche <html>, tarpor <head> ar <body>.
// Ei chain bujhle traversal (parent, children, sibling) shohoj lage.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const rootHtmlElement = document.documentElement;
  console.log("Root element:", rootHtmlElement.tagName);
  console.log("Root-er children:", rootHtmlElement.children.length);

  const firstTaskItem = document.querySelector("#taskList .task");
  let currentNode = firstTaskItem;
  const pathToTop = [];
  while (currentNode) {
    pathToTop.push(currentNode.tagName);
    currentNode = currentNode.parentElement;
  }
  console.log("Uporer dike path:", pathToTop.join(" -> "));
}

// ---- OUTPUT ----
// Console: Root element: HTML
//          Root-er children: 2
//          Uporer dike path: LI -> UL -> BODY -> HTML

// ---- UTTOR (short answer) ----
// DOM tree-r root holo document (element root <html>), sob element tar
// niche parent-child chain-e boshe.
