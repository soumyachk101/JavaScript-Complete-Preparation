/* =============================================================
   09-Objects / 02-methods-and-this / Q12
   ============================================================= */

// ---- QUESTION ----
// How does bind() let you pre-fill arguments (partial application)?

// ---- EXPLANATION ----
// Calling bind(thisValue, arg1, arg2) locks those arguments in ahead of time.
// Whatever arguments you pass later fill the remaining positions.
// This is called partial application — turning a general function into a
// specialized one. If you don't need this, passing null first also works.

// ---- CODE ----
function applyDiscount(discountPercent, originalPrice) {
  return originalPrice - (originalPrice * discountPercent) / 100;
}

const tenPercentOff = applyDiscount.bind(null, 10);
const halfPriceOff = applyDiscount.bind(null, 50);

console.log("full function =", applyDiscount(10, 1000));
console.log("10% preset =", tenPercentOff(1000));
console.log("50% preset =", halfPriceOff(1000));
console.log("preset arg count =", tenPercentOff.length);

// ---- OUTPUT ----
// full function = 900
// 10% preset = 900
// 50% preset = 500
// preset arg count = 1

// ---- ANSWER ----
// Passing extra arguments to bind pre-fills them — this is partial application.
