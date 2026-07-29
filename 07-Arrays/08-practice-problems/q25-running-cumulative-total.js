/* =============================================================
   07-Arrays / 08-practice-problems / Q25
   ============================================================= */

// ---- QUESTION ----
// Turn [1, 2, 3, 4] into its running total [1, 3, 6, 10], where each output is
// the sum of everything up to and including that position. These are also called
// prefix sums. What are they actually good for?

// ---- EXPLANATION ----
// Keep one variable holding the total so far, add each element to it, and push a
// copy of the total. That is one pass, O(n).
// Doing it with map plus slice - summing list.slice(0, index + 1) each time - looks
// tidier but recomputes the whole prefix on every step, making it O(n^2). On a
// long array that is the difference between instant and unusable.
// The reason prefix sums matter: once you have them, the sum of any range
// [from..to] is one subtraction, prefix[to] - prefix[from - 1], instead of a loop.
// Edge case: an empty array yields an empty array, and the output always has
// exactly the same length as the input.

// ---- CODE ----
function runningTotal(numberList) {
  let total = 0;
  return numberList.map(function (currentNumber) {
    total += currentNumber;
    return total;
  });
}

const numbers = [1, 2, 3, 4];
console.log("Step 1 - numbers ->", numbers);
console.log("Step 2 - running total ->", runningTotal(numbers));

// The reduce spelling of the same thing:
const withReduce = numbers.reduce(function (accumulated, currentNumber) {
  const previousTotal = accumulated.length === 0 ? 0 : accumulated[accumulated.length - 1];
  accumulated.push(previousTotal + currentNumber);
  return accumulated;
}, []);
console.log("Step 3 - reduce version ->", withReduce);

// The O(n^2) version - same answer, far more work:
const withSliceSum = numbers.map(function (unusedValue, index) {
  return numbers.slice(0, index + 1).reduce(function (runningSum, currentNumber) {
    return runningSum + currentNumber;
  }, 0);
});
console.log("Step 4 - slice-based version, same result ->", withSliceSum);

console.log("Step 5 - with negatives ->", runningTotal([5, -2, 7, -10]));
console.log("Step 6 - single element ->", runningTotal([9]));
console.log("Step 7 - empty array ->", runningTotal([]));
console.log("Step 8 - output length always matches input ->", runningTotal(numbers).length === numbers.length);

// Why prefix sums are worth building: any range sum becomes one subtraction.
const dailySales = [120, 80, 200, 50, 300, 90];
const prefixSums = runningTotal(dailySales);
console.log("Step 9 - daily sales ->", dailySales);
console.log("Step 10 - prefix sums ->", prefixSums);

function rangeSum(prefix, fromIndex, toIndex) {
  return prefix[toIndex] - (fromIndex === 0 ? 0 : prefix[fromIndex - 1]);
}
console.log("Step 11 - sales for days 2..4 in one subtraction ->", rangeSum(prefixSums, 2, 4));
console.log("Step 12 - checked the slow way ->", dailySales.slice(2, 5).reduce(function (runningSum, currentSale) {
  return runningSum + currentSale;
}, 0));

// A running balance is the same idea with signed amounts:
const transactions = [500, -120, -80, 250];
console.log("Step 13 - running account balance ->", runningTotal(transactions));

// ---- OUTPUT ----
// Step 1 - numbers -> [ 1, 2, 3, 4 ]
// Step 2 - running total -> [ 1, 3, 6, 10 ]
// Step 3 - reduce version -> [ 1, 3, 6, 10 ]
// Step 4 - slice-based version, same result -> [ 1, 3, 6, 10 ]
// Step 5 - with negatives -> [ 5, 3, 10, 0 ]
// Step 6 - single element -> [ 9 ]
// Step 7 - empty array -> []
// Step 8 - output length always matches input -> true
// Step 9 - daily sales -> [ 120, 80, 200, 50, 300, 90 ]
// Step 10 - prefix sums -> [ 120, 200, 400, 450, 750, 840 ]
// Step 11 - sales for days 2..4 in one subtraction -> 550
// Step 12 - checked the slow way -> 550
// Step 13 - running account balance -> [ 500, 380, 300, 550 ]

// ---- ANSWER ----
// Carry one total variable through a map and push it each step - one pass, O(n).
// With prefix sums, any range sum is prefix[to] - prefix[from - 1].
