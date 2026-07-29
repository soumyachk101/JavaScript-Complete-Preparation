/* =============================================================
   08-Strings / 02-search-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between search() and indexOf()?

// ---- EXPLANATION ----
// indexOf() only searches for a plain string and supports a fromIndex.
// search() searches with a regex but doesn't take a start position — its
// second argument is ignored.
// The trap: passing a regex to indexOf() converts it to a string, so you
// get -1. Use search() when you need a pattern, and indexOf() when you
// need a simple word and a position.

// ---- CODE ----
const priceLine = "price is 30 dollars and 40 taka";

console.log("line ->", priceLine);
console.log("search regex digit ->", priceLine.search(/[0-9]+/));
console.log("indexOf with regex ->", priceLine.indexOf(/[0-9]+/));
console.log("indexOf with string ->", priceLine.indexOf("30"));
console.log("indexOf from 12 ->", priceLine.indexOf("0", 12));
console.log("search ignores 2nd arg ->", priceLine.search(/[0-9]+/, 12));

// ---- OUTPUT ----
// line -> price is 30 dollars and 40 taka
// search regex digit -> 9
// indexOf with regex -> -1
// indexOf with string -> 9
// indexOf from 12 -> 25
// search ignores 2nd arg -> 9

// ---- ANSWER ----
// search() works with a regex but ignores fromIndex; indexOf() is the opposite — a string plus fromIndex.
