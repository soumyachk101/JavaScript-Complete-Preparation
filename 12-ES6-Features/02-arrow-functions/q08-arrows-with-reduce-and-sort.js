/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q08
   ============================================================= */

// ---- QUESTION ----
// How do arrow functions read inside reduce and sort, which both take
// two-parameter callbacks?

// ---- EXPLANATION ----
// reduce takes (accumulator, element) and must return the next accumulator, so a
// concise arrow expresses it in one line: (total, price) => total + price.
// sort takes (left, right) and must return a negative number, zero or a positive
// number; for numbers the arrow (left, right) => left - right does it.
// Two parameters means the parentheses are mandatory.
// Two traps: reduce with no initial value throws on an empty array, and sort
// mutates the array in place and compares as text unless you pass a comparator.

// ---- CODE ----
const invoiceAmounts = [40, 15, 100, 25];

const total = invoiceAmounts.reduce((runningTotal, amount) => runningTotal + amount, 0);
const highest = invoiceAmounts.reduce((best, amount) => (amount > best ? amount : best), 0);
const sortedAscending = [...invoiceAmounts].sort((left, right) => left - right);
const sortedAsText = [...invoiceAmounts].sort();

console.log("amounts        :", invoiceAmounts);
console.log("reduce total   :", total);
console.log("reduce highest :", highest);
console.log("sort with arrow:", sortedAscending);
console.log("sort by default:", sortedAsText);

// ---- OUTPUT ----
// amounts        : [ 40, 15, 100, 25 ]
// reduce total   : 180
// reduce highest : 100
// sort with arrow: [ 15, 25, 40, 100 ]
// sort by default: [ 100, 15, 25, 40 ]

// ---- ANSWER ----
// Both take two parameters, so use parentheses: (total, item) => total + item for
// reduce and (left, right) => left - right for a numeric sort.
