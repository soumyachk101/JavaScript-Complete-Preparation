/* =============================================================
   07-Arrays / 03-search-and-check / Q09
   ============================================================= */

// ---- QUESTION ----
// Use find() to get the first number greater than a target price, and show what
// find() returns when no element satisfies the condition.

// ---- BEKKHA (Bangla) ----
// find() ekta predicate function ney ar prothom je element true kore, sei ELEMENT dey.
// Kono element match na korle undefined dey - -1 noy, karon eta index dey na.
// Prothom match paowa matroi thame, baki element gulo ar check kore na.
// Trap: undefined-er upor sorasori property access korle TypeError hoy.
// Tai result-ke sob somoy optional chaining ba if diye guard kore nite hobe.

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

// ---- UTTOR (short answer) ----
// find() prothom matching ELEMENT dey, na pele undefined dey ar sathe sathe thame.
// Result use korar age undefined check ba optional chaining lagabe.
