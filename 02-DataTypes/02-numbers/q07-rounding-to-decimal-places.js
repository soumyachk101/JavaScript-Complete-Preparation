/* =============================================================
   02-DataTypes / 02-numbers / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you round a number to two decimal places and keep it a number?

// ---- EXPLANATION ----
// Multiply by 100, round, divide by 100. That keeps the result a number,
// unlike toFixed which hands back a string.
// Because of floating point, a few edge values still round the "wrong" way
// (1.005 is really 1.00499...), so for money prefer integer arithmetic.

// ---- CODE ----
function roundToTwo(inputNumber) {
  return Math.round(inputNumber * 100) / 100;
}

console.log("3.14159 ->", roundToTwo(3.14159), "| type:", typeof roundToTwo(3.14159));
console.log("2.005   ->", roundToTwo(2.005));
console.log("1.005   ->", roundToTwo(1.005), "(floating point edge case)");
console.log("toFixed gives a string:", typeof (3.14159).toFixed(2));

// ---- OUTPUT ----
// 3.14159 -> 3.14 | type: number
// 2.005   -> 2.01
// 1.005   -> 1 (floating point edge case)
// toFixed gives a string: string

// ---- ANSWER ----
// Math.round(value * 100) / 100 keeps it a number; toFixed returns a string.
