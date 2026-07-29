/* =============================================================
   12-ES6-Features / 03-template-literals / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you build a column-aligned text table with template literals plus
// padEnd and padStart?

// ---- EXPLANATION ----
// padEnd adds spaces on the right, which left-aligns text columns; padStart
// adds them on the left, which right-aligns numbers so the digits line up.
// Each row is a single template literal whose placeholders are already padded,
// so the widths are declared once and reused for the header and every row.
// This is the standard way to print a readable report to a terminal or log
// without pulling in a table library.
// The trap is that padStart and padEnd are string methods, so a number must go
// through String() or toFixed() first.

// ---- CODE ----
const rows = [
  { item: "Pen", quantity: 12, price: 5 },
  { item: "Notebook", quantity: 3, price: 45 },
  { item: "Stapler", quantity: 1, price: 120.5 },
];

const headerLine = `${"ITEM".padEnd(10)}${"QTY".padStart(5)}${"PRICE".padStart(9)}`;
console.log(headerLine);
console.log("-".repeat(headerLine.length));

for (const row of rows) {
  console.log(`${row.item.padEnd(10)}${String(row.quantity).padStart(5)}${row.price.toFixed(2).padStart(9)}`);
}

const totalValue = rows.reduce((sum, row) => sum + row.quantity * row.price, 0);
console.log("-".repeat(headerLine.length));
console.log(`${"TOTAL".padEnd(15)}${totalValue.toFixed(2).padStart(9)}`);

// ---- OUTPUT ----
// ITEM        QTY    PRICE
// ------------------------
// Pen          12     5.00
// Notebook      3    45.00
// Stapler       1   120.50
// ------------------------
// TOTAL             315.50

// ---- ANSWER ----
// Pad each placeholder before it lands in the template - padEnd for text,
// padStart for numbers - and remember to stringify numbers first.
