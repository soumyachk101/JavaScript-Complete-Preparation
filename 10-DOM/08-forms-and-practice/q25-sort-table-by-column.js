/* =============================================================
   10-DOM / 08-forms-and-practice / Q25
   ============================================================= */

// ---- QUESTION ----
// How do you sort a table when a column header is clicked?

// ---- EXPLANATION ----
// Rows are not an array, so `Array.from(tableBody.rows)` first — only then can
// you call `.sort()`.
// Cell text is always a string, so a numeric column must be compared with
// `Number(...)`; sorting "8, 42, 117" as text puts 117 before 8.
// The `data-type` attribute on each `<th>` says which comparison to use.
// Appending an existing row MOVES it — no need to delete the old rows first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const dataTableElement = document.getElementById("dataTable");
  const tableBodyElement = dataTableElement.tBodies[0];

  dataTableElement.querySelectorAll("th").forEach(function (headerCell) {
    headerCell.addEventListener("click", function (clickEvent) {
      const columnIndex = Number(clickEvent.currentTarget.dataset.column);
      const isNumeric = clickEvent.currentTarget.dataset.type === "number";

      const sortedRows = Array.from(tableBodyElement.rows).sort(function (firstRow, secondRow) {
        const firstText = firstRow.cells[columnIndex].textContent.trim();
        const secondText = secondRow.cells[columnIndex].textContent.trim();
        return isNumeric ? Number(firstText) - Number(secondText) : firstText.localeCompare(secondText);
      });

      sortedRows.forEach(function (sortedRow) { tableBodyElement.appendChild(sortedRow); });
      console.log("sorted by", clickEvent.currentTarget.textContent, "->",
        sortedRows.map(function (sortedRow) { return sortedRow.cells[columnIndex].textContent; }).join(", "));
    });
  });

  dataTableElement.querySelectorAll("th")[1].click();
}

// ---- OUTPUT ----
// Browser: the table reorders by Score, lowest first; clicking "Name" sorts
//          it alphabetically instead.
// Console: sorted by Score -> 8, 42, 65, 117

// ---- ANSWER ----
// `Array.from(tbody.rows).sort(...)` then re-append; convert with `Number()` for numeric columns.
