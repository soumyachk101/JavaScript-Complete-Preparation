/* =============================================================
   03-Operators / 01-arithmetic / Q06
   ============================================================= */

// ---- QUESTION ----
// What does the ** operator do and what can you use it for besides squares?

// ---- EXPLANATION ----
// base ** exponent raises base to the power of exponent, exactly like
// Math.pow(base, exponent).
// A fractional exponent gives roots: value ** 0.5 is the square root and
// value ** (1/3) is the cube root.
// A negative exponent gives the reciprocal power: 2 ** -1 is 0.5.
// Any base to the power 0 is 1, including 0 ** 0 in JavaScript.

// ---- CODE ----
console.log("2 ** 10  :", 2 ** 10);
console.log("5 ** 2   :", 5 ** 2);
console.log("2 ** 0.5 :", 2 ** 0.5);
console.log("27 ** (1/3):", 27 ** (1 / 3));
console.log("2 ** -1  :", 2 ** -1);
console.log("0 ** 0   :", 0 ** 0);

// Practical: compound interest.
const principalAmount = 1000;
const yearlyRate = 0.07;
const numberOfYears = 5;
const finalAmount = principalAmount * (1 + yearlyRate) ** numberOfYears;
console.log("balance after 5 years:", finalAmount.toFixed(2));

// ---- OUTPUT ----
// 2 ** 10  : 1024
// 5 ** 2   : 25
// 2 ** 0.5 : 1.4142135623730951
// 27 ** (1/3): 3
// 2 ** -1  : 0.5
// 0 ** 0   : 1
// balance after 5 years: 1402.55

// ---- ANSWER ----
// ** is the power operator; fractional exponents give roots and negative ones
// give reciprocals.
