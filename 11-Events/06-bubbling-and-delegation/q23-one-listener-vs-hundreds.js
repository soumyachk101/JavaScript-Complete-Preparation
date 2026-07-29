/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q23
   ============================================================= */

// ---- QUESTION ----
// What is the performance argument for one delegated listener over one
// listener per element?

// ---- EXPLANATION ----
// Every listener is an object the browser keeps alive, plus a closure holding
// on to whatever variables it captured. Attaching one per cell in a large grid
// costs memory and slows down the loop that creates the grid.
// One delegated listener is a single object no matter how many children exist,
// and it keeps working while rows are added and removed.
// The trap is over-reading this: for three buttons the difference is noise.
// Delegation wins on maintainability first, and on memory at real scale.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const gridContainer = document.getElementById("gridContainer");
  const gridCells = gridContainer.querySelectorAll(".grid-cell");

  let perCellListenerCount = 0;
  gridCells.forEach(function (gridCell) {
    gridCell.addEventListener("mouseover", function () {
      console.log("per cell listener");
    });
    perCellListenerCount = perCellListenerCount + 1;
  });

  gridContainer.addEventListener("click", function (clickEvent) {
    const gridCell = clickEvent.target.closest(".grid-cell");
    if (gridCell === null) {
      return;
    }
    console.log("delegated handler for cell", gridCell.dataset.cell);
  });

  console.log("cells:", gridCells.length);
  console.log("the naive way needed listeners:", perCellListenerCount);
  console.log("the delegated way needed listeners:", 1);
  gridCells[0].click();
  gridCells[11].click();
}

// ---- OUTPUT ----
// Browser: every cell in the grid responds through the single click listener.
// Console: cells: 12
//          the naive way needed listeners: 12
//          the delegated way needed listeners: 1
//          delegated handler for cell 0
//          delegated handler for cell 11

// ---- ANSWER ----
// Delegation keeps the listener count at one whatever the child count is, which saves
// memory and removes all the wiring work.
