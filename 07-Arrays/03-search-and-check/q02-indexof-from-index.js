/* =============================================================
   07-Arrays / 03-search-and-check / Q02
   ============================================================= */

// ---- QUESTION ----
// An array of city names contains the same city more than once; use the second
// argument of indexOf() (fromIndex) to find every occurrence one after another.

// ---- BEKKHA (Bangla) ----
// indexOf(value, fromIndex) - second argument bole kon index theke khoja shuru hobe.
// Ei jonno ekta while loop cholate pari: prottek bar age paowa index + 1 theke abar khuji.
// Negative fromIndex dile seta array-er sesh theke count kora hoy (length + fromIndex).
// Trap: fromIndex na barale loop infinite hoye jabe, karon barbar ekoi index paba.
// fromIndex length theke boro hole sob somoy -1 asbe, kono error hobe na.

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

// ---- UTTOR (short answer) ----
// indexOf(value, fromIndex) diye ekta ekta kore sob occurrence khuje ber kora jay.
// Prottek bar fromIndex ke ager index + 1 kora na hole loop infinite hoye jabe.
