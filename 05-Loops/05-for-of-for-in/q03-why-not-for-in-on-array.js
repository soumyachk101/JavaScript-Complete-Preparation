/* =============================================================
   05-Loops / 05-for-of-for-in / Q03
   ============================================================= */

// ---- QUESTION ----
// Why should you NOT use `for...in` to loop over an array?

// ---- EXPLANATION ----
// Three reasons:
//   1) the index comes as a STRING, not a number — "0" + 1 becomes "01"
//   2) any extra property on the array also gets included in the loop
//   3) there's no guaranteed order (it practically works, but isn't in the spec)
// Use for...of or a classic for loop for arrays instead.

// ---- CODE ----
const priceList = [100, 200, 300];
priceList.discountCode = "SAVE10";      // a property can also be set on an array

console.log("using for...in:");
for (const key in priceList) {
  console.log("  key:", key, "| typeof key:", typeof key);
}

console.log("using for...of:");
for (const price of priceList) {
  console.log("  price:", price, "| typeof price:", typeof price);
}

// ---- OUTPUT ----
// using for...in:
//   key: 0 | typeof key: string
//   key: 1 | typeof key: string
//   key: 2 | typeof key: string
//   key: discountCode | typeof key: string
// using for...of:
//   price: 100 | typeof price: number
//   price: 200 | typeof price: number
//   price: 300 | typeof price: number

// ---- ANSWER ----
// for...in gives string indexes and includes extra properties. Use for...of for arrays.
