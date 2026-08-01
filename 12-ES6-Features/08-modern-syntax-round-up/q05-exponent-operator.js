/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you raise a number to a power using an operator instead of a
// function call, and how do you combine it with assignment?

// ---- EXPLANATION ----
// The `**` operator computes exponentiation: `base ** exponent`, e.g.
// `2 ** 10` is 1024. It is equivalent to `Math.pow(base, exponent)` but
// reads as a normal infix operator and can be chained/combined more
// naturally in expressions. `**=` is the compound-assignment form, so
// `value **= 2` squares `value` in place. Trap: `**` is right-associative,
// so `2 ** 3 ** 2` means `2 ** (3 ** 2)` = 512, not `(2 ** 3) ** 2`.

// ---- CODE ----
const exponentResult = 2 ** 10;
const mathPowResult = Math.pow(2, 10);
console.log("2 ** 10        :", exponentResult);
console.log("Math.pow(2, 10):", mathPowResult);
console.log("same value?", exponentResult === mathPowResult);

let squareBase = 5;
squareBase **= 2;
console.log("5 **= 2 ->", squareBase);

console.log("right-associative: 2 ** 3 ** 2 =", 2 ** 3 ** 2);
console.log("compare to (2 ** 3) ** 2 =", (2 ** 3) ** 2);

// ---- OUTPUT ----
// 2 ** 10        : 1024
// Math.pow(2, 10): 1024
// same value? true
// 5 **= 2 -> 25
// right-associative: 2 ** 3 ** 2 = 512
// compare to (2 ** 3) ** 2 = 64

// ---- ANSWER ----
// `**` is the exponent operator (same result as Math.pow), `**=` squares/
// raises a variable in place, and `**` is right-associative when chained.
