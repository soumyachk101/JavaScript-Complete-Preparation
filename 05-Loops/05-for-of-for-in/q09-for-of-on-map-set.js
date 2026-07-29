/* =============================================================
   05-Loops / 05-for-of-for-in / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you loop over a Map and a Set with for...of?

// ---- EXPLANATION ----
// Set   -> gives each unique value.
// Map   -> gives each [key, value] pair — use destructuring to unpack it.
// Both are iterable, so for...of works directly. for...in will NOT work here.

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

// ---- ANSWER ----
// Set gives values, Map gives [key, value] pairs — both work with for...of.
