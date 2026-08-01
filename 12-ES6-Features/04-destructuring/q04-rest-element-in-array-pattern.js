/* =============================================================
   12-ES6-Features / 04-destructuring / Q04
   ============================================================= */

// ---- QUESTION ----
// What does the rest element ...name do inside an array destructuring pattern?

// ---- EXPLANATION ----
// A rest element collects every remaining position into a brand new array, so
// you can split a list into a head and a tail in one statement.
// ES6 added it as the readable replacement for slice(1) style bookkeeping.
// The rest binding is always a real array, even when nothing is left over, so it
// is safe to call array methods on it immediately.
// Two traps: the rest element must be the last item in the pattern, and it may
// not carry a default value.

// ---- CODE ----
const monthlySales = [120, 95, 130, 88, 140];

// old way
const oldFirstMonth = monthlySales[0];
const oldRemaining = monthlySales.slice(1);
console.log("old way:", oldFirstMonth, oldRemaining);

// new way
const [firstMonth, ...remainingMonths] = monthlySales;
console.log("new way:", firstMonth, remainingMonths);
console.log("rest is a real array:", Array.isArray(remainingMonths));
console.log("rest total:", remainingMonths.reduce((sum, value) => sum + value, 0));

// rest can follow holes as well
const [, , ...fromThirdOnward] = monthlySales;
console.log("from third onward:", fromThirdOnward);

// when nothing is left, rest is an empty array, not undefined
const [singleValue, ...nothingLeft] = [7];
console.log("single value:", singleValue);
console.log("empty rest:", nothingLeft, nothingLeft.length);

// the rest binding is a copy - pushing to it does not touch the source
remainingMonths.push(0);
console.log("source length after push to rest:", monthlySales.length);

// ---- OUTPUT ----
// old way: 120 [ 95, 130, 88, 140 ]
// new way: 120 [ 95, 130, 88, 140 ]
// rest is a real array: true
// rest total: 453
// from third onward: [ 130, 88, 140 ]
// single value: 7
// empty rest: [] 0
// source length after push to rest: 5

// ---- ANSWER ----
// ...name gathers all remaining elements into a new array; it must be last in
// the pattern, takes no default, and is an empty array when nothing remains.
