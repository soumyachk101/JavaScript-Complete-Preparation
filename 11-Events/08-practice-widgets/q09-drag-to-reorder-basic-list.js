/* =============================================================
   11-Events / 08-practice-widgets / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you reorder list items with plain mouse events instead of the
// native drag-and-drop API?

// ---- EXPLANATION ----
// Track three states: mousedown on a row remembers which row is being
// dragged, mousemove over another row swaps the dragged row to sit before or
// after it, and mouseup ends the drag.
// The swap itself uses insertBefore, comparing the dragged row's position
// against the row currently under the pointer to decide where it lands.
// The trap is reading positions only on mouseup - doing the DOM move live on
// mousemove is what makes the reorder feel immediate instead of jumping at
// the end.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const dragList = document.getElementById("dragList");
  let draggedRow = null;

  dragList.addEventListener("mousedown", function (mousedownEvent) {
    const row = mousedownEvent.target.closest(".drag-item");
    if (row === null) {
      return;
    }
    draggedRow = row;
    console.log("started dragging:", draggedRow.dataset.dragId);
  });

  dragList.addEventListener("mousemove", function (mousemoveEvent) {
    if (draggedRow === null) {
      return;
    }
    const overRow = mousemoveEvent.target.closest(".drag-item");
    if (overRow === null || overRow === draggedRow) {
      return;
    }
    dragList.insertBefore(draggedRow, overRow);
    console.log("moved", draggedRow.dataset.dragId, "before", overRow.dataset.dragId);
  });

  document.addEventListener("mouseup", function () {
    if (draggedRow !== null) {
      console.log("dropped:", draggedRow.dataset.dragId);
      draggedRow = null;
    }
  });

  const rowOne = dragList.querySelector('[data-drag-id="g1"]');
  const rowThree = dragList.querySelector('[data-drag-id="g3"]');
  rowOne.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  rowThree.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }));
  document.dispatchEvent(new MouseEvent("mouseup"));
  console.log("new order:", Array.from(dragList.children).map(function (row) { return row.dataset.dragId; }).join(", "));
}

// ---- OUTPUT ----
// Browser: dragging row G1 over row G3 moves it there live, before the drop even happens.
// Console: started dragging: g1
//          moved g1 before g3
//          dropped: g1
//          new order: g2, g1, g3

// ---- ANSWER ----
// mousedown marks the dragged row, mousemove moves it in the DOM as the
// pointer passes other rows, and mouseup just clears the tracked row.
