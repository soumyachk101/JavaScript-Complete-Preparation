/* =============================================================
   10-DOM / 06-traversal / Q14
   ============================================================= */

// ---- QUESTION ----
// How many siblings does an element have?

// ---- EXPLANATION ----
// An element's siblings are its parent's other element children.
// So the count is parentElement.children.length minus one - minus the element
// itself, which is included in that list.
// You can also walk outward with nextElementSibling / previousElementSibling and
// count until you hit null, which is useful when you want the two directions
// separately ("3 items above this one").

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const middleTaskItem = document.getElementById("taskList").children[1];

  const siblingCount = middleTaskItem.parentElement.children.length - 1;
  console.log("total siblings:", siblingCount);

  let itemsBefore = 0;
  let previousItem = middleTaskItem.previousElementSibling;
  while (previousItem !== null) {
    itemsBefore = itemsBefore + 1;
    previousItem = previousItem.previousElementSibling;
  }

  let itemsAfter = 0;
  let nextItem = middleTaskItem.nextElementSibling;
  while (nextItem !== null) {
    itemsAfter = itemsAfter + 1;
    nextItem = nextItem.nextElementSibling;
  }

  console.log("items before it:", itemsBefore);
  console.log("items after it:", itemsAfter);
  console.log("before + after equals total?", itemsBefore + itemsAfter === siblingCount);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: total siblings: 2
//          items before it: 1
//          items after it: 1
//          before + after equals total? true

// ---- ANSWER ----
// parentElement.children.length - 1, or walk outward with the sibling properties
// until they return null.
