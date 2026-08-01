/* =============================================================
   11-Events / 08-practice-widgets / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you sort a table's rows by clicking a column header?

// ---- EXPLANATION ----
// One delegated listener on the header row reads which column was clicked
// via data-column, finds that column's index among the headers, then reads
// the matching cell text out of every body row to sort by.
// Clicking the same header again should reverse the order, so a small
// direction flag is tracked per click rather than always sorting ascending.
// The trap is sorting the text values as strings when the column is numeric -
// "9" then sorts after "10" alphabetically; parsing to a number first avoids
// that.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const sortableTable = document.getElementById("sortableTable");
  const headerRow = sortableTable.querySelector("thead tr");
  const tableBody = sortableTable.querySelector("tbody");
  const headers = Array.from(headerRow.children);
  let sortAscending = true;

  headerRow.addEventListener("click", function (clickEvent) {
    const header = clickEvent.target.closest("th");
    if (header === null) {
      return;
    }
    const columnIndex = headers.indexOf(header);
    const rows = Array.from(tableBody.children);

    rows.sort(function (rowA, rowB) {
      const cellA = rowA.children[columnIndex].textContent;
      const cellB = rowB.children[columnIndex].textContent;
      const numberA = Number(cellA);
      const numberB = Number(cellB);
      const compared = isNaN(numberA) ? cellA.localeCompare(cellB) : numberA - numberB;
      return sortAscending ? compared : -compared;
    });

    rows.forEach(function (row) {
      tableBody.appendChild(row);
    });
    console.log("sorted by", header.dataset.column, sortAscending ? "ascending" : "descending");
    sortAscending = !sortAscending;
  });

  sortableTable.querySelector('[data-column="score"]').click();
}

// ---- OUTPUT ----
// Browser: clicking the "Score" header reorders the rows from lowest to highest score.
// Console: sorted by score ascending

// ---- ANSWER ----
// Read the column index from the clicked header, sort the body rows by that
// cell's numeric or text value, and flip the direction on each click.
