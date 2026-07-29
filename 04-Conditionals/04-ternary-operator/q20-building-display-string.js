/* =============================================================
   04-Conditionals / 04-ternary-operator / Q20
   ============================================================= */

// ---- QUESTION ----
// Build a complete order status line using several ternaries together for
// pluralisation, a status label and a payment note.

// ---- EXPLANATION ----
// A single line often needs several small decisions: singular/plural, a label, a note.
// Keep a separate small ternary for each one, don't build one giant nested ternary.
// Storing each ternary in a variable first makes the template literal easier to read.
// This style keeps the code clean and makes debugging easier.

// ---- CODE ----
function buildOrderLine(itemCount, isPaid, isExpress) {
  const itemWord = itemCount === 1 ? "item" : "items";
  const paymentNote = isPaid ? "paid" : "payment pending";
  const speedNote = isExpress ? "express delivery" : "standard delivery";
  return `${itemCount} ${itemWord} | ${paymentNote} | ${speedNote}`;
}

console.log(buildOrderLine(1, true, false));
console.log(buildOrderLine(3, false, true));
console.log(buildOrderLine(0, false, false));
console.log(buildOrderLine(12, true, true));

// ---- OUTPUT ----
// 1 item | paid | standard delivery
// 3 items | payment pending | express delivery
// 0 items | payment pending | standard delivery
// 12 items | paid | express delivery

// ---- ANSWER ----
// Instead of one giant nested ternary, keep a separate small ternary in a
// variable for each decision, then combine them in a template literal.
