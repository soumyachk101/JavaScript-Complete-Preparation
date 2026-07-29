/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q04
   ============================================================= */

// ---- QUESTION ----
// From an array of five weekday temperatures, pull out only the first and the
// third value, skipping the positions you do not care about.

// ---- EXPLANATION ----
// Inside a destructuring pattern an empty slot means "skip this position".
// You write the comma but no variable name, so JS advances one index and moves on.
// This keeps the pattern positional without inventing throwaway variable names.
// Trap: the commas must still be counted exactly - one missing comma shifts
// every later variable by one position and the bug is completely silent.

// ---- CODE ----
const weekTemperatures = [31, 33, 29, 35, 30];

console.log("Step 1 - all temperatures:", weekTemperatures);

// Skip index 1, keep index 0 and index 2
const [mondayTemperature, , wednesdayTemperature] = weekTemperatures;
console.log("Step 2 - mondayTemperature   :", mondayTemperature);
console.log("Step 2 - wednesdayTemperature:", wednesdayTemperature);

// Skip three in a row to reach the last element
const [firstTemperature, , , , fifthTemperature] = weekTemperatures;
console.log("Step 3 - firstTemperature:", firstTemperature);
console.log("Step 3 - fifthTemperature:", fifthTemperature);

// One comma too few - everything after it silently shifts
const [alsoMonday, wrongWednesday] = weekTemperatures;
console.log("Step 4 - wrongWednesday is really Tuesday:", alsoMonday, wrongWednesday);

console.log("Step 5 - original array untouched:", weekTemperatures);

// ---- OUTPUT ----
// Step 1 - all temperatures: [ 31, 33, 29, 35, 30 ]
// Step 2 - mondayTemperature   : 31
// Step 2 - wednesdayTemperature: 29
// Step 3 - firstTemperature: 31
// Step 3 - fifthTemperature: 30
// Step 4 - wrongWednesday is really Tuesday: 31 33
// Step 5 - original array untouched: [ 31, 33, 29, 35, 30 ]

// ---- ANSWER ----
// An empty slot (just a comma) skips that index during destructuring.
// Count the commas carefully, because a missing one shifts every later variable.
