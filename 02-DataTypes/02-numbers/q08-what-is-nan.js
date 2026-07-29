/* =============================================================
   02-DataTypes / 02-numbers / Q08
   ============================================================= */

// ---- QUESTION ----
// What is NaN, and when do you get it?

// ---- EXPLANATION ----
// NaN means "Not a Number" and is the result of an arithmetic operation that
// has no meaningful numeric answer - multiplying a word, 0/0, or parsing text
// that is not numeric.
// Confusingly its own type is "number". Once NaN enters a calculation it
// spreads: every later operation on it is also NaN.

// ---- CODE ----
console.log('"abc" * 2      :', "abc" * 2);
console.log("0 / 0          :", 0 / 0);
console.log("Number('hello'):", Number("hello"));
console.log("Math.sqrt(-1)  :", Math.sqrt(-1));
console.log("typeof NaN     :", typeof NaN);

const runningTotal = 10 + NaN;
console.log("NaN spreads:", runningTotal, "| then + 5 =", runningTotal + 5);

// ---- OUTPUT ----
// "abc" * 2      : NaN
// 0 / 0          : NaN
// Number('hello'): NaN
// Math.sqrt(-1)  : NaN
// typeof NaN     : number
// NaN spreads: NaN | then + 5 = NaN

// ---- ANSWER ----
// The result of an impossible numeric operation; its typeof is "number" and it
// contaminates every later calculation.
