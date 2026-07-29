/* =============================================================
   07-Arrays / 05-reduce / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you find the largest number in an array using reduce()?

// ---- EXPLANATION ----
// We keep the "highest so far" in the accumulator and compare on each step.
// Passing the first element as the initial value makes it work correctly even with negative numbers.
// Mistake: using 0 as the initial value will give 0 as the result for an all-negative array - a trap!
// Math.max(...list) is shorter, but on very large arrays, spread can fail.

// ---- CODE ----
const temperatureList = [-5, -12, -3, -20];

const highestTemperature = temperatureList.reduce(function (highestSoFar, currentTemperature) {
  return currentTemperature > highestSoFar ? currentTemperature : highestSoFar;
}, temperatureList[0]);

const buggyHighest = temperatureList.reduce(function (highestSoFar, currentTemperature) {
  return currentTemperature > highestSoFar ? currentTemperature : highestSoFar;
}, 0);

console.log("correct highest ->", highestTemperature);
console.log("wrong with initial 0 ->", buggyHighest);
console.log("using Math.max ->", Math.max(...temperatureList));

// ---- OUTPUT ----
// correct highest -> -3
// wrong with initial 0 -> 0
// using Math.max -> -3

// ---- ANSWER ----
// To find the max, keep the larger value in the accumulator; use the first element as the initial value, not 0.
