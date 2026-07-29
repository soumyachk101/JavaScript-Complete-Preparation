/* =============================================================
   02-DataTypes / 02-numbers / Q10
   ============================================================= */

// ---- QUESTION ----
// When do you get Infinity, and is dividing by zero an error?

// ---- EXPLANATION ----
// Dividing by zero does NOT throw in JavaScript - it gives Infinity or
// -Infinity depending on the sign. Only 0/0 gives NaN.
// You also reach Infinity by overflowing the number range. Infinity is often
// useful as a starting value when searching for a minimum.

// ---- CODE ----
console.log("1 / 0   :", 1 / 0);
console.log("-1 / 0  :", -1 / 0);
console.log("0 / 0   :", 0 / 0);
console.log("overflow:", 1e308 * 10);
console.log("typeof Infinity:", typeof Infinity);
console.log("isFinite check:", Number.isFinite(1 / 0));

// Practical use: finding a minimum
const temperatureList = [12, 7, 25, 3];
let lowestTemperature = Infinity;
for (const currentTemperature of temperatureList) {
  if (currentTemperature < lowestTemperature) lowestTemperature = currentTemperature;
}
console.log("lowest temperature:", lowestTemperature);

// ---- OUTPUT ----
// 1 / 0   : Infinity
// -1 / 0  : -Infinity
// 0 / 0   : NaN
// overflow: Infinity
// typeof Infinity: number
// isFinite check: false
// lowest temperature: 3

// ---- ANSWER ----
// Division by zero gives Infinity (0/0 gives NaN); Infinity is also handy as a
// starting value when searching for a minimum.
