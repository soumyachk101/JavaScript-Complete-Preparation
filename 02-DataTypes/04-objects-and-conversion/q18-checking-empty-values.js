/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you check whether an object or array is empty?

// ---- EXPLANATION ----
// Truthiness will not help - both are objects and both are truthy.
// For an array check .length === 0. For a plain object check
// Object.keys(obj).length === 0. For a Map or Set use .size === 0.
// Writing one small helper that handles all of them keeps validation code
// readable.

// ---- CODE ----
function isEmpty(value) {
  if (value == null) return true;
  if (Array.isArray(value) || typeof value === "string") return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}

const samples = [[], [1], {}, { a: 1 }, "", "text", new Set(), new Map([["a", 1]]), null, 0];

for (const currentValue of samples) {
  const label = value_label(currentValue);
  console.log(label.padEnd(14), "-> empty:", isEmpty(currentValue));
}

function value_label(value) {
  if (value instanceof Map) return "Map(" + value.size + ")";
  if (value instanceof Set) return "Set(" + value.size + ")";
  return String(JSON.stringify(value));
}

// ---- OUTPUT ----
// []             -> empty: true
// [1]            -> empty: false
// {}             -> empty: true
// {"a":1}        -> empty: false
// ""             -> empty: true
// "text"         -> empty: false
// Set(0)         -> empty: true
// Map(1)         -> empty: false
// null           -> empty: true
// 0              -> empty: false

// ---- ANSWER ----
// Arrays and strings use .length, plain objects use Object.keys().length, and
// Map/Set use .size - truthiness never works.
