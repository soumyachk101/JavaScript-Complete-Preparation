/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you build a plain object back from an array of `[key, value]`
// pairs, or from a `Map`?

// ---- EXPLANATION ----
// `Object.fromEntries(iterable)` is the inverse of `Object.entries()`: give
// it an iterable of `[key, value]` pairs and it builds a plain object.
// It also accepts a `Map` directly, since a Map is iterable and yields
// `[key, value]` pairs. This is handy after filtering/mapping over
// `Object.entries()` output when you want to end up back with an object
// rather than an array.

// ---- CODE ----
const pairArray = [
  ["name", "Ananya"],
  ["role", "Engineer"],
  ["city", "Pune"],
];
const rebuiltObject = Object.fromEntries(pairArray);
console.log("from array of pairs ->", rebuiltObject);

const sourceMap = new Map([
  ["id", 101],
  ["active", true],
]);
const objectFromMap = Object.fromEntries(sourceMap);
console.log("from a Map ->", objectFromMap);

// round trip: entries -> filter -> fromEntries
const scores = { math: 90, art: 40, science: 85 };
const passingOnly = Object.fromEntries(
  Object.entries(scores).filter(([, score]) => score >= 60)
);
console.log("round trip filter (only passing scores) ->", passingOnly);

// ---- OUTPUT ----
// from array of pairs -> { name: 'Ananya', role: 'Engineer', city: 'Pune' }
// from a Map -> { id: 101, active: true }
// round trip filter (only passing scores) -> { math: 90, science: 85 }

// ---- ANSWER ----
// `Object.fromEntries()` takes an iterable of [key, value] pairs (an array
// or a Map) and builds a plain object, reversing what `Object.entries()` does.
