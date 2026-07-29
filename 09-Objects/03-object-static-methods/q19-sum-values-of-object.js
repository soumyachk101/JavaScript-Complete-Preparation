/* =============================================================
   09-Objects / 03-object-static-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you total up all numeric values stored in an object?

// ---- EXPLANATION ----
// Get an array of values with Object.values(), then add them up with reduce.
// Passing an initial value of 0 to reduce is essential — without it, an
// empty object throws a TypeError.
// Not checking if the values are numbers can lead to "10" + 5 becoming
// string concatenation.
// So it's safer to filter to only numbers first.

// ---- CODE ----
const cartPrices = { pen: 20, notebook: 150, bag: 899 };
const totalPrice = Object.values(cartPrices).reduce((runningTotal, price) => runningTotal + price, 0);
console.log("total =", totalPrice);

const messyData = { valid: 100, alsoValid: 50, label: "invoice", missing: null };
const safeTotal = Object.values(messyData)
  .filter((value) => typeof value === "number")
  .reduce((runningTotal, value) => runningTotal + value, 0);
console.log("safe total for messy data =", safeTotal);
console.log("for an empty object =", Object.values({}).reduce((a, b) => a + b, 0));

// ---- OUTPUT ----
// total = 1069
// safe total for messy data = 150
// for an empty object = 0

// ---- ANSWER ----
// Object.values + reduce(fn, 0); filtering to numbers avoids issues with mixed string data.
