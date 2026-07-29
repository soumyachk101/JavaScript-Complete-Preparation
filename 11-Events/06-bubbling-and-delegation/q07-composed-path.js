/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q07
   ============================================================= */

// ---- QUESTION ----
// What does event.composedPath() give you?

// ---- EXPLANATION ----
// composedPath() returns the whole route the event will travel, as an array
// ordered from the target outwards: target, ancestors, body, html, document,
// window. The capture phase walks that array backwards, the bubble phase walks
// it forwards.
// It is the easiest way to SEE the propagation path instead of imagining it.
// The trap: call it while the event is being handled - after handling finishes
// it returns an empty array.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const innerButton = document.getElementById("innerButton");

  function describeNode(pathNode) {
    if (pathNode === document) {
      return "document";
    }
    if (pathNode === window) {
      return "window";
    }
    if (pathNode.id) {
      return pathNode.nodeName.toLowerCase() + "#" + pathNode.id;
    }
    return pathNode.nodeName.toLowerCase();
  }

  innerButton.addEventListener("click", function (clickEvent) {
    const pathNames = clickEvent.composedPath().map(describeNode);
    console.log("path length:", pathNames.length);
    console.log("path:", pathNames.join(" -> "));
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visible; the console prints the route of the click.
// Console: path length: 8
//          path: button#innerButton -> div#middleBox -> div#outerBox -> section -> body -> html -> document -> window

// ---- ANSWER ----
// composedPath() is the live list of nodes the event visits, from the target all the
// way out to window.
