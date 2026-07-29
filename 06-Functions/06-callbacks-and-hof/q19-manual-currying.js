/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q19
   ============================================================= */

// ---- QUESTION ----
// What is currying, and how do you manually convert a three-argument function into a chain of single-argument functions?

// ---- EXPLANATION ----
// Currying means taking a function that takes (a, b, c) and breaking it into (a)(b)(c).
// Each call returns a new function that remembers the earlier argument via closure.
// Why it's needed: some arguments can be fixed ahead of time to create a
// reusable specialized function, like addTax(0.1) then just passing the price.
// Common bug: missing a call somewhere in between - writing curriedAdd(1, 2)
// drops the 2, and you get a function back, not a number. Each argument must
// be given in its own separate parentheses.

// ---- CODE ----
function normalAdd(firstNumber, secondNumber, thirdNumber) {
  return firstNumber + secondNumber + thirdNumber;
}
console.log("normalAdd(1, 2, 3):", normalAdd(1, 2, 3));

function curriedAdd(firstNumber) {
  return function (secondNumber) {
    return function (thirdNumber) {
      return firstNumber + secondNumber + thirdNumber;
    };
  };
}
console.log("curriedAdd(1)(2)(3):", curriedAdd(1)(2)(3));

// same thing with arrows, much shorter
const curriedMultiply = (firstNumber) => (secondNumber) => (thirdNumber) => firstNumber * secondNumber * thirdNumber;
console.log("curriedMultiply(2)(3)(4):", curriedMultiply(2)(3)(4));

// the real benefit: fix the first argument once, reuse it
const addTenTo = curriedAdd(10);
console.log("addTenTo(5)(1):", addTenTo(5)(1));
console.log("addTenTo(20)(2):", addTenTo(20)(2));

const applyTaxRate = (taxRate) => (basePrice) => basePrice + basePrice * taxRate;
const applyFivePercentTax = applyTaxRate(0.05);
console.log("applyFivePercentTax(1000):", applyFivePercentTax(1000));
console.log("price list with tax:", [100, 200].map(applyFivePercentTax));

// the common mistake
console.log("typeof curriedAdd(1, 2):", typeof curriedAdd(1, 2));

// ---- OUTPUT ----
// normalAdd(1, 2, 3): 6
// curriedAdd(1)(2)(3): 6
// curriedMultiply(2)(3)(4): 24
// addTenTo(5)(1): 16
// addTenTo(20)(2): 32
// applyFivePercentTax(1000): 1050
// price list with tax: [ 105, 210 ]
// typeof curriedAdd(1, 2): function

// ---- ANSWER ----
// Currying: turning f(a, b, c) into f(a)(b)(c), arguments accumulate in a closure each time.
// Giving arguments with a comma in one spot drops the rest.
