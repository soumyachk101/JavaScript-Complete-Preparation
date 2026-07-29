/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does `if (quantity)` break when zero is a legitimate value?

// ---- EXPLANATION ----
// 0 is falsy, so the block is skipped even though zero was a real, deliberate
// value. The same happens with an empty string in a text field.
// When zero or "" are valid, test for existence instead: value !== undefined,
// or the shorter value != null which covers null and undefined together.

// ---- CODE ----
function reportStockBroken(quantity) {
  if (quantity) return "in stock: " + quantity;
  return "no quantity provided";
}

function reportStockFixed(quantity) {
  if (quantity != null) return "in stock: " + quantity;
  return "no quantity provided";
}

for (const currentQuantity of [5, 0, undefined]) {
  console.log(
    String(currentQuantity).padEnd(10),
    "| broken:", reportStockBroken(currentQuantity).padEnd(22),
    "| fixed:", reportStockFixed(currentQuantity)
  );
}

// ---- OUTPUT ----
// 5          | broken: in stock: 5            | fixed: in stock: 5
// 0          | broken: no quantity provided   | fixed: in stock: 0
// undefined  | broken: no quantity provided   | fixed: no quantity provided

// ---- ANSWER ----
// 0 is falsy, so use `value != null` (or an explicit undefined check) when zero
// is a valid value.
