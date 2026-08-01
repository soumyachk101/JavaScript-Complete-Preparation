/* =============================================================
   03-Operators / 01-arithmetic / Q14
   ============================================================= */

// ---- QUESTION ----
// In what order does JavaScript evaluate a mixed arithmetic expression?

// ---- EXPLANATION ----
// Highest to lowest for arithmetic: grouping ( ), then unary + - and ++ --,
// then **, then * / %, then binary + -.
// Operators on the same level run left to right, except ** which runs right to
// left.
// Precedence decides GROUPING, not the order the operands are read - operands
// are always read left to right.
// You never lose points for parentheses; you lose hours for missing ones.

// ---- CODE ----
console.log("2 + 3 * 4        :", 2 + 3 * 4);
console.log("(2 + 3) * 4      :", (2 + 3) * 4);
console.log("2 + 3 * 4 ** 2   :", 2 + 3 * 4 ** 2);
console.log("((2 + 3) * 4) ** 2:", ((2 + 3) * 4) ** 2);
console.log("10 - 2 - 3       :", 10 - 2 - 3);
console.log("12 / 3 * 2       :", 12 / 3 * 2);
console.log("12 / (3 * 2)     :", 12 / (3 * 2));
console.log("-3 ** 2 via parens:", (-3) ** 2);

// A realistic bug: average without parentheses.
const firstScore = 80;
const secondScore = 90;
console.log("wrong average:", firstScore + secondScore / 2);
console.log("right average:", (firstScore + secondScore) / 2);

// ---- OUTPUT ----
// 2 + 3 * 4        : 14
// (2 + 3) * 4      : 20
// 2 + 3 * 4 ** 2   : 50
// ((2 + 3) * 4) ** 2: 400
// 10 - 2 - 3       : 5
// 12 / 3 * 2       : 8
// 12 / (3 * 2)     : 2
// -3 ** 2 via parens: 9
// wrong average: 125
// right average: 85

// ---- ANSWER ----
// Unary beats **, ** beats * / %, and those beat + -; add parentheses instead of
// memorising the whole table.
