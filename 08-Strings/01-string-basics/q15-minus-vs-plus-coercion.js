/* =============================================================
   08-Strings / 01-string-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does "5" - 2 give a number but "5" + 2 gives a string?

// ---- EXPLANATION ----
// The - operator has only one job, math, so it converts both sides to numbers.
// The + operator has two jobs, and as soon as it sees a string, it treats
// it as concatenation.
// So "5" - 2 -> 3 (number) but "5" + 2 -> "52" (string).
// The trap is that values coming from a form or input are strings, so when
// trying to compute a total, "10" + 5 ends up as "105". Convert with
// Number() first.

// ---- CODE ----
const quantityFromInput = "5";

console.log('"5" - 2 ->', quantityFromInput - 2, "| typeof ->", typeof (quantityFromInput - 2));
console.log('"5" + 2 ->', quantityFromInput + 2, "| typeof ->", typeof (quantityFromInput + 2));
console.log('"5" * 2 ->', quantityFromInput * 2);
console.log('"5" / 2 ->', quantityFromInput / 2);
console.log('"abc" - 2 ->', "abc" - 2);
console.log("the correct way ->", Number(quantityFromInput) + 2);

// ---- OUTPUT ----
// "5" - 2 -> 3 | typeof -> number
// "5" + 2 -> 52 | typeof -> string
// "5" * 2 -> 10
// "5" / 2 -> 2.5
// "abc" - 2 -> NaN
// the correct way -> 7

// ---- ANSWER ----
// - always converts to numbers, but + concatenates when it sees a string.
