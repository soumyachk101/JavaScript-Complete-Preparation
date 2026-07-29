/* =============================================================
   08-Strings / 04-transform-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// How does padEnd() help you print a neat two-column table in the terminal?

// ---- EXPLANATION ----
// padEnd(targetLength, padText) adds padding to the RIGHT side, which keeps
// every label the same width so the second column lines up.
// Labels get padEnd (text reads left to right) while numbers usually get
// padStart so their digits line up on the right.
// Trap: pick a target length larger than your longest label, otherwise the
// long rows will not pad at all and the column breaks.

// ---- CODE ----
const cartItems = [
  { label: "Coffee", price: 4.5 },
  { label: "Sandwich", price: 12 },
  { label: "Tea", price: 3.25 },
];

for (const item of cartItems) {
  const paddedLabel = item.label.padEnd(12, ".");
  const paddedPrice = item.price.toFixed(2).padStart(7, " ");
  console.log(paddedLabel + paddedPrice);
}

console.log("label width ->", "Coffee".padEnd(12, ".").length);
console.log("raw padEnd  ->", JSON.stringify("Tea".padEnd(8)));

// ---- OUTPUT ----
// Coffee......   4.50
// Sandwich....  12.00
// Tea.........   3.25
// label width -> 12
// raw padEnd  -> "Tea     "

// ---- ANSWER ----
// padEnd() pads on the right and keeps text columns aligned; pair it with
// padStart() on numbers so digits line up on the other edge.
