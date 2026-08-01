/* =============================================================
   03-Operators / 01-arithmetic / Q17
   ============================================================= */

// ---- QUESTION ----
// Why is 0.1 + 0.2 not exactly 0.3?

// ---- EXPLANATION ----
// JavaScript numbers are 64-bit binary floating point. Decimals like 0.1 and 0.2
// have no exact binary representation, exactly as 1/3 has no exact decimal one.
// Each is stored slightly off, and the tiny errors add up to 0.30000000000000004.
// This is not a JavaScript bug - Java, C and Python behave identically.
// Never compare computed decimals with ===; compare the difference against a
// small tolerance, or work in integer units such as cents.

// ---- CODE ----
const sumOfTenths = 0.1 + 0.2;
console.log("0.1 + 0.2            :", sumOfTenths);
console.log("0.1 + 0.2 === 0.3    :", sumOfTenths === 0.3);
console.log("toFixed(20) of 0.1   :", (0.1).toFixed(20));
console.log("0.1 + 0.7            :", 0.1 + 0.7);
console.log("1.005 * 100          :", 1.005 * 100);

// Accumulated error over many additions.
let runningTotal = 0;
for (let stepNumber = 0; stepNumber < 10; stepNumber += 1) {
  runningTotal += 0.1;
}
console.log("0.1 added ten times  :", runningTotal);
console.log("equals 1?            :", runningTotal === 1);

// Fix 1: compare with a tolerance.
const tolerance = Number.EPSILON;
console.log("close enough to 1?   :", Math.abs(runningTotal - 1) < tolerance);

// Fix 2: work in integer units.
console.log("integer cents        :", (10 + 20) / 100);

// ---- OUTPUT ----
// 0.1 + 0.2            : 0.30000000000000004
// 0.1 + 0.2 === 0.3    : false
// toFixed(20) of 0.1   : 0.10000000000000000555
// 0.1 + 0.7            : 0.7999999999999999
// 1.005 * 100          : 100.49999999999999
// 0.1 added ten times  : 0.9999999999999999
// equals 1?            : false
// close enough to 1?   : true
// integer cents        : 0.3

// ---- ANSWER ----
// Binary floating point cannot store 0.1 or 0.2 exactly, so compare with a
// tolerance or compute in whole units.
