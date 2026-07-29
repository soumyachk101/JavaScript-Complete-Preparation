/* =============================================================
   07-Arrays / 05-reduce / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you compute sum, count and max in a single reduce() pass?

// ---- EXPLANATION ----
// Using an OBJECT as the accumulator lets you track several things at once.
// It traverses the array only once, so it's more efficient than running three separate loops.
// Don't forget to give a starting value for every field in the initial value.
// Trap: if the object gets too large, the code becomes hard to read - in that case separate loops may be better.

// ---- CODE ----
const dailySales = [1200, 850, 2300, 640, 1750];

const salesSummary = dailySales.reduce(function (summary, currentSale) {
  summary.total = summary.total + currentSale;
  summary.count = summary.count + 1;
  summary.highest = Math.max(summary.highest, currentSale);
  return summary;
}, { total: 0, count: 0, highest: -Infinity });

salesSummary.average = salesSummary.total / salesSummary.count;

console.log("total ->", salesSummary.total);
console.log("count ->", salesSummary.count);
console.log("highest ->", salesSummary.highest);
console.log("average ->", salesSummary.average);

// ---- OUTPUT ----
// total -> 6740
// count -> 5
// highest -> 2300
// average -> 1348

// ---- ANSWER ----
// Using an object accumulator lets you get the sum, count, and max all in one pass.
