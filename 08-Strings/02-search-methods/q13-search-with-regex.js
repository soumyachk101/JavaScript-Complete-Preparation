/* =============================================================
   08-Strings / 02-search-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the search() method find a pattern and what does it return?

// ---- EXPLANATION ----
// search() returns the index of the first match of a regex pattern, or -1 if not found.
// It's not for a fixed word — it's for when you need to search for a
// pattern (like any digit).
// The trap: search() doesn't accept a fromIndex, so you can't do a partial
// scan. The return type is a number, so like indexOf, check it with === -1.

// ---- CODE ----
const invoiceLine = "Invoice total is 4500 taka";

console.log("line ->", invoiceLine);
console.log("first digit at ->", invoiceLine.search(/[0-9]/));
console.log("first number group at ->", invoiceLine.search(/[0-9]+/));
console.log("word total at ->", invoiceLine.search(/total/));
console.log("missing pattern ->", invoiceLine.search(/[!@#]/));

// ---- OUTPUT ----
// line -> Invoice total is 4500 taka
// first digit at -> 17
// first number group at -> 17
// word total at -> 8
// missing pattern -> -1

// ---- ANSWER ----
// search() gives the index of the first regex match, or -1 if not found.
