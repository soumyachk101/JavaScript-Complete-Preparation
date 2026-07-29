/* =============================================================
   07-Arrays / 03-search-and-check / Q05
   ============================================================= */

// ---- QUESTION ----
// Demonstrate that indexOf() can never find NaN inside an array, while includes()
// can find it, and explain what makes the two methods behave differently.

// ---- EXPLANATION ----
// In JavaScript, NaN === NaN is always false - NaN is not even equal to itself.
// indexOf() uses strict ===, so even if NaN is present, it can never find it and returns -1.
// includes() uses the SameValueZero algorithm, where NaN does match itself.
// Trap: NaN can sneak into sensor or parsed data, and indexOf() will falsely say it's not there.
// In SameValueZero, +0 and -0 are also treated as the same, so both give true.

// ---- CODE ----
const temperatureReadings = [21.5, NaN, 19.2, 0];

console.log("Step 1 - temperature readings:", temperatureReadings);
console.log("Step 2 - NaN === NaN:", NaN === NaN);

console.log("Step 3 - indexOf(NaN):", temperatureReadings.indexOf(NaN));
console.log("Step 4 - includes(NaN):", temperatureReadings.includes(NaN));

const nanPosition = temperatureReadings.findIndex(Number.isNaN);
console.log("Step 5 - findIndex(Number.isNaN):", nanPosition);

console.log("Step 6 - indexOf(-0) on array holding 0:", temperatureReadings.indexOf(-0));
console.log("Step 7 - includes(-0) on array holding 0:", temperatureReadings.includes(-0));

const cleanedReadings = temperatureReadings.filter((reading) => !Number.isNaN(reading));
console.log("Step 8 - readings after dropping NaN:", cleanedReadings);
console.log("Step 9 - cleaned still includes NaN?", cleanedReadings.includes(NaN));

// ---- OUTPUT ----
// Step 1 - temperature readings: [ 21.5, NaN, 19.2, 0 ]
// Step 2 - NaN === NaN: false
// Step 3 - indexOf(NaN): -1
// Step 4 - includes(NaN): true
// Step 5 - findIndex(Number.isNaN): 1
// Step 6 - indexOf(-0) on array holding 0: 3
// Step 7 - includes(-0) on array holding 0: true
// Step 8 - readings after dropping NaN: [ 21.5, 19.2, 0 ]
// Step 9 - cleaned still includes NaN? false

// ---- ANSWER ----
// indexOf() uses === so it can never find NaN (-1); includes() uses SameValueZero
// so it can find NaN too. If you need NaN's index, use findIndex(Number.isNaN).
