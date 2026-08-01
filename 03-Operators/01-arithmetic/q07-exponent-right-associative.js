/* =============================================================
   03-Operators / 01-arithmetic / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does 2 ** 3 ** 2 equal 512 instead of 64?

// ---- EXPLANATION ----
// Almost every operator in JavaScript is left-associative: 10 - 4 - 3 groups as
// (10 - 4) - 3.
// ** is the exception - it is RIGHT-associative, so 2 ** 3 ** 2 groups as
// 2 ** (3 ** 2) = 2 ** 9 = 512, matching mathematical notation.
// If you meant (2 ** 3) ** 2 = 64 you must write the parentheses yourself.
// Chained exponents are rare enough that adding parentheses is always worth it.

// ---- CODE ----
console.log("2 ** 3 ** 2      :", 2 ** 3 ** 2);
console.log("2 ** (3 ** 2)    :", 2 ** (3 ** 2));
console.log("(2 ** 3) ** 2    :", (2 ** 3) ** 2);

// Contrast with a left-associative operator.
console.log("10 - 4 - 3       :", 10 - 4 - 3);
console.log("(10 - 4) - 3     :", (10 - 4) - 3);
console.log("10 - (4 - 3)     :", 10 - (4 - 3));

// ---- OUTPUT ----
// 2 ** 3 ** 2      : 512
// 2 ** (3 ** 2)    : 512
// (2 ** 3) ** 2    : 64
// 10 - 4 - 3       : 3
// (10 - 4) - 3     : 3
// 10 - (4 - 3)     : 9

// ---- ANSWER ----
// ** is right-associative, so 2 ** 3 ** 2 is 2 ** 9 = 512; use parentheses when
// you want the other grouping.
