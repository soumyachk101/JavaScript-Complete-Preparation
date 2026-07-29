/* =============================================================
   05-Loops / 05-for-of-for-in / Q12
   ============================================================= */

// ---- QUESTION ----
// Can you pull specific properties out of each object right in the for...of header?

// ---- EXPLANATION ----
// Yes - object destructuring works anywhere a variable is declared, including
// the loop header. Writing for (const { name, price } of products) creates two
// fresh variables on every pass instead of repeating currentProduct.name.
// You can rename with a colon and give defaults with an equals sign.
// A property that is missing simply becomes undefined, or the default value.

// ---- CODE ----
const productList = [
  { name: "Keyboard", price: 1500, stock: 12 },
  { name: "Monitor", price: 9800, stock: 3 },
  { name: "Cable", price: 250 }
];

for (const { name, price } of productList) {
  console.log(name, "sells for", price);
}

for (const { name: productName, stock = 0 } of productList) {
  console.log(productName, "has stock", stock);
}

// ---- OUTPUT ----
// Keyboard sells for 1500
// Monitor sells for 9800
// Cable sells for 250
// Keyboard has stock 12
// Monitor has stock 3
// Cable has stock 0

// ---- ANSWER ----
// Yes - for (const { name, price } of products) destructures each element, and
// name: alias plus = default let you rename and cover missing properties.
