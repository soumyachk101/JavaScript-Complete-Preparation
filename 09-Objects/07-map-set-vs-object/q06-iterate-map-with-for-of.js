/* =============================================================
   09-Objects / 07-map-set-vs-object / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you loop over a Map with for-of?

// ---- EXPLANATION ----
// A Map is directly iterable, so for-of works on it without any helper.
// Each step of the loop gives a two-item array [key, value], which is why the
// clean way to write it is with array destructuring in the loop head.
// A plain object is NOT iterable, so for-of on it throws a TypeError and you
// have to go through Object.entries() first.
// Common trap: forgetting the destructuring brackets and then wondering why
// the loop variable prints as an array instead of the key.

// ---- CODE ----
const cityPopulation = new Map([
  ["Kolkata", 14],
  ["Pune", 7],
  ["Jaipur", 4],
]);

for (const entryPair of cityPopulation) {
  console.log("raw entry =", entryPair);
}

for (const [cityName, populationInMillions] of cityPopulation) {
  console.log(cityName + " -> " + populationInMillions + " million");
}

const plainCityObject = { Kolkata: 14, Pune: 7 };
try {
  for (const item of plainCityObject) {
    console.log("never reached =", item);
  }
} catch (loopError) {
  console.log("for-of on plain object failed:", loopError.message);
}

// ---- OUTPUT ----
// raw entry = [ 'Kolkata', 14 ]
// raw entry = [ 'Pune', 7 ]
// raw entry = [ 'Jaipur', 4 ]
// Kolkata -> 14 million
// Pune -> 7 million
// Jaipur -> 4 million
// for-of on plain object failed: plainCityObject is not iterable

// ---- ANSWER ----
// Use for (const [key, value] of map) — a Map is iterable and yields [key, value] pairs, unlike a plain object which for-of cannot iterate.
