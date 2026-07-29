/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q02
   ============================================================= */

// ---- QUESTION ----
// Destructure only the first two items out of a five item array and show that
// the remaining items are simply ignored, not lost from the original array.

// ---- EXPLANATION ----
// With destructuring you take as many variables as you want, the rest are simply left alone.
// JS doesn't throw an error, because the pattern is fine as long as it matches "at least" that much.
// This is very useful when you only need the top 2 or first item.
// Trap: the elements aren't removed from the array, you're just not capturing them.

// ---- CODE ----
const monthlySalesReport = [1200, 950, 800, 640, 310];

console.log("Step 1 - full report:", monthlySalesReport);
console.log("Step 2 - total items:", monthlySalesReport.length);

const [topSeller, runnerUpSeller] = monthlySalesReport;
console.log("Step 3 - topSeller     :", topSeller);
console.log("Step 3 - runnerUpSeller:", runnerUpSeller);

// Only want the first one? Just provide one variable.
const [highestSaleOnly] = monthlySalesReport;
console.log("Step 4 - highestSaleOnly:", highestSaleOnly);

console.log("Step 5 - array is still complete:", monthlySalesReport);
console.log("Step 5 - length still:", monthlySalesReport.length);

// ---- OUTPUT ----
// Step 1 - full report: [ 1200, 950, 800, 640, 310 ]
// Step 2 - total items: 5
// Step 3 - topSeller     : 1200
// Step 3 - runnerUpSeller: 950
// Step 4 - highestSaleOnly: 1200
// Step 5 - array is still complete: [ 1200, 950, 800, 640, 310 ]
// Step 5 - length still: 5

// ---- ANSWER ----
// Fewer variables means the remaining elements are ignored, no error occurs.
// The original array stays intact, nothing gets deleted.
