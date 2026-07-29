/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q06
   ============================================================= */

// ---- QUESTION ----
// What does JSON.parse(JSON.stringify(obj)) lose?

// ---- EXPLANATION ----
// It was the old way to deep copy, and it silently destroys data: functions
// and undefined values disappear, Dates become strings, Map and Set become
// empty objects, NaN and Infinity become null, and circular references throw.
// Use structuredClone unless you specifically want JSON text.

// ---- CODE ----
const richObject = {
  name: "Soumya",
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
  missing: undefined,
  handler: function () {},
  score: NaN,
  tags: new Set(["a", "b"]),
};

const roundTripped = JSON.parse(JSON.stringify(richObject));

console.log("original keys :", Object.keys(richObject));
console.log("after JSON    :", Object.keys(roundTripped));
console.log("Date became   :", typeof roundTripped.createdAt);
console.log("NaN became    :", roundTripped.score);
console.log("Set became    :", roundTripped.tags);

// ---- OUTPUT ----
// original keys : [ 'name', 'createdAt', 'missing', 'handler', 'score', 'tags' ]
// after JSON    : [ 'name', 'createdAt', 'score', 'tags' ]
// Date became   : string
// NaN became    : null
// Set became    : {}

// ---- ANSWER ----
// Functions and undefined vanish, Dates turn into strings, Map/Set empty out
// and NaN becomes null - prefer structuredClone.
