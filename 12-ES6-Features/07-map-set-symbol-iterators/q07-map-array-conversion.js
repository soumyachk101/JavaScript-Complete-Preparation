/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you convert a Map into an array of [key, value] entries, and how
// do you build a Map back from an array of entries?

// ---- EXPLANATION ----
// Since a Map is iterable and yields [key, value] pairs, spreading it with
// [...myMap] or passing it to Array.from(myMap) both produce a plain array
// of those pairs. Going the other direction, new Map(arrayOfEntries) takes
// any iterable of [key, value] pairs and rebuilds a Map from it - the two
// conversions are exact inverses of each other.

// ---- CODE ----
const scoreMap = new Map([
  ["alice", 90],
  ["bob", 75],
]);

const entriesFromSpread = [...scoreMap];
const entriesFromArrayFrom = Array.from(scoreMap);
console.log("spread entries:", entriesFromSpread);
console.log("Array.from entries:", entriesFromArrayFrom);

const rebuiltMap = new Map(entriesFromSpread);
console.log("rebuilt map:", rebuiltMap);
console.log("rebuilt has same value as original:", rebuiltMap.get("alice") === scoreMap.get("alice"));

// ---- OUTPUT ----
// spread entries: [ [ 'alice', 90 ], [ 'bob', 75 ] ]
// Array.from entries: [ [ 'alice', 90 ], [ 'bob', 75 ] ]
// rebuilt map: Map(2) { 'alice' => 90, 'bob' => 75 }
// rebuilt has same value as original: true

// ---- ANSWER ----
// Use [...myMap] or Array.from(myMap) to get an entries array, and
// new Map(arrayOfEntries) to turn an entries array back into a Map.
