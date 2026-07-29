/* =============================================================
   08-Strings / 08-practice-problems / Q28
   ============================================================= */

// ---- QUESTION ----
// Write a function that renders rows of data as a fixed-width text table using
// padEnd and padStart so every column lines up.

// ---- EXPLANATION ----
// First measure: for each column, the width is the length of the longest cell
// in that column, header included.
// Then render: padEnd pushes text columns to the left and padStart pushes
// number columns to the right, which is how printed tables normally read.
// Trap 1: pad only works on strings, so every cell needs String(cell) before
// padding — a raw number has no padEnd method.
// Trap 2: padEnd on the final column leaves invisible trailing spaces, so
// trimEnd each finished line.

// ---- CODE ----
function formatTable(headerRow, dataRows) {
  const allRows = [headerRow, ...dataRows];
  const columnWidths = headerRow.map((headerCell, columnIndex) =>
    Math.max(...allRows.map((row) => String(row[columnIndex]).length))
  );
  const isNumericColumn = headerRow.map((headerCell, columnIndex) =>
    dataRows.every((row) => typeof row[columnIndex] === "number")
  );

  function renderRow(row) {
    return row
      .map((cell, columnIndex) =>
        isNumericColumn[columnIndex]
          ? String(cell).padStart(columnWidths[columnIndex])
          : String(cell).padEnd(columnWidths[columnIndex])
      )
      .join("  ")
      .trimEnd();
  }

  const separatorRow = columnWidths.map((width) => "-".repeat(width)).join("  ");
  return [renderRow(headerRow), separatorRow, ...dataRows.map(renderRow)].join("\n");
}

console.log(
  "Test 1:\n" +
    formatTable(
      ["Product", "Qty", "Price"],
      [
        ["Keyboard", 3, 49.99],
        ["Monitor", 12, 199.5],
        ["USB Cable", 105, 7.25]
      ]
    )
);
console.log(
  "Test 2:\n" +
    formatTable(
      ["Language", "Year"],
      [
        ["JavaScript", 1995],
        ["Go", 2009]
      ]
    )
);
console.log("Test 3:\n" + formatTable(["City"], [["Dhaka"], ["Amsterdam"]]));

// ---- OUTPUT ----
// Test 1:
// Product    Qty  Price
// ---------  ---  -----
// Keyboard     3  49.99
// Monitor     12  199.5
// USB Cable  105   7.25
// Test 2:
// Language    Year
// ----------  ----
// JavaScript  1995
// Go          2009
// Test 3:
// City
// ---------
// Dhaka
// Amsterdam

// ---- ANSWER ----
// Measure the widest cell per column, then padEnd text and padStart numbers to
// that width; String(cell) first and trimEnd the line.
