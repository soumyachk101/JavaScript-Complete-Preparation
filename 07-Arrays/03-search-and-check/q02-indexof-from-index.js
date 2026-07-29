/* =============================================================
   07-Arrays / 03-search-and-check / Q02
   ============================================================= */

// ---- QUESTION ----
// An array of city names contains the same city more than once; use the second
// argument of indexOf() (fromIndex) to find every occurrence one after another.

// ---- EXPLANATION ----
// indexOf(value, fromIndex) - the second argument says which index to start searching from.
// So we can run a while loop: each time search again starting from the previously found index + 1.
// A negative fromIndex is counted from the end of the array (length + fromIndex).
// Trap: if you don't advance fromIndex, the loop becomes infinite, since you'd keep getting the same index.
// If fromIndex is larger than the length, you'll always get -1, no error occurs.

// ---- CODE ----
const visitedCities = ["dhaka", "kolkata", "dhaka", "delhi", "dhaka"];

console.log("Step 1 - visited cities:", visitedCities);
console.log("Step 2 - first dhaka:", visitedCities.indexOf("dhaka"));
console.log("Step 3 - dhaka from index 1:", visitedCities.indexOf("dhaka", 1));
console.log("Step 4 - dhaka from index 3:", visitedCities.indexOf("dhaka", 3));

const allDhakaPositions = [];
let searchStart = 0;
let currentPosition = visitedCities.indexOf("dhaka", searchStart);
while (currentPosition !== -1) {
  allDhakaPositions.push(currentPosition);
  searchStart = currentPosition + 1;
  currentPosition = visitedCities.indexOf("dhaka", searchStart);
}
console.log("Step 5 - all dhaka positions:", allDhakaPositions);

console.log("Step 6 - negative fromIndex -2:", visitedCities.indexOf("dhaka", -2));
console.log("Step 7 - fromIndex bigger than length:", visitedCities.indexOf("dhaka", 99));

// ---- OUTPUT ----
// Step 1 - visited cities: [ 'dhaka', 'kolkata', 'dhaka', 'delhi', 'dhaka' ]
// Step 2 - first dhaka: 0
// Step 3 - dhaka from index 1: 2
// Step 4 - dhaka from index 3: 4
// Step 5 - all dhaka positions: [ 0, 2, 4 ]
// Step 6 - negative fromIndex -2: 4
// Step 7 - fromIndex bigger than length: -1

// ---- ANSWER ----
// indexOf(value, fromIndex) lets you find every occurrence one by one.
// Each time set fromIndex to the previous index + 1, otherwise the loop becomes infinite.
