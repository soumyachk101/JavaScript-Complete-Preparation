/* =============================================================
   07-Arrays / 03-search-and-check / Q09
   ============================================================= */

// ---- QUESTION ----
// Use find() to get the first number greater than a target price, and show what
// find() returns when no element satisfies the condition.

// ---- EXPLANATION ----
// find() takes a predicate function and returns the first ELEMENT for which it's true.
// If no element matches, it returns undefined - not -1, because it isn't returning an index.
// It stops as soon as the first match is found, and doesn't check the remaining elements.
// Trap: accessing a property directly on undefined throws a TypeError.
// So always guard the result with optional chaining or an if check.

// ---- CODE ----
const orderAmounts = [250, 900, 1500, 400, 2200];
const targetPrice = 1000;

console.log("Step 1 - order amounts:", orderAmounts);
console.log("Step 2 - target price:", targetPrice);

const firstBigOrder = orderAmounts.find((amount) => amount > targetPrice);
console.log("Step 3 - first order above target:", firstBigOrder);

const firstHugeOrder = orderAmounts.find((amount) => amount > 50000);
console.log("Step 4 - first order above 50000:", firstHugeOrder);
console.log("Step 5 - was anything found?", firstHugeOrder !== undefined);

let visitedCount = 0;
const firstEvenAmount = orderAmounts.find((amount) => {
  visitedCount = visitedCount + 1;
  return amount % 2 === 0 && amount > 500;
});
console.log("Step 6 - first even amount above 500:", firstEvenAmount);
console.log("Step 7 - elements visited before stopping:", visitedCount);

try {
  console.log("Step 8 - reading a property of undefined result...");
  console.log(firstHugeOrder.toFixed(2));
} catch (searchError) {
  console.log("Step 9 - caught error:", searchError.message);
}

console.log("Step 10 - safe read with optional chaining:", firstHugeOrder?.toFixed(2));

// ---- OUTPUT ----
// Step 1 - order amounts: [ 250, 900, 1500, 400, 2200 ]
// Step 2 - target price: 1000
// Step 3 - first order above target: 1500
// Step 4 - first order above 50000: undefined
// Step 5 - was anything found? false
// Step 6 - first even amount above 500: 900
// Step 7 - elements visited before stopping: 2
// Step 8 - reading a property of undefined result...
// Step 9 - caught error: Cannot read properties of undefined (reading 'toFixed')
// Step 10 - safe read with optional chaining: undefined

// ---- ANSWER ----
// find() returns the first matching ELEMENT, or undefined if not found, and stops immediately.
// Guard the result with an undefined check or optional chaining before using it.
