/* =============================================================
   05-Loops / 05-for-of-for-in / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you loop over a Map and a Set with for...of?

// ---- BEKKHA (Bangla) ----
// Set   -> prottek unique value dey.
// Map   -> prottek [key, value] jora dey — destructuring kore nao.
// Duitoi iterable, tai for...of-e siddha cholé. for...in ekhane kaj korbe NA.

// ---- CODE ----
const visitedCitySet = new Set(["Kolkata", "Delhi", "Kolkata"]);

console.log("Set:");
for (const cityName of visitedCitySet) {
  console.log("  city:", cityName);
}

const cityPopulationMap = new Map([
  ["Kolkata", 14000000],
  ["Delhi", 32000000],
]);

console.log("Map:");
for (const [cityName, populationCount] of cityPopulationMap) {
  console.log("  ", cityName, "->", populationCount);
}

// ---- OUTPUT ----
// Set:
//   city: Kolkata
//   city: Delhi
// Map:
//    Kolkata -> 14000000
//    Delhi -> 32000000

// ---- UTTOR (short answer) ----
// Set value dey, Map [key, value] jora dey — duitoi for...of-e cholé.
