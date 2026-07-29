/* =============================================================
   07-Arrays / 01-array-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// Make a real copy of an array using slice() and another using the spread
// operator, then show that both copies are independent but only shallow.

// ---- EXPLANATION ----
// Calling slice() with no arguments gives a new copy of the whole array, and [...list]
// spread does exactly the same thing - both create a new array object.
// So pushing onto the copy doesn't change the original, and === returns false.
// Trap: this is a shallow copy - nested objects or arrays inside are still shared.
// If you need a deep copy, Node v22 has structuredClone(), which copies all the way down.

// ---- CODE ----
const originalPrices = [100, 200, 300];
const sliceCopy = originalPrices.slice();
const spreadCopy = [...originalPrices];

sliceCopy.push(400);
spreadCopy.push(500);

console.log("originalPrices ->", originalPrices);
console.log("sliceCopy ->", sliceCopy);
console.log("spreadCopy ->", spreadCopy);
console.log("slice is same ref ->", originalPrices === sliceCopy);
console.log("spread is same ref ->", originalPrices === spreadCopy);

const nestedOrders = [{ totalPrice: 50 }];
const shallowCopy = [...nestedOrders];
shallowCopy[0].totalPrice = 999;
console.log("shallow shared inner ->", nestedOrders[0].totalPrice);

const deepCopy = structuredClone(nestedOrders);
deepCopy[0].totalPrice = 1;
console.log("after deep copy original ->", nestedOrders[0].totalPrice);
console.log("deepCopy value ->", deepCopy[0].totalPrice);

// ---- OUTPUT ----
// originalPrices -> [ 100, 200, 300 ]
// sliceCopy -> [ 100, 200, 300, 400 ]
// spreadCopy -> [ 100, 200, 300, 500 ]
// slice is same ref -> false
// spread is same ref -> false
// shallow shared inner -> 999
// after deep copy original -> 999
// deepCopy value -> 1

// ---- ANSWER ----
// slice() and [...list] both create a new array, but shallow.
// To separate nested data you need structuredClone().
