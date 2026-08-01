/* =============================================================
   03-Operators / 01-arithmetic / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does "5" + 1 give "51" while "5" - 1 gives 4?

// ---- EXPLANATION ----
// + is overloaded: it means concatenation as soon as EITHER side is a string, so
// the number is converted to a string.
// Every other arithmetic operator (- * / % **) has only one meaning, so it
// converts both sides to numbers instead.
// This is why "5" - 1 quietly works but "5" + 1 quietly breaks - the bug that
// survives is always the + one.
// Convert explicitly with Number() before doing math on user input.

// ---- CODE ----
const stringFive = "5";

console.log('"5" + 1 :', stringFive + 1, "| type:", typeof (stringFive + 1));
console.log('"5" - 1 :', stringFive - 1, "| type:", typeof (stringFive - 1));
console.log('"5" * 2 :', stringFive * 2);
console.log('"5" / 2 :', stringFive / 2);
console.log('"5" % 2 :', stringFive % 2);
console.log('"5" ** 2:', stringFive ** 2);

// Wrong way: adding a form value.
const priceFromInput = "20";
const shippingCost = 5;
console.log("wrong total:", priceFromInput + shippingCost);

// Right way: convert first.
console.log("right total:", Number(priceFromInput) + shippingCost);

// ---- OUTPUT ----
// "5" + 1 : 51 | type: string
// "5" - 1 : 4 | type: number
// "5" * 2 : 10
// "5" / 2 : 2.5
// "5" % 2 : 1
// "5" ** 2: 25
// wrong total: 205
// right total: 25

// ---- ANSWER ----
// + concatenates when either operand is a string; all other arithmetic operators
// coerce to numbers first.
