/* =============================================================
   05-Loops / 05-for-of-for-in / Q14
   ============================================================= */

// ---- QUESTION ----
// What exactly does for...of hand you when you loop over a Map?

// ---- EXPLANATION ----
// A Map is iterable and each step yields a two-item array: [key, value].
// So destructuring in the header reads it cleanly, in insertion order.
// Map keys are not limited to strings - numbers, objects, anything works,
// which is the main reason to reach for a Map instead of a plain object.
// map.keys() and map.values() are available when you only need one side.

// ---- CODE ----
const cityPopulation = new Map([
  ["Kolkata", 14850000],
  ["Pune", 6800000],
  ["Jaipur", 3900000]
]);

for (const [cityName, populationCount] of cityPopulation) {
  console.log(cityName, "has population", populationCount);
}

for (const cityName of cityPopulation.keys()) {
  console.log("key only:", cityName);
}

console.log("map size:", cityPopulation.size);

// ---- OUTPUT ----
// Kolkata has population 14850000
// Pune has population 6800000
// Jaipur has population 3900000
// key only: Kolkata
// key only: Pune
// key only: Jaipur
// map size: 3

// ---- ANSWER ----
// Each step of a Map gives a [key, value] array, so destructure it with
// for (const [key, value] of someMap).
