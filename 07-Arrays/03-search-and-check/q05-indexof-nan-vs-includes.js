/* =============================================================
   07-Arrays / 03-search-and-check / Q05
   ============================================================= */

// ---- QUESTION ----
// Demonstrate that indexOf() can never find NaN inside an array, while includes()
// can find it, and explain what makes the two methods behave differently.

// ---- BEKKHA (Bangla) ----
// JavaScript-e NaN === NaN sob somoy false - NaN nijer sathe o soman noy.
// indexOf() strict === use kore, tai NaN thakleo se kokhono khuje pay na, -1 dey.
// includes() use kore SameValueZero algorithm, jekhane NaN nijer sathe match kore.
// Trap: sensor ba parse kora data-te NaN dhuke jete pare, tokhon indexOf mithe bole.
// SameValueZero-e +0 ar -0 o same dhora hoy, tai dutotei true asbe.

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

// ---- UTTOR (short answer) ----
// indexOf() === use kore tai NaN kokhono pay na (-1), includes() SameValueZero use
// kore tai NaN o khuje pay. NaN-er index lagle findIndex(Number.isNaN) use korte hobe.
