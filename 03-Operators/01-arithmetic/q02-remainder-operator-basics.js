/* =============================================================
   03-Operators / 01-arithmetic / Q02
   ============================================================= */

// ---- QUESTION ----
// What exactly does the % operator compute?

// ---- EXPLANATION ----
// % returns what is left over after dividing the left number by the right one,
// keeping the sign of the LEFT operand.
// The identity is: dividend === Math.trunc(dividend / divisor) * divisor + remainder.
// It is called "remainder", not "modulo", precisely because of that sign rule.
// It also works on decimals, which a true integer modulo would not.

// ---- CODE ----
const dividend = 17;
const divisor = 5;

const quotient = Math.trunc(dividend / divisor);
const remainder = dividend % divisor;

console.log("dividend  :", dividend);
console.log("divisor   :", divisor);
console.log("quotient  :", quotient);
console.log("remainder :", remainder);
console.log("identity check:", quotient * divisor + remainder === dividend);

// Decimals are allowed too.
console.log("5.5 % 2 :", 5.5 % 2);
console.log("10 % 10 :", 10 % 10);
console.log("3 % 10  :", 3 % 10);

// ---- OUTPUT ----
// dividend  : 17
// divisor   : 5
// quotient  : 3
// remainder : 2
// identity check: true
// 5.5 % 2 : 1.5
// 10 % 10 : 0
// 3 % 10  : 3

// ---- ANSWER ----
// % gives the leftover after truncated division and always takes the sign of the
// left operand.
