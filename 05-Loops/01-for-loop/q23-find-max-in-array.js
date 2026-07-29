/* =============================================================
   05-Loops / 01-for-loop / Q23
   ============================================================= */

// ---- QUESTION ----
// Find the largest number in an array using a for loop (without Math.max).

// ---- EXPLANATION ----
// Assume the first element is "the largest so far", then loop starting from
// index 1. Whenever you find something bigger, make that the new max.
// WARNING: starting max at 0 will give a wrong answer for an all-negative array.

// ---- CODE ----
const temperatureList = [-5, -12, -3, -20];

let maximumValue = temperatureList[0];   // not 0 — the first element

for (let index = 1; index < temperatureList.length; index++) {
  if (temperatureList[index] > maximumValue) {
    maximumValue = temperatureList[index];
  }
}

console.log("largest:", maximumValue);
console.log("verify with Math.max:", Math.max(...temperatureList));

// ---- OUTPUT ----
// largest: -3
// verify with Math.max: -3

// ---- ANSWER ----
// Start from arr[0], compare starting at index 1. Don't start from 0.
