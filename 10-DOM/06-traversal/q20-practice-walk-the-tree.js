/* =============================================================
   10-DOM / 06-traversal / Q20
   ============================================================= */

// ---- QUESTION ----
// PRACTICE: Walk a nested list and print its structure with indentation.

// ---- EXPLANATION ----
// This pulls the whole folder together: children to go down, recursion to handle
// nesting of any depth, and textContent read carefully so a parent's text does
// not swallow its children's text.
// The trick for a clean label is to read the element's own direct text nodes
// rather than textContent, which includes every descendant.
// A depth counter turns the recursion into readable indentation.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const reportLines = [];

  function ownTextOf(element) {
    return Array.from(element.childNodes)
      .filter(function (childNode) {
        return childNode.nodeType === Node.TEXT_NODE;
      })
      .map(function (textNode) {
        return textNode.textContent.trim();
      })
      .join(" ")
      .trim();
  }

  function describeBranch(element, depth) {
    const indent = "  ".repeat(depth);
    const label = ownTextOf(element) || "(no direct text)";
    reportLines.push(indent + "<" + element.tagName.toLowerCase() + "> " + label);

    Array.from(element.children).forEach(function (childElement) {
      describeBranch(childElement, depth + 1);
    });
  }

  describeBranch(document.getElementById("taskList"), 0);

  const reportText = reportLines.join("\n");
  document.getElementById("outputBox").textContent = reportText;
  console.log(reportText);
  console.log("lines printed:", reportLines.length);
}

// ---- OUTPUT ----
// Browser: #outputBox shows the indented tree -
//          <ul> (no direct text)
//            <li> Buy milk
//            <li> Write notes
//              <ul> (no direct text)
//                <li> Sub task one
//                <li> Sub task two
//            <li> Call the plumber
// Console: the same block, then "lines printed: 7"

// ---- ANSWER ----
// Recurse over element.children with a depth counter, and read only the direct
// text nodes so each line shows that element's own text.
