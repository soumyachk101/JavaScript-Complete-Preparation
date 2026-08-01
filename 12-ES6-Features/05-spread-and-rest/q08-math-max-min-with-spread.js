/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you find the largest and smallest number in an array with
// Math.max(...array) / Math.min(...array), and why does Math.max(array)
// without spread give NaN?

// ---- EXPLANATION ----
// Math.max and Math.min take any number of individual numeric arguments, not
// an array - Math.max(3, 7, 2) works, but Math.max([3, 7, 2]) does not,
// because Math.max tries to convert the whole array to a single number and
// fails, producing NaN. Spreading the array turns it into separate arguments,
// [3, 7, 2] becoming Math.max(3, 7, 2), which is exactly what Math.max expects.

// ---- CODE ----
const scores = [10, 55, 3, 88, 42];

const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);
const brokenWithoutSpread = Math.max(scores);

console.log("highestScore       :", highestScore);
console.log("lowestScore        :", lowestScore);
console.log("brokenWithoutSpread:", brokenWithoutSpread);
console.log("is brokenWithoutSpread NaN?", Number.isNaN(brokenWithoutSpread));

// ---- OUTPUT ----
// highestScore       : 88
// lowestScore        : 3
// brokenWithoutSpread: NaN
// is brokenWithoutSpread NaN? true

// ---- ANSWER ----
// Math.max(...scores) / Math.min(...scores) spread the array into separate
// arguments; passing the array directly gives NaN because Math.max needs
// numbers, not an array.
