/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you get a row number as well as the key and value while looping?

// ---- EXPLANATION ----
// Object.entries() gives pairs, and calling .entries() on that array wraps each
// pair again as [index, [key, value]]. A nested pattern unpacks all three at once.
// Real-world use: numbering rows while printing a settings table or a report.
// Common trap: the nesting depth must match exactly - one missing bracket level
// and you end up printing the whole pair array instead of the key.

// ---- CODE ----
const inventoryCount = { pens: 120, notebooks: 45, staplers: 8 };

for (const [rowIndex, [itemName, itemCount]] of Object.entries(inventoryCount).entries()) {
  console.log("row", rowIndex + 1, "-", itemName, "=", itemCount);
}

// The same nesting also works inside array callbacks.
const summaryLines = Object.entries(inventoryCount).map(
  ([itemName, itemCount], rowIndex) => rowIndex + ":" + itemName + ":" + itemCount
);
console.log("summaryLines:", summaryLines);

// Wrong nesting depth - itemName receives the whole pair.
for (const [rowIndex, itemPair] of Object.entries(inventoryCount).entries()) {
  console.log("flat form:", rowIndex, itemPair);
  break;
}

// ---- OUTPUT ----
// row 1 - pens = 120
// row 2 - notebooks = 45
// row 3 - staplers = 8
// summaryLines: [ '0:pens:120', '1:notebooks:45', '2:staplers:8' ]
// flat form: 0 [ 'pens', 120 ]

// ---- ANSWER ----
// Chain .entries() on the entries array and destructure [index, [key, value]];
// the bracket depth has to match the data exactly.
