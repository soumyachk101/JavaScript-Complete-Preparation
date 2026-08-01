/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you turn a plain object into an array of `[key, value]` pairs, or
// just an array of its values, so you can use array methods like `map` and
// `forEach` on it?

// ---- EXPLANATION ----
// `Object.entries(obj)` returns an array of `[key, value]` pairs, one per
// own enumerable property. `Object.values(obj)` returns just the values in
// the same order. Both exist because plain objects are not iterable by
// default, but converting to an array unlocks the full array method
// toolkit for iteration, filtering, and transformation. Trap: property
// order follows JS's own key-ordering rules (integer-like keys first,
// then insertion order for the rest).

// ---- CODE ----
const productPrices = { apple: 40, banana: 20, cherry: 150 };

const entryPairs = Object.entries(productPrices);
console.log("Object.entries ->", entryPairs);

const justValues = Object.values(productPrices);
console.log("Object.values ->", justValues);

console.log("iterate entries with destructuring:");
for (const [productName, price] of entryPairs) {
  console.log(`  ${productName}: ${price}`);
}

const totalPrice = Object.values(productPrices).reduce(
  (sum, price) => sum + price,
  0
);
console.log("sum of all values ->", totalPrice);

// ---- OUTPUT ----
// Object.entries -> [ [ 'apple', 40 ], [ 'banana', 20 ], [ 'cherry', 150 ] ]
// Object.values -> [ 40, 20, 150 ]
// iterate entries with destructuring:
//   apple: 40
//   banana: 20
//   cherry: 150
// sum of all values -> 210

// ---- ANSWER ----
// `Object.entries()` gives `[key, value]` pairs and `Object.values()` gives
// just the values, both as real arrays so array methods can be used.
